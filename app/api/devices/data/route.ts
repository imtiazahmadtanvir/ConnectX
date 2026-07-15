import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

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

    // Authenticate device in Supabase
    const { data: device, error: fetchError } = await supabase
      .from("devices")
      .select("*")
      .eq("apiKey", apiKey)
      .single();

    if (fetchError || !device) {
      return NextResponse.json({ error: "Invalid API key. Device not registered." }, { status: 403 });
    }

    const body = await request.json();

    // Update status and lastSeen parameters
    const updateData: any = {
      status: "online",
      lastSeen: new Date().toISOString(),
    };

    if (body.temp !== undefined) updateData.temp = Number(body.temp);
    if (body.humidity !== undefined) updateData.humidity = Number(body.humidity);
    if (body.battery !== undefined) updateData.battery = Number(body.battery);
    if (body.rssi !== undefined) updateData.rssi = Number(body.rssi);
    if (body.cpuUsage !== undefined) updateData.cpuUsage = Number(body.cpuUsage);
    if (body.ramUsage !== undefined) updateData.ramUsage = Number(body.ramUsage);
    if (body.motionDetected !== undefined) updateData.motionDetected = Boolean(body.motionDetected);
    if (body.lat !== undefined) updateData.lat = Number(body.lat);
    if (body.lng !== undefined) updateData.lng = Number(body.lng);
    if (body.ipAddress !== undefined) updateData.ipAddress = String(body.ipAddress);
    if (body.firmwareVersion !== undefined) updateData.firmwareVersion = String(body.firmwareVersion);

    const { data: updated, error: updateError } = await supabase
      .from("devices")
      .update(updateData)
      .eq("id", device.id)
      .select()
      .single();

    if (updateError) throw updateError;

    // Save reading to sensor_readings table
    await supabase.from("sensor_readings").insert([
      {
        deviceId: device.id,
        temp: updated.temp ?? 0,
        humidity: updated.humidity ?? 0,
        rssi: updated.rssi ?? -50,
        battery: updated.battery ?? 100,
        cpuUsage: updated.cpuUsage ?? 0,
        ramUsage: updated.ramUsage ?? 0,
        createdAt: new Date().toISOString(),
      },
    ]);

    // Add info log trace
    await supabase.from("device_logs").insert([
      {
        deviceId: device.id,
        level: "info",
        message: `Telemetry payload received. Temp=${updated.temp}°C, Hum=${updated.humidity}%, RSSI=${updated.rssi}dBm`,
        timestamp: new Date().toISOString(),
      },
    ]);

    // Check temp max limits trigger alert
    const limitMax = updated.tempMax ?? 30;
    if (updated.temp > limitMax) {
      // Find if we generated an alert in the last 60s
      const oneMinuteAgo = new Date(Date.now() - 60000).toISOString();
      const { data: recentAlert } = await supabase
        .from("notifications")
        .select("*")
        .eq("deviceId", device.id)
        .eq("title", "High Temperature Critical Limit")
        .gt("timestamp", oneMinuteAgo)
        .limit(1);

      if (!recentAlert || recentAlert.length === 0) {
        await supabase.from("notifications").insert([
          {
            deviceId: device.id,
            deviceName: device.name,
            title: "High Temperature Critical Limit",
            message: `Sensor exceeded limit! ${device.name} reached ${updated.temp}°C (Threshold is ${limitMax}°C)`,
            type: "alert",
            read: false,
            timestamp: new Date().toISOString(),
          },
        ]);
      }
    }

    return NextResponse.json({
      success: true,
      deviceId: device.id,
      status: "online",
    });
  } catch (error) {
    console.error("Error processing telemetry payload on Supabase:", error);
    return NextResponse.json({ error: "Failed to process telemetry payload" }, { status: 500 });
  }
}
