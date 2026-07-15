import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import crypto from "crypto";

// GET /api/devices — List all devices
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const type = searchParams.get("type");
    const search = searchParams.get("search");

    let query = supabase.from("devices").select("*");

    if (status && status !== "all") {
      query = query.eq("status", status);
    }
    if (type && type !== "all") {
      query = query.eq("type", type);
    }

    const { data: devices, error } = await query.order("createdAt", { ascending: false });

    if (error) {
      throw error;
    }

    let filtered = devices || [];

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (d: any) =>
          d.name?.toLowerCase().includes(q) ||
          d.location?.toLowerCase().includes(q) ||
          d.apiKey?.toLowerCase().includes(q)
      );
    }

    // Map database columns to front-end threshold structure
    const mapped = filtered.map((dev: any) => ({
      ...dev,
      thresholds: {
        tempMax: dev.tempMax ?? 30,
        humidityMin: dev.humidityMin ?? 35,
      },
    }));

    return NextResponse.json(mapped);
  } catch (error) {
    console.error("Error fetching devices from Supabase:", error);
    return NextResponse.json({ error: "Failed to fetch devices" }, { status: 500 });
  }
}

// POST /api/devices — Register a new device
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, type, location } = body;

    if (!name || !type || !location) {
      return NextResponse.json({ error: "name, type, and location are required" }, { status: 400 });
    }

    const apiKey = `cx_live_${crypto.randomBytes(8).toString("hex")}`;
    const id = `device-${Math.random().toString(36).substr(2, 9)}`;

    const newDevice = {
      id,
      name,
      status: "online",
      type,
      apiKey,
      battery: 100,
      rssi: -50,
      lastSeen: new Date().toISOString(),
      location,
      ipAddress: `192.168.1.${Math.floor(Math.random() * 100) + 100}`,
      firmwareVersion: "v1.0.0",
      cpuUsage: 10,
      ramUsage: 35,
      temp: type === "ESP32-Tracker" ? 20.0 : 23.5,
      humidity: 50.0,
      motionDetected: false,
      tempMax: 30,
      humidityMin: 35,
      ...(type === "ESP32-Tracker"
        ? {
            lat: 40.7128 + (Math.random() - 0.5) * 0.1,
            lng: -74.006 + (Math.random() - 0.5) * 0.1,
          }
        : {}),
    };

    const { data: inserted, error } = await supabase.from("devices").insert([newDevice]).select();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: `Database Error: ${error.message}. (Table 'devices' may not exist. Please run the SQL schema script in your Supabase dashboard).` },
        { status: 400 }
      );
    }

    // Log the registration
    const { error: logError } = await supabase.from("device_logs").insert([
      {
        deviceId: id,
        level: "info",
        message: `Device ${name} registered on platform. Provisioning credentials.`,
        timestamp: new Date().toISOString(),
      },
    ]);

    if (logError) {
      console.warn("Failed to create registration log on Supabase:", logError.message);
    }

    const result = inserted?.[0] || newDevice;
    const mapped = {
      ...result,
      thresholds: {
        tempMax: result.tempMax ?? 30,
        humidityMin: result.humidityMin ?? 35,
      },
    };

    return NextResponse.json(mapped, { status: 201 });
  } catch (error: any) {
    console.error("Error creating device on Supabase:", error);
    return NextResponse.json({ error: "Failed to create device" }, { status: 500 });
  }
}
