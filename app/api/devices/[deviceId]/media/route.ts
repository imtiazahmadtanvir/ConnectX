import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET /api/devices/:id/media — Get media items for a device
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ deviceId: string }> }
) {
  try {
    const { deviceId } = await params;
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "20");

    const { data: media, error } = await supabase
      .from("media_items")
      .select("*")
      .eq("deviceId", deviceId)
      .order("timestamp", { ascending: false })
      .limit(limit);

    if (error) {
      throw error;
    }

    return NextResponse.json(media || []);
  } catch (error) {
    console.error("Error fetching media details from Supabase:", error);
    return NextResponse.json({ error: "Failed to fetch media" }, { status: 500 });
  }
}
