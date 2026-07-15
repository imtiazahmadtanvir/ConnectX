import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET /api/devices/:id/telemetry — Get sensor reading history
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ deviceId: string }> }
) {
  try {
    const { deviceId } = await params;
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "25");

    const { data: readings, error } = await supabase
      .from("sensor_readings")
      .select("*")
      .eq("deviceId", deviceId)
      .order("createdAt", { ascending: false })
      .limit(limit);

    if (error) {
      throw error;
    }

    // Return chronological order for graph (oldest to newest)
    const chartData = (readings || []).reverse().map((r: any) => ({
      timestamp: new Date(r.createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
      temp: r.temp ?? 0,
      humidity: r.humidity ?? 0,
      rssi: r.rssi ?? -50,
    }));

    return NextResponse.json(chartData);
  } catch (error) {
    console.error("Error fetching telemetry history from Supabase:", error);
    return NextResponse.json({ error: "Failed to fetch telemetry" }, { status: 500 });
  }
}
