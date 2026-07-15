-- ConnectX Supabase Database Tables Setup
-- Copy this entire block and paste it into the Supabase SQL Editor (SQL Editor -> New Query -> Run)

-- 1. Create Devices Table
CREATE TABLE IF NOT EXISTS devices (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'ESP32-Audio',
    "apiKey" TEXT UNIQUE NOT NULL,
    status TEXT NOT NULL DEFAULT 'offline',
    location TEXT NOT NULL DEFAULT '',
    "ipAddress" TEXT NOT NULL DEFAULT '',
    "firmwareVersion" TEXT NOT NULL DEFAULT 'v1.0.0',
    battery DOUBLE PRECISION NOT NULL DEFAULT 100,
    rssi INT NOT NULL DEFAULT -50,
    "cpuUsage" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "ramUsage" DOUBLE PRECISION NOT NULL DEFAULT 0,
    temp DOUBLE PRECISION NOT NULL DEFAULT 0,
    humidity DOUBLE PRECISION NOT NULL DEFAULT 0,
    lat DOUBLE PRECISION,
    lng DOUBLE PRECISION,
    "motionDetected" BOOLEAN NOT NULL DEFAULT FALSE,
    "tempMax" DOUBLE PRECISION NOT NULL DEFAULT 30,
    "humidityMin" DOUBLE PRECISION NOT NULL DEFAULT 35,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "lastSeen" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- 2. Create Sensor Readings Table (Telemetry History)
CREATE TABLE IF NOT EXISTS sensor_readings (
    id BIGSERIAL PRIMARY KEY,
    "deviceId" TEXT REFERENCES devices(id) ON DELETE CASCADE,
    temp DOUBLE PRECISION NOT NULL DEFAULT 0,
    humidity DOUBLE PRECISION NOT NULL DEFAULT 0,
    rssi INT NOT NULL DEFAULT 0,
    battery DOUBLE PRECISION NOT NULL DEFAULT 0,
    "cpuUsage" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "ramUsage" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- 3. Create Device Logs Table (Console History)
CREATE TABLE IF NOT EXISTS device_logs (
    id BIGSERIAL PRIMARY KEY,
    "deviceId" TEXT REFERENCES devices(id) ON DELETE CASCADE,
    level TEXT NOT NULL DEFAULT 'info',
    message TEXT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- 4. Create Media Items Table (Voice Recordings Metadata)
CREATE TABLE IF NOT EXISTS media_items (
    id BIGSERIAL PRIMARY KEY,
    "deviceId" TEXT REFERENCES devices(id) ON DELETE CASCADE,
    type TEXT NOT NULL DEFAULT 'audio',
    url TEXT NOT NULL,
    title TEXT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- 5. Create Notifications Table (Threshold Alerts)
CREATE TABLE IF NOT EXISTS notifications (
    id BIGSERIAL PRIMARY KEY,
    "deviceId" TEXT REFERENCES devices(id) ON DELETE CASCADE,
    "deviceName" TEXT,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'system',
    read BOOLEAN NOT NULL DEFAULT FALSE,
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Disable Row Level Security (RLS) for testing on all tables
ALTER TABLE devices DISABLE ROW LEVEL SECURITY;
ALTER TABLE sensor_readings DISABLE ROW LEVEL SECURITY;
ALTER TABLE device_logs DISABLE ROW LEVEL SECURITY;
ALTER TABLE media_items DISABLE ROW LEVEL SECURITY;
ALTER TABLE notifications DISABLE ROW LEVEL SECURITY;
