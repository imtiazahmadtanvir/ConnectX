import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// GET /api/devices/:id — Get single device details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ deviceId: string }> }
) {
  try {
    const { deviceId } = await params;
    const { data: device, error } = await supabase
      .from("devices")
      .select("*")
      .eq("id", deviceId)
      .single();

    if (error || !device) {
      return NextResponse.json({ error: "Device not found" }, { status: 404 });
    }

    const mapped = {
      ...device,
      thresholds: {
        tempMax: device.tempMax ?? 30,
        humidityMin: device.humidityMin ?? 35,
      },
    };

    return NextResponse.json(mapped);
  } catch (error) {
    console.error("Error fetching device details from Supabase:", error);
    return NextResponse.json({ error: "Failed to fetch device" }, { status: 500 });
  }
}

// PATCH /api/devices/:id — Update device fields
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ deviceId: string }> }
) {
  try {
    const { deviceId } = await params;
    const body = await request.json();

    const { data: device, error: fetchError } = await supabase
      .from("devices")
      .select("*")
      .eq("id", deviceId)
      .single();

    if (fetchError || !device) {
      return NextResponse.json({ error: "Device not found" }, { status: 404 });
    }

    // Toggle status action
    if (body.action === "toggle_status") {
      const isOnline = device.status === "online";
      const updateData = {
        status: isOnline ? "offline" : "online",
        cpuUsage: isOnline ? 0 : 15,
        ramUsage: isOnline ? 0 : 38,
        lastSeen: new Date().toISOString(),
      };

      const { data: updated, error: updateError } = await supabase
        .from("devices")
        .update(updateData)
        .eq("id", deviceId)
        .select()
        .single();

      if (updateError) throw updateError;

      // Log status change
      await supabase.from("device_logs").insert([
        {
          deviceId,
          level: isOnline ? "warn" : "info",
          message: isOnline
            ? "Client connection closed by host."
            : "Reconnected to WS stream. Active payload received.",
          timestamp: new Date().toISOString(),
        },
      ]);

      const mapped = {
        ...updated,
        thresholds: {
          tempMax: updated.tempMax ?? 30,
          humidityMin: updated.humidityMin ?? 35,
        },
      };

      return NextResponse.json(mapped);
    }

    // Update thresholds or basic details
    const updateData: any = {};
    if (body.tempMax !== undefined) updateData.tempMax = Number(body.tempMax);
    if (body.humidityMin !== undefined) updateData.humidityMin = Number(body.humidityMin);
    if (body.name !== undefined) updateData.name = body.name;
    if (body.location !== undefined) updateData.location = body.location;

    const { data: updated, error: updateError } = await supabase
      .from("devices")
      .update(updateData)
      .eq("id", deviceId)
      .select()
      .single();

    if (updateError) throw updateError;

    // Log the thresholds change
    await supabase.from("device_logs").insert([
      {
        deviceId,
        level: "info",
        message: `Configuration updated. (Name: ${updated.name}, Temp Max: ${updated.tempMax}°C, Hum Min: ${updated.humidityMin}%)`,
        timestamp: new Date().toISOString(),
      },
    ]);

    const mapped = {
      ...updated,
      thresholds: {
        tempMax: updated.tempMax ?? 30,
        humidityMin: updated.humidityMin ?? 35,
      },
    };

    return NextResponse.json(mapped);
  } catch (error) {
    console.error("Error updating device on Supabase:", error);
    return NextResponse.json({ error: "Failed to update device" }, { status: 500 });
  }
}

// DELETE /api/devices/:id — Delete device and all related data (cascade)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ deviceId: string }> }
) {
  try {
    const { deviceId } = await params;

    // Cascade deletions on other tables
    await supabase.from("device_logs").delete().eq("deviceId", deviceId);
    await supabase.from("media_items").delete().eq("deviceId", deviceId);
    await supabase.from("sensor_readings").delete().eq("deviceId", deviceId);
    await supabase.from("notifications").delete().eq("deviceId", deviceId);

    // Delete the device itself
    const { error } = await supabase.from("devices").delete().eq("id", deviceId);

    if (error) {
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting device on Supabase:", error);
    return NextResponse.json({ error: "Failed to delete device" }, { status: 500 });
  }
}
