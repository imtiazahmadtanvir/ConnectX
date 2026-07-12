"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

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
  addDevice: (name: string, type: Device["type"], location: string) => Device;
  toggleDeviceStatus: (id: string) => void;
  updateDeviceThresholds: (id: string, tempMax: number, humidityMin: number) => void;
  clearNotifications: () => void;
  markNotificationRead: (id: string) => void;
  deleteDevice: (id: string) => void;
  addDeviceLog: (deviceId: string, message: string, level: DeviceLog["level"]) => void;
  updateChannels: (channels: NotificationChannels) => void;
}

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

const initialDevices: Device[] = [
  {
    id: "device-1",
    name: "Living Room ESP32",
    status: "online",
    type: "ESP32-Telemetry",
    apiKey: "cx_live_a1b2c3d4e5f6g7h8",
    battery: 84,
    rssi: -62,
    lastSeen: new Date().toISOString(),
    location: "Living Room",
    ipAddress: "192.168.1.150",
    firmwareVersion: "v1.2.4",
    cpuUsage: 12,
    ramUsage: 45,
    temp: 22.5,
    humidity: 48.2,
    motionDetected: false,
    thresholds: { tempMax: 28, humidityMin: 30 },
  },
  {
    id: "device-2",
    name: "Greenhouse Monitor",
    status: "online",
    type: "ESP32-Telemetry",
    apiKey: "cx_live_z9y8x7w6v5u4t3s2",
    battery: 98,
    rssi: -74,
    lastSeen: new Date().toISOString(),
    location: "Backyard Greenhouse",
    ipAddress: "192.168.1.155",
    firmwareVersion: "v1.2.4",
    cpuUsage: 18,
    ramUsage: 50,
    temp: 27.8,
    humidity: 65.4,
    motionDetected: false,
    thresholds: { tempMax: 35, humidityMin: 45 },
  },
  {
    id: "device-3",
    name: "Front Door Security Camera",
    status: "online",
    type: "ESP32-Camera",
    apiKey: "cx_live_k1j2h3g4f5e6d7c8",
    battery: 52,
    rssi: -55,
    lastSeen: new Date().toISOString(),
    location: "Front Porch",
    ipAddress: "192.168.1.160",
    firmwareVersion: "v2.0.1",
    cpuUsage: 42,
    ramUsage: 78,
    temp: 24.1,
    humidity: 52.0,
    motionDetected: false,
    thresholds: { tempMax: 40, humidityMin: 20 },
  },
  {
    id: "device-4",
    name: "Asset Tracker",
    status: "online",
    type: "ESP32-Tracker",
    apiKey: "cx_live_m9n8b7v6c5x4z3a2",
    battery: 41,
    rssi: -82,
    lastSeen: new Date().toISOString(),
    location: "Delivery Truck #3",
    ipAddress: "10.0.8.21",
    firmwareVersion: "v1.1.0",
    cpuUsage: 8,
    ramUsage: 35,
    temp: 21.0,
    humidity: 40.5,
    lat: 40.7128,
    lng: -74.006,
    motionDetected: true,
    thresholds: { tempMax: 30, humidityMin: 20 },
  },
  {
    id: "device-5",
    name: "Server Room Monitor",
    status: "offline",
    type: "ESP32-Telemetry",
    apiKey: "cx_live_q1w2e3r4t5y6u7i8",
    battery: 0,
    rssi: -95,
    lastSeen: new Date(Date.now() - 3600000 * 4).toISOString(),
    location: "Basement Rack A",
    ipAddress: "192.168.2.12",
    firmwareVersion: "v1.2.3",
    cpuUsage: 0,
    ramUsage: 0,
    temp: 18.5,
    humidity: 42.0,
    motionDetected: false,
    thresholds: { tempMax: 25, humidityMin: 35 },
  },
];

const initialMedia: MediaItem[] = [
  {
    id: "media-1",
    deviceId: "device-3",
    timestamp: new Date(Date.now() - 600000).toISOString(),
    type: "image",
    url: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
    title: "Front Door Motion Trigger",
  },
  {
    id: "media-2",
    deviceId: "device-3",
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    type: "image",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    title: "Scheduled Morning Capture",
  },
  {
    id: "media-3",
    deviceId: "device-3",
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    type: "audio",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    title: "Doorbell Ring Intercom Audio",
  },
];

const initialLogs: DeviceLog[] = [
  {
    id: "log-1",
    deviceId: "device-1",
    timestamp: new Date(Date.now() - 60000).toISOString(),
    level: "info",
    message: "NTP time synchronized successfully.",
  },
  {
    id: "log-2",
    deviceId: "device-1",
    timestamp: new Date(Date.now() - 120000).toISOString(),
    level: "info",
    message: "WebSocket connection established with ConnectX backend.",
  },
  {
    id: "log-3",
    deviceId: "device-2",
    timestamp: new Date(Date.now() - 180000).toISOString(),
    level: "info",
    message: "Sensor DHT22 initialized successfully.",
  },
  {
    id: "log-4",
    deviceId: "device-3",
    timestamp: new Date(Date.now() - 300000).toISOString(),
    level: "warn",
    message: "Camera exposure adjustment took longer than expected (420ms).",
  },
  {
    id: "log-5",
    deviceId: "device-5",
    timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
    level: "error",
    message: "Battery level critical (0%). Initiating clean shutdown sequence.",
  },
];

const initialNotifications: NotificationItem[] = [
  {
    id: "notif-1",
    deviceId: "device-5",
    deviceName: "Server Room Monitor",
    timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
    title: "Device Offline Alert",
    message: "Server Room Monitor has disconnected and is offline.",
    read: false,
    type: "alert",
  },
  {
    id: "notif-2",
    deviceId: "device-3",
    deviceName: "Front Door Security Camera",
    timestamp: new Date(Date.now() - 600000).toISOString(),
    title: "Motion Detected",
    message: "Motion sensor triggered. Snapshots have been captured.",
    read: false,
    type: "alert",
  },
];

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

  // Load from localStorage or defaults
  useEffect(() => {
    const localDevices = localStorage.getItem("cx_devices");
    const localLogs = localStorage.getItem("cx_logs");
    const localMedia = localStorage.getItem("cx_media");
    const localNotif = localStorage.getItem("cx_notifications");
    const localChannels = localStorage.getItem("cx_channels");

    const activeDevices = localDevices ? JSON.parse(localDevices) : initialDevices;
    setDevices(activeDevices);
    setLogs(localLogs ? JSON.parse(localLogs) : initialLogs);
    setMedia(localMedia ? JSON.parse(localMedia) : initialMedia);
    setNotifications(localNotif ? JSON.parse(localNotif) : initialNotifications);
    if (localChannels) setChannels(JSON.parse(localChannels));

    // Initialize history for each device
    const initialHistory: Record<string, SensorHistory[]> = {};
    activeDevices.forEach((dev: Device) => {
      const storedHistory = localStorage.getItem(`cx_hist_${dev.id}`);
      if (storedHistory) {
        initialHistory[dev.id] = JSON.parse(storedHistory);
      } else {
        // Generate mock historical data for the last 2 hours
        const hist: SensorHistory[] = [];
        const baseTemp = dev.temp;
        const baseHum = dev.humidity;
        for (let i = 24; i >= 0; i--) {
          const time = new Date(Date.now() - i * 300000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });
          hist.push({
            timestamp: time,
            temp: parseFloat((baseTemp + (Math.random() - 0.5) * 2).toFixed(1)),
            humidity: parseFloat((baseHum + (Math.random() - 0.5) * 5).toFixed(1)),
            rssi: dev.rssi + Math.floor((Math.random() - 0.5) * 6),
          });
        }
        initialHistory[dev.id] = hist;
        localStorage.setItem(`cx_hist_${dev.id}`, JSON.stringify(hist));
      }
    });
    setHistory(initialHistory);
  }, []);

  // Save changes helper
  const saveDevicesState = (newDevices: Device[]) => {
    setDevices(newDevices);
    localStorage.setItem("cx_devices", JSON.stringify(newDevices));
  };

  const saveLogsState = (newLogs: DeviceLog[]) => {
    setLogs(newLogs);
    localStorage.setItem("cx_logs", JSON.stringify(newLogs));
  };

  const saveNotificationsState = (newNotifs: NotificationItem[]) => {
    setNotifications(newNotifs);
    localStorage.setItem("cx_notifications", JSON.stringify(newNotifs));
  };

  // Simulating Real-time telemetry in background
  useEffect(() => {
    const interval = setInterval(() => {
      if (devices.length === 0) return;

      const updatedDevices = devices.map((dev) => {
        if (dev.status === "offline") return dev;

        // Fluctuations
        const tempDiff = (Math.random() - 0.5) * 0.4;
        const humDiff = (Math.random() - 0.5) * 0.8;
        const newTemp = parseFloat((dev.temp + tempDiff).toFixed(1));
        const newHum = parseFloat((dev.humidity + humDiff).toFixed(1));
        const newRssi = Math.min(-30, Math.max(-95, dev.rssi + Math.floor((Math.random() - 0.5) * 4)));
        const newCpu = Math.min(100, Math.max(5, dev.cpuUsage + Math.floor((Math.random() - 0.5) * 8)));
        const newRam = Math.min(100, Math.max(10, dev.ramUsage + Math.floor((Math.random() - 0.5) * 4)));
        let newMotion = dev.motionDetected;

        // Random Motion triggers for camera/tracker
        if (dev.type === "ESP32-Camera" && Math.random() > 0.95) {
          newMotion = !dev.motionDetected;
          if (newMotion) {
            // Trigger an alert notification and mock image capture
            const timestamp = new Date().toISOString();
            const notifId = `notif-${Math.random().toString(36).substr(2, 9)}`;
            const mediaId = `media-${Math.random().toString(36).substr(2, 9)}`;
            const images = [
              "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
            ];
            const randomImg = images[Math.floor(Math.random() * images.length)];

            // Create notification
            const newNotif: NotificationItem = {
              id: notifId,
              deviceId: dev.id,
              deviceName: dev.name,
              timestamp,
              title: "Motion Event Captured",
              message: `Camera ${dev.name} detected activity at ${dev.location}.`,
              read: false,
              type: "alert",
            };
            setNotifications((prev) => {
              const updated = [newNotif, ...prev].slice(0, 50);
              localStorage.setItem("cx_notifications", JSON.stringify(updated));
              return updated;
            });

            // Create log
            const newLog: DeviceLog = {
              id: `log-${Math.random().toString(36).substr(2, 9)}`,
              deviceId: dev.id,
              timestamp,
              level: "warn",
              message: "Motion trigger detected. Frame stored successfully.",
            };
            setLogs((prev) => {
              const updated = [newLog, ...prev].slice(0, 100);
              localStorage.setItem("cx_logs", JSON.stringify(updated));
              return updated;
            });

            // Create image asset
            const newMediaItem: MediaItem = {
              id: mediaId,
              deviceId: dev.id,
              timestamp,
              type: "image",
              url: randomImg,
              title: `Visitor at ${new Date().toLocaleTimeString()}`,
            };
            setMedia((prev) => {
              const updated = [newMediaItem, ...prev].slice(0, 20);
              localStorage.setItem("cx_media", JSON.stringify(updated));
              return updated;
            });
          }
        }

        // Random tracking coordinates simulation
        let newLat = dev.lat;
        let newLng = dev.lng;
        if (dev.type === "ESP32-Tracker" && dev.lat && dev.lng) {
          newLat = dev.lat + (Math.random() - 0.5) * 0.0005;
          newLng = dev.lng + (Math.random() - 0.5) * 0.0005;
        }

        // Battery discharge
        const batteryDrain = Math.random() > 0.98 ? 1 : 0;
        const newBattery = Math.max(5, dev.battery - batteryDrain);

        // Check alerts / threshold checks
        if (newTemp > dev.thresholds.tempMax) {
          const timestamp = new Date().toISOString();
          const notifId = `notif-alert-${dev.id}-${Math.floor(Date.now() / 60000)}`; // limit duplicate triggers to 1 per minute
          
          setNotifications((prev) => {
            if (prev.some((n) => n.id === notifId)) return prev;
            const newNotif: NotificationItem = {
              id: notifId,
              deviceId: dev.id,
              deviceName: dev.name,
              timestamp,
              title: "High Temperature Critical Limit",
              message: `Sensor exceeded limit! ${dev.name} reached ${newTemp}°C (Threshold is ${dev.thresholds.tempMax}°C)`,
              read: false,
              type: "alert",
            };
            const updated = [newNotif, ...prev].slice(0, 50);
            localStorage.setItem("cx_notifications", JSON.stringify(updated));
            return updated;
          });
        }

        // Update history
        setHistory((prevHist) => {
          const deviceHist = prevHist[dev.id] || [];
          const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
          const newHist = [...deviceHist, { timestamp: time, temp: newTemp, humidity: newHum, rssi: newRssi }].slice(-25);
          localStorage.setItem(`cx_hist_${dev.id}`, JSON.stringify(newHist));
          return { ...prevHist, [dev.id]: newHist };
        });

        return {
          ...dev,
          temp: newTemp,
          humidity: newHum,
          rssi: newRssi,
          cpuUsage: newCpu,
          ramUsage: newRam,
          battery: newBattery,
          motionDetected: newMotion,
          lat: newLat,
          lng: newLng,
          lastSeen: new Date().toISOString(),
        };
      });

      setDevices(updatedDevices);
      localStorage.setItem("cx_devices", JSON.stringify(updatedDevices));
    }, 4000);

    return () => clearInterval(interval);
  }, [devices]);

  // Actions
  const addDevice = (name: string, type: Device["type"], location: string): Device => {
    const id = `device-${Math.random().toString(36).substr(2, 9)}`;
    const apiKey = `cx_live_${Math.random().toString(36).substr(2, 16)}`;
    const newDevice: Device = {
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
      thresholds: { tempMax: 30, humidityMin: 35 },
      ...(type === "ESP32-Tracker" ? { lat: 40.7128 + (Math.random() - 0.5) * 0.1, lng: -74.006 + (Math.random() - 0.5) * 0.1 } : {}),
    };

    const updated = [...devices, newDevice];
    saveDevicesState(updated);

    // Create log
    addDeviceLog(id, `Device ${name} registered on platform. Provisioning credentials.`, "info");
    return newDevice;
  };

  const toggleDeviceStatus = (id: string) => {
    const updated = devices.map((dev) => {
      if (dev.id !== id) return dev;
      const isOnline = dev.status === "online";
      
      // Log connection change
      addDeviceLog(
        id,
        isOnline 
          ? "Client connection closed by host." 
          : "Reconnected to WS stream. Active payload received.",
        isOnline ? "warn" : "info"
      );

      return {
        ...dev,
        status: isOnline ? ("offline" as const) : ("online" as const),
        cpuUsage: isOnline ? 0 : 15,
        ramUsage: isOnline ? 0 : 38,
        lastSeen: new Date().toISOString(),
      };
    });
    saveDevicesState(updated);
  };

  const updateDeviceThresholds = (id: string, tempMax: number, humidityMin: number) => {
    const updated = devices.map((dev) => {
      if (dev.id !== id) return dev;
      return {
        ...dev,
        thresholds: { tempMax, humidityMin },
      };
    });
    saveDevicesState(updated);
    addDeviceLog(id, `Threshold configuration updated. (Temp Max: ${tempMax}°C, Hum Min: ${humidityMin}%)`, "info");
  };

  const deleteDevice = (id: string) => {
    const updated = devices.filter((d) => d.id !== id);
    saveDevicesState(updated);
    // Remove history
    localStorage.removeItem(`cx_hist_${id}`);
  };

  const clearNotifications = () => {
    saveNotificationsState([]);
  };

  const markNotificationRead = (id: string) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    saveNotificationsState(updated);
  };

  const addDeviceLog = (deviceId: string, message: string, level: DeviceLog["level"]) => {
    const newLog: DeviceLog = {
      id: `log-${Math.random().toString(36).substr(2, 9)}`,
      deviceId,
      timestamp: new Date().toISOString(),
      level,
      message,
    };
    const updated = [newLog, ...logs].slice(0, 100);
    saveLogsState(updated);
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
        addDevice,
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
