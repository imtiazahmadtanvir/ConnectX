import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Missing or invalid Authorization header. Use: Bearer <API_KEY>" },
        { status: 401 }
      );
    }

    const apiKey = authHeader.replace("Bearer ", "").trim();

    const { data: device, error: fetchError } = await supabase
      .from("devices")
      .select("*")
      .eq("apiKey", apiKey)
      .single();

    if (fetchError || !device) {
      return NextResponse.json({ error: "Invalid API key. Device not registered." }, { status: 403 });
    }

    // Parse multipart form
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided. Send a 'file' field in multipart form-data." },
        { status: 400 }
      );
    }

    // Prepare folder
    const uploadDir = path.join(process.cwd(), "public", "uploads", "audio");
    await mkdir(uploadDir, { recursive: true });

    // Generate unique name
    const timestamp = Date.now();
    const extension = file.name?.split(".").pop() || "wav";
    const fileName = `${device.id}_${timestamp}.${extension}`;
    const filePath = path.join(uploadDir, fileName);

    // Save payload to disk
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const publicUrl = `/uploads/audio/${fileName}`;

    // Add media item in Supabase
    const { data: inserted, error: insertError } = await supabase
      .from("media_items")
      .insert([
        {
          deviceId: device.id,
          type: "audio",
          url: publicUrl,
          title: `Voice Recording at ${new Date().toLocaleTimeString()}`,
          timestamp: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (insertError) throw insertError;

    // Set device online
    await supabase
      .from("devices")
      .update({
        status: "online",
        lastSeen: new Date().toISOString(),
      })
      .eq("id", device.id);

    // Create log item in Supabase
    await supabase.from("device_logs").insert([
      {
        deviceId: device.id,
        level: "info",
        message: `Audio voice recording received. Saved to disk: ${fileName} (${(buffer.length / 1024).toFixed(1)} KB)`,
        timestamp: new Date().toISOString(),
      },
    ]);

    return NextResponse.json({
      success: true,
      mediaId: inserted.id,
      url: publicUrl,
      fileName,
    });
  } catch (error) {
    console.error("Error saving uploaded recording to Supabase:", error);
    return NextResponse.json({ error: "Failed to upload and save media payload" }, { status: 500 });
  }
}
