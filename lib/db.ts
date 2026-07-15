import fs from "fs";
import path from "path";

export interface Device {
  id: string;
  name: string;
  status: "online" | "offline";
  type: "ESP32-Telemetry" | "ESP32-Camera" | "ESP32-Tracker" | "ESP32-Gateway" | "ESP32-Audio";
  apiKey: string;
  battery: number;
  rssi: number;
  lastSeen: string;
  location: string;
  ipAddress: string;
  firmwareVersion: string;
  cpuUsage: number;
  ramUsage: number;
  temp: number;
  humidity: number;
  lat?: number;
  lng?: number;
  motionDetected: boolean;
  thresholds: {
    tempMax: number;
    humidityMin: number;
  };
}

export interface SensorHistory {
  timestamp: string;
  temp: number;
  humidity: number;
  rssi: number;
}

export interface DeviceLog {
  id: string;
  deviceId: string;
  timestamp: string;
  level: "info" | "warn" | "error";
  message: string;
}

export interface MediaItem {
  id: string;
  deviceId: string;
  timestamp: string;
  type: "image" | "video" | "audio";
  url: string;
  title: string;
}

export interface NotificationItem {
  id: string;
  deviceId?: string;
  deviceName?: string;
  timestamp: string;
  title: string;
  message: string;
  read: boolean;
  type: "alert" | "system";
}

interface DatabaseSchema {
  devices: Device[];
  history: Record<string, SensorHistory[]>;
  logs: DeviceLog[];
  media: MediaItem[];
  notifications: NotificationItem[];
}

const dbFolder = path.join(process.cwd(), "data");
const dbPath = path.join(dbFolder, "db.json");

// Ensure DB directory and file exist
function initDb() {
  if (!fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder, { recursive: true });
  }
  if (!fs.existsSync(dbPath)) {
    const emptyDb: DatabaseSchema = {
      devices: [],
      history: {},
      logs: [],
      media: [],
      notifications: [],
    };
    fs.writeFileSync(dbPath, JSON.stringify(emptyDb, null, 2), "utf8");
  }

  // Cleanup unwanted files automatically on server start
  const unwantedFiles = [
    path.join(process.cwd(), "README copy.md"),
    path.join(process.cwd(), "feature.md"),
  ];

  unwantedFiles.forEach((file) => {
    try {
      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
        console.log(`[Startup Cleanup] Deleted unwanted file: ${file}`);
      }
    } catch (err) {
      console.error(`[Startup Cleanup] Failed to delete file ${file}:`, err);
    }
  });
}

export function readDb(): DatabaseSchema {
  initDb();
  try {
    const data = fs.readFileSync(dbPath, "utf8");
    return JSON.parse(data) as DatabaseSchema;
  } catch (error) {
    console.error("Failed to read DB file, returning empty state:", error);
    return {
      devices: [],
      history: {},
      logs: [],
      media: [],
      notifications: [],
    };
  }
}

export function writeDb(data: DatabaseSchema): void {
  initDb();
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Failed to write to DB file:", error);
  }
}
