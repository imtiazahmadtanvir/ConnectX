import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET /api/devices/:id/logs — Get device logs
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ deviceId: string }> }
) {
  try {
    const { deviceId } = await params;
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "100");

    const { data: logs, error } = await supabase
      .from("device_logs")
      .select("*")
      .eq("deviceId", deviceId)
      .order("timestamp", { ascending: false })
      .limit(limit);

    if (error) {
      throw error;
    }

    return NextResponse.json(logs || []);
  } catch (error) {
    console.error("Error fetching device logs from Supabase:", error);
    return NextResponse.json({ error: "Failed to fetch logs" }, { status: 500 });
  }
}
