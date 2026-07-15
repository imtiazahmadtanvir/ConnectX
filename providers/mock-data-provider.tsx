"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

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

interface NotificationChannels {
  email: boolean;
  sms: boolean;
  telegram: boolean;
  push: boolean;
}

interface MockDataContextType {
  devices: Device[];
  history: Record<string, SensorHistory[]>;
  logs: DeviceLog[];
  media: MediaItem[];
  notifications: NotificationItem[];
  channels: NotificationChannels;
  addDevice: (name: string, type: Device["type"], location: string) => Promise<Device>;
  toggleDeviceStatus: (id: string) => void;
  updateDeviceThresholds: (id: string, tempMax: number, humidityMin: number) => void;
  clearNotifications: () => void;
  markNotificationRead: (id: string) => void;
  deleteDevice: (id: string) => void;
  addDeviceLog: (deviceId: string, message: string, level: DeviceLog["level"]) => void;
  updateChannels: (channels: NotificationChannels) => void;
}

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

export const MockDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [history, setHistory] = useState<Record<string, SensorHistory[]>>({});
  const [logs, setLogs] = useState<DeviceLog[]>([]);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [channels, setChannels] = useState<NotificationChannels>({
    email: true,
    sms: false,
    telegram: true,
    push: true,
  });

  // Load notification channels setting from local storage
  useEffect(() => {
    const localChannels = localStorage.getItem("cx_channels");
    if (localChannels) setChannels(JSON.parse(localChannels));
  }, []);

  // Fetch functions linked to real JSON DB API endpoints
  const fetchDevices = useCallback(async () => {
    try {
      const res = await fetch("/api/devices");
      if (res.ok) {
        const data = await res.json();
        setDevices(data);
      }
    } catch (err) {
      console.error("Failed to fetch devices:", err);
    }
  }, []);

  const fetchNotifications = useCallback(async () => {
    try {
      const res = await fetch("/api/notifications");
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
      }
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
    }
  }, []);

  const fetchDependentData = useCallback(async (currentDevices: Device[]) => {
    try {
      const newHistory: Record<string, SensorHistory[]> = {};
      const newLogs: DeviceLog[] = [];
      const newMedia: MediaItem[] = [];

      for (const dev of currentDevices) {
        // Fetch telemetry history
        const histRes = await fetch(`/api/devices/${dev.id}/telemetry?limit=25`);
        if (histRes.ok) {
          const histData = await histRes.json();
          newHistory[dev.id] = histData;
        }

        // Fetch logs
        const logsRes = await fetch(`/api/devices/${dev.id}/logs?limit=50`);
        if (logsRes.ok) {
          const logsData = await logsRes.json();
          newLogs.push(...logsData);
        }

        // Fetch media (recordings)
        const mediaRes = await fetch(`/api/devices/${dev.id}/media?limit=20`);
        if (mediaRes.ok) {
          const mediaData = await mediaRes.json();
          newMedia.push(...mediaData);
        }
      }

      // Sort logs descending
      newLogs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setLogs(newLogs.slice(0, 100));

      // Sort media descending
      newMedia.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setMedia(newMedia.slice(0, 50));

      setHistory(newHistory);
    } catch (err) {
      console.error("Error loading dependent device data:", err);
    }
  }, []);

  // Sync state initially
  useEffect(() => {
    const initFetch = async () => {
      await fetchDevices();
      await fetchNotifications();
    };
    initFetch();
  }, [fetchDevices, fetchNotifications]);

  // When devices state changes, load history/logs/media
  useEffect(() => {
    if (devices.length > 0) {
      fetchDependentData(devices);
    }
  }, [devices, fetchDependentData]);

  // Periodic polling every 4 seconds to simulate real-time socket updates
  useEffect(() => {
    const interval = setInterval(async () => {
      await fetchDevices();
      await fetchNotifications();
    }, 4000);
    return () => clearInterval(interval);
  }, [fetchDevices, fetchNotifications]);

  // Actions
  const addDevice = async (name: string, type: Device["type"], location: string): Promise<Device> => {
    const res = await fetch("/api/devices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, type, location }),
    });

    if (!res.ok) {
      throw new Error("Failed to register device");
    }

    const device = await res.json();
    setDevices((prev) => [device, ...prev]);
    return device;
  };

  const toggleDeviceStatus = async (id: string) => {
    try {
      const res = await fetch(`/api/devices/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle_status" }),
      });
      if (res.ok) {
        const updated = await res.json();
        setDevices((prev) => prev.map((d) => (d.id === id ? updated : d)));
      }
    } catch (err) {
      console.error("Failed to toggle status:", err);
    }
  };

  const updateDeviceThresholds = async (id: string, tempMax: number, humidityMin: number) => {
    try {
      const res = await fetch(`/api/devices/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tempMax, humidityMin }),
      });
      if (res.ok) {
        const updated = await res.json();
        setDevices((prev) => prev.map((d) => (d.id === id ? updated : d)));
      }
    } catch (err) {
      console.error("Failed to update thresholds:", err);
    }
  };

  const deleteDevice = async (id: string) => {
    try {
      const res = await fetch(`/api/devices/${id}`, { method: "DELETE" });
      if (res.ok) {
        setDevices((prev) => prev.filter((d) => d.id !== id));
        setLogs((prev) => prev.filter((l) => l.deviceId !== id));
        setMedia((prev) => prev.filter((m) => m.deviceId !== id));
      }
    } catch (err) {
      console.error("Failed to delete device:", err);
    }
  };

  const clearNotifications = async () => {
    try {
      const res = await fetch("/api/notifications", { method: "DELETE" });
      if (res.ok) {
        setNotifications([]);
      }
    } catch (err) {
      console.error("Failed to clear notifications:", err);
    }
  };

  const markNotificationRead = async (id: string) => {
    try {
      const res = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
      }
    } catch (err) {
      console.error("Failed to mark notification read:", err);
    }
  };

  const addDeviceLog = (deviceId: string, message: string, level: DeviceLog["level"]) => {
    // Local logs representation (actual logs written by telemetry/upload POST api)
    const localLog: DeviceLog = {
      id: `log-local-${Date.now()}`,
      deviceId,
      timestamp: new Date().toISOString(),
      level,
      message,
    };
    setLogs((prev) => [localLog, ...prev].slice(0, 100));
  };

  const updateChannels = (newChannels: NotificationChannels) => {
    setChannels(newChannels);
    localStorage.setItem("cx_channels", JSON.stringify(newChannels));
  };

  return (
    <MockDataContext.Provider
      value={{
        devices,
        history,
        logs,
        media,
        notifications,
        channels,
        addDevice: addDevice as any, // Cast for matching page signatures
        toggleDeviceStatus,
        updateDeviceThresholds,
        clearNotifications,
        markNotificationRead,
        deleteDevice,
        addDeviceLog,
        updateChannels,
      }}
    >
      {children}
    </MockDataContext.Provider>
  );
};

export const useMockData = () => {
  const context = useContext(MockDataContext);
  if (context === undefined) {
    throw new Error("useMockData must be used within a MockDataProvider");
  }
  return context;
};
