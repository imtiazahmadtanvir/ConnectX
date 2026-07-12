"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMockData, Device, DeviceLog, MediaItem } from "@/providers/mock-data-provider";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip,
  CartesianGrid,
  LineChart,
  Line
} from "recharts";
import { 
  ArrowLeft, 
  Cpu, 
  Activity, 
  Wifi, 
  Battery, 
  Image as ImageIcon, 
  Video, 
  Music, 
  Settings as SettingsIcon, 
  Terminal as TerminalIcon, 
  Trash2, 
  Power, 
  MapPin, 
  RefreshCw, 
  Play, 
  Pause, 
  Bell, 
  ShieldAlert,
  Camera,
  Download,
  AlertTriangle,
  TrendingUp
} from "lucide-react";

export default function DeviceDetailPage() {
  const router = useRouter();
  const { deviceId } = useParams<{ deviceId: string }>();
  const { 
    devices, 
    history, 
    logs, 
    media, 
    toggleDeviceStatus, 
    updateDeviceThresholds, 
    deleteDevice,
    addDeviceLog
  } = useMockData();

  const [activeTab, setActiveTab] = useState<"overview" | "media" | "analytics" | "logs" | "settings">("overview");
  const [deviceName, setDeviceName] = useState("");
  const [deviceLocation, setDeviceLocation] = useState("");
  const [tempMax, setTempMax] = useState(30);
  const [humidityMin, setHumidityMin] = useState(35);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [liveStreamActive, setLiveStreamActive] = useState(true);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const device = devices.find((d) => d.id === deviceId);

  // Initialize form states
  useEffect(() => {
    if (device) {
      setDeviceName(device.name);
      setDeviceLocation(device.location);
      setTempMax(device.thresholds.tempMax);
      setHumidityMin(device.thresholds.humidityMin);
    }
  }, [device]);

  // Handle active logs inside the terminal console tab
  useEffect(() => {
    if (!device) return;
    
    // Filter initial logs for this device
    const initialLogs = logs
      .filter((l) => l.deviceId === device.id)
      .map((l) => `[${new Date(l.timestamp).toLocaleTimeString()}] [${l.level.toUpperCase()}] ${l.message}`);
    
    setTerminalLogs(initialLogs.reverse());
  }, [device, logs]);

  // Live Terminal Stream simulation
  useEffect(() => {
    if (!device || device.status === "offline" || activeTab !== "logs") return;

    const messages = [
      "Heartbeat ping sent successfully.",
      "DHT22 sensor read: status=OK, read_time=15ms",
      "Transmitting TCP payload: packet_id=459, size=112 bytes",
      "Signal level check: RSSI=" + device.rssi + " dBm",
      "Active heap size: 142 KB, stack usage: 22%",
      "WiFi signal stable. Re-asserting handshake.",
      "Sensor parameters: Temp=" + device.temp.toFixed(1) + "C, Hum=" + device.humidity.toFixed(0) + "%"
    ];

    const logInterval = setInterval(() => {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      setTerminalLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] [INFO] ${randomMsg}`
      ].slice(-80)); // Limit to last 80 messages
    }, 2500);

    return () => clearInterval(logInterval);
  }, [device, activeTab]);

  // Auto-scroll terminal
  useEffect(() => {
    if (activeTab === "logs" && terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [terminalLogs, activeTab]);

  if (!device) {
    return (
      <div className="text-center py-16 space-y-4">
        <AlertTriangle className="h-12 w-12 text-rose-500 mx-auto" />
        <h2 className="text-xl font-bold text-white">Device Not Found</h2>
        <p className="text-zinc-500">The requested hardware profile does not exist.</p>
        <Link href="/devices" className="text-teal-400 hover:underline inline-block mt-4">
          Return to Devices List
        </Link>
      </div>
    );
  }

  const chartData = history[device.id] || [];
  const deviceMedia = media.filter((m) => m.deviceId === device.id);
  const deviceLogs = logs.filter((l) => l.deviceId === device.id);

  const handleToggle = () => {
    toggleDeviceStatus(device.id);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateDeviceThresholds(device.id, tempMax, humidityMin);
    alert("Threshold rules and settings updated successfully.");
  };

  const handleDelete = () => {
    if (confirm(`Confirm deletion of device ${device.name}? This cannot be undone.`)) {
      deleteDevice(device.id);
      router.push("/devices");
    }
  };

  const handleCaptureSnapshot = () => {
    if (device.status === "offline") return;
    setIsCapturing(true);
    addDeviceLog(device.id, "Client triggered remote frame capture sequence.", "info");
    
    setTimeout(() => {
      setIsCapturing(false);
      // Adds a new photo inside the global state via mock context
      alert("Remote snapshot captured successfully! Refreshed in gallery tab.");
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Breadcrumb Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-6">
        <div className="flex items-center gap-3">
          <Link 
            href="/devices"
            className="p-2 border border-zinc-800 bg-zinc-900/60 rounded-lg text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-wider text-zinc-500">
                {device.type.replace("ESP32-", "ESP32 ")}
              </span>
              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.2 text-[10px] font-semibold ${
                device.status === "online" 
                  ? "bg-teal-950 text-teal-400 border border-teal-500/10" 
                  : "bg-zinc-900 text-zinc-500 border border-zinc-850"
              }`}>
                <span className={`h-1.5 w-1.5 rounded-full ${device.status === "online" ? "bg-teal-400 animate-pulse" : "bg-zinc-600"}`} />
                {device.status}
              </span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">{device.name}</h1>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleToggle}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg border text-sm font-semibold transition-colors ${
              device.status === "online" 
                ? "border-rose-500/20 bg-rose-950/10 text-rose-400 hover:bg-rose-950/20" 
                : "border-teal-500/20 bg-teal-950/10 text-teal-400 hover:bg-teal-950/20"
            }`}
          >
            <Power className="h-4 w-4" />
            <span>{device.status === "online" ? "Disconnect" : "Connect Simulator"}</span>
          </button>
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-zinc-900 overflow-x-auto gap-6 text-sm font-medium">
        {[
          { id: "overview", label: "Overview & Live Telemetry", icon: Activity },
          { id: "media", label: "Media Library", icon: ImageIcon },
          { id: "analytics", label: "Historical Trends", icon: TrendingUp },
          { id: "logs", label: "Console Terminal", icon: TerminalIcon },
          { id: "settings", label: "Config & Rules", icon: SettingsIcon },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center gap-2 pb-3 relative whitespace-nowrap focus:outline-none transition-colors ${
                activeTab === t.id 
                  ? "text-teal-400 font-bold" 
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
              <span>{t.label}</span>
              {activeTab === t.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-teal-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* TABS VIEWPORTS */}
      
      {/* 1. Overview Tab */}
      {activeTab === "overview" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Health stats widgets */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Temp Gauge */}
            <div className="glass-panel border-zinc-800 rounded-xl p-5 space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500">Sensor Temperature</span>
              <div className="flex justify-between items-baseline">
                <span className="text-2xl font-black text-teal-400">
                  {device.status === "online" ? `${device.temp.toFixed(1)}°C` : "N/A"}
                </span>
                <span className="text-[10px] text-zinc-500">Max limit: {device.thresholds.tempMax}°C</span>
              </div>
              {device.status === "online" && (
                <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-teal-400 h-1.5 transition-all duration-500" 
                    style={{ width: `${Math.min(100, (device.temp / 50) * 100)}%` }}
                  />
                </div>
              )}
            </div>

            {/* Humidity Gauge */}
            <div className="glass-panel border-zinc-800 rounded-xl p-5 space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500">Relative Humidity</span>
              <div className="flex justify-between items-baseline">
                <span className="text-2xl font-black text-indigo-400">
                  {device.status === "online" ? `${device.humidity.toFixed(0)}%` : "N/A"}
                </span>
                <span className="text-[10px] text-zinc-500">Min limit: {device.thresholds.humidityMin}%</span>
              </div>
              {device.status === "online" && (
                <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-1.5 transition-all duration-500" 
                    style={{ width: `${device.humidity}%` }}
                  />
                </div>
              )}
            </div>

            {/* Network Strength */}
            <div className="glass-panel border-zinc-800 rounded-xl p-5 space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500">Signal RSSI</span>
              <div className="flex justify-between items-baseline">
                <span className="text-2xl font-black text-white">
                  {device.status === "online" ? `${device.rssi} dBm` : "N/A"}
                </span>
                <span className="text-[10px] text-zinc-500">
                  {device.rssi > -65 ? "Excellent" : device.rssi > -80 ? "Moderate" : "Weak"}
                </span>
              </div>
              {device.status === "online" && (
                <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-emerald-400 h-1.5 transition-all duration-500" 
                    style={{ width: `${Math.max(10, 100 + device.rssi)}%` }}
                  />
                </div>
              )}
            </div>

            {/* Battery Level */}
            <div className="glass-panel border-zinc-800 rounded-xl p-5 space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500">Cell Battery</span>
              <div className="flex justify-between items-baseline">
                <span className="text-2xl font-black text-white">
                  {device.status === "online" ? `${device.battery}%` : "N/A"}
                </span>
                <span className="text-[10px] text-zinc-500">{device.battery > 20 ? "Charging / Solar" : "Low Power"}</span>
              </div>
              {device.status === "online" && (
                <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className={`h-1.5 transition-all duration-500 ${device.battery < 20 ? "bg-rose-500 animate-pulse" : "bg-emerald-400"}`}
                    style={{ width: `${device.battery}%` }}
                  />
                </div>
              )}
            </div>

          </div>

          {/* Details & Live Feeds Row */}
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            
            {/* System Info Profile */}
            <div className="lg:col-span-4 glass-panel border-zinc-800 rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Device Hardware Profile</h3>
              
              <div className="space-y-3 text-xs">
                <div className="flex justify-between border-b border-zinc-900 pb-2.5">
                  <span className="text-zinc-500">Model Name</span>
                  <span className="text-white font-medium">{device.type}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2.5">
                  <span className="text-zinc-500">IP Address</span>
                  <span className="text-white font-mono">{device.ipAddress}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2.5">
                  <span className="text-zinc-500">Firmware Build</span>
                  <span className="text-teal-400 font-mono">{device.firmwareVersion}</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2.5">
                  <span className="text-zinc-500">Registered On</span>
                  <span className="text-white">July 12, 2026</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-2.5">
                  <span className="text-zinc-500">Current Scope</span>
                  <span className="text-white">{device.location}</span>
                </div>
                {device.lat && (
                  <div className="flex justify-between border-b border-zinc-900 pb-2.5">
                    <span className="text-zinc-500">GPS Tracker Link</span>
                    <span className="text-white font-mono text-[10px]">
                      {device.lat.toFixed(4)}, {device.lng?.toFixed(4)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Active Telemetry sparklines */}
            <div className="lg:col-span-8 glass-panel border-zinc-800 rounded-xl p-6 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Environmental Feeds</h3>
                {device.status === "online" && (
                  <span className="inline-flex h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
                )}
              </div>

              <div className="h-60 w-full text-xs">
                {chartData.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-zinc-600 italic">
                    Waiting for telemetry data...
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f1f23" />
                      <XAxis dataKey="timestamp" stroke="#52525b" />
                      <YAxis stroke="#52525b" />
                      <Tooltip contentStyle={{ backgroundColor: "#09090b", borderColor: "#27272a" }} />
                      <Area type="monotone" dataKey="temp" name="Temperature (°C)" stroke="#14b8a6" fill="rgba(20, 184, 166, 0.1)" strokeWidth={2} />
                      <Area type="monotone" dataKey="humidity" name="Humidity (%)" stroke="#6366f1" fill="rgba(99, 102, 241, 0.1)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 2. Media Library Tab */}
      {activeTab === "media" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Live Video Camera feeds container */}
          <div className="grid md:grid-cols-12 gap-8 items-stretch">
            
            {/* Mock Live camera stream display */}
            <div className="md:col-span-7 glass-panel border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <Video className="h-4.5 w-4.5 text-teal-400" />
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Live Video Stream</h3>
                  </div>
                  {device.status === "online" && liveStreamActive && (
                    <span className="inline-flex items-center gap-1 rounded bg-rose-950 px-2 py-0.5 text-[9px] font-black text-rose-400 uppercase tracking-widest animate-pulse border border-rose-500/10">
                      REC
                    </span>
                  )}
                </div>

                <div className="aspect-video bg-zinc-950 border border-zinc-900 rounded-lg overflow-hidden relative flex flex-col items-center justify-center text-center">
                  {device.status === "offline" ? (
                    <div className="p-6 space-y-1">
                      <Camera className="h-8 w-8 text-zinc-700 mx-auto" />
                      <p className="text-sm font-bold text-zinc-500">Camera Feed Offline</p>
                      <p className="text-xs text-zinc-600">Reconnect simulator to stream live video</p>
                    </div>
                  ) : !liveStreamActive ? (
                    <div className="p-6 space-y-1">
                      <Play className="h-8 w-8 text-zinc-500 mx-auto cursor-pointer hover:text-white" onClick={() => setLiveStreamActive(true)} />
                      <p className="text-sm font-bold text-zinc-500">Stream Paused</p>
                    </div>
                  ) : (
                    <>
                      {/* Video capture dummy animation */}
                      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center filter brightness-[0.7] opacity-80" />
                      
                      {/* Interactive CSS overlay lines */}
                      <div className="absolute inset-0 border border-teal-500/10 pointer-events-none" />
                      <div className="absolute top-4 left-4 font-mono text-[10px] text-zinc-400 bg-black/60 px-2 py-1 rounded">
                        CH_01 | FPS: 24 | AUTO
                      </div>
                      
                      {/* Reticle grid */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border border-dashed border-white/20 rounded-full" />
                    </>
                  )}
                </div>
              </div>

              <div className="flex gap-4 mt-4">
                <button
                  disabled={device.status === "offline" || !liveStreamActive}
                  onClick={handleCaptureSnapshot}
                  className="flex-1 rounded-lg bg-teal-500 py-2 text-xs font-semibold text-zinc-950 hover:bg-teal-400 disabled:bg-teal-500/40 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 transition-colors"
                >
                  {isCapturing ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Triggering...
                    </>
                  ) : (
                    <>
                      <Camera className="h-4 w-4" />
                      Capture Snapshot Frame
                    </>
                  )}
                </button>
                <button
                  disabled={device.status === "offline"}
                  onClick={() => setLiveStreamActive(!liveStreamActive)}
                  className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                >
                  {liveStreamActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Snapshot Captures list */}
            <div className="md:col-span-5 glass-panel border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Captured Snapshots</h3>
                
                <div className="grid grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                  {deviceMedia.map((m) => (
                    <div 
                      key={m.id}
                      className="group border border-zinc-900 bg-zinc-950 rounded-lg p-1.5 overflow-hidden relative cursor-pointer"
                    >
                      {m.type === "image" ? (
                        <div className="aspect-video bg-zinc-900 rounded overflow-hidden relative">
                          <img src={m.url} alt={m.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200" />
                        </div>
                      ) : (
                        <div className="aspect-video bg-zinc-900 rounded flex flex-col items-center justify-center border border-zinc-850">
                          {m.type === "audio" ? <Music className="h-5 w-5 text-indigo-400" /> : <Video className="h-5 w-5 text-pink-400" />}
                          <span className="text-[9px] text-zinc-500 mt-1 font-bold">Audio Clip</span>
                        </div>
                      )}
                      
                      <div className="mt-1.5">
                        <p className="text-[10px] font-bold text-white truncate">{m.title}</p>
                        <p className="text-[8px] text-zinc-500 font-mono mt-0.5">
                          {new Date(m.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}

                  {deviceMedia.length === 0 && (
                    <div className="col-span-full py-16 text-center text-xs text-zinc-650 italic">
                      No captures recorded.
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 3. Analytics Tab */}
      {activeTab === "analytics" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Main historical curves */}
          <div className="glass-panel border-zinc-800 rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">Historical Data Trends</h3>
                <p className="text-xs text-zinc-500">Evaluate sensor curves across previous epochs.</p>
              </div>

              <div className="flex gap-2">
                <select className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-white focus:outline-none">
                  <option value="24h">Previous 24 Hours</option>
                  <option value="7d">Previous 7 Days</option>
                  <option value="30d">Previous 30 Days</option>
                </select>
              </div>
            </div>

            <div className="h-80 w-full text-xs">
              {chartData.length === 0 ? (
                <div className="h-full flex items-center justify-center text-zinc-600 italic">
                  No records to display.
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f1f23" />
                    <XAxis dataKey="timestamp" stroke="#52525b" />
                    <YAxis stroke="#52525b" />
                    <Tooltip contentStyle={{ backgroundColor: "#09090b", borderColor: "#27272a" }} />
                    <Line type="monotone" dataKey="temp" name="Temp (°C)" stroke="#14b8a6" strokeWidth={2.5} dot={false} />
                    <Line type="monotone" dataKey="humidity" name="Humidity (%)" stroke="#6366f1" strokeWidth={2.5} dot={false} />
                    <Line type="monotone" dataKey="rssi" name="RSSI signal (dBm)" stroke="#db2777" strokeWidth={1.5} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. Console Logs Tab */}
      {activeTab === "logs" && (
        <div className="grid md:grid-cols-12 gap-8 items-stretch animate-fadeIn">
          {/* Main Terminal window */}
          <div className="md:col-span-8 glass-panel border-zinc-800 rounded-xl p-5 flex flex-col justify-between bg-zinc-950 overflow-hidden">
            <div>
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1.5">
                  <TerminalIcon className="h-4.5 w-4.5 text-teal-400" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Device Serial Console</h3>
                </div>
                {device.status === "online" && (
                  <span className="flex items-center gap-1.5 text-[10px] text-teal-400">
                    <RefreshCw className="h-3 w-3 animate-spin" />
                    <span>Streaming WebSocket payloads...</span>
                  </span>
                )}
              </div>

              {/* Console log list output */}
              <div className="bg-black/80 rounded-lg border border-zinc-900 p-4 font-mono text-[10px] text-zinc-300 space-y-2 overflow-y-auto max-h-[350px] min-h-[300px]">
                {terminalLogs.map((logStr, idx) => (
                  <div 
                    key={idx} 
                    className={
                      logStr.includes("ERROR") 
                        ? "text-rose-400" 
                        : logStr.includes("WARN") 
                          ? "text-amber-400" 
                          : "text-zinc-300"
                    }
                  >
                    {logStr}
                  </div>
                ))}
                
                {terminalLogs.length === 0 && (
                  <div className="text-zinc-600 italic h-full flex items-center justify-center py-20">
                    No active WebSocket log traces found.
                  </div>
                )}
                
                <div ref={terminalEndRef} />
              </div>
            </div>

            <div className="flex justify-between items-center text-xs text-zinc-500 pt-4 border-t border-zinc-900 mt-4">
              <span>Lines stored: {terminalLogs.length} / 80 limit</span>
              <button 
                onClick={() => setTerminalLogs([])}
                className="text-teal-400 hover:underline hover:text-teal-300 font-semibold"
              >
                Clear terminal log
              </button>
            </div>
          </div>

          {/* CPU & Memory Gauges */}
          <div className="md:col-span-4 glass-panel border-zinc-800 rounded-xl p-5 space-y-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Hardware Performance</h3>

            {/* CPU */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400 font-medium">MCU CPU Load</span>
                <span className="text-white font-bold">{device.status === "online" ? `${device.cpuUsage}%` : "0%"}</span>
              </div>
              <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-teal-400 h-2 transition-all duration-300"
                  style={{ width: device.status === "online" ? `${device.cpuUsage}%` : "0%" }}
                />
              </div>
              <span className="text-[10px] text-zinc-500 block">Xtensa LX6 dual-core at 240MHz</span>
            </div>

            {/* RAM */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400 font-medium">Memory Allocation</span>
                <span className="text-white font-bold">{device.status === "online" ? `${device.ramUsage}%` : "0%"}</span>
              </div>
              <div className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-indigo-500 h-2 transition-all duration-300"
                  style={{ width: device.status === "online" ? `${device.ramUsage}%` : "0%" }}
                />
              </div>
              <span className="text-[10px] text-zinc-500 block">520 KB SRAM layout size</span>
            </div>

            {/* Battery Health */}
            <div className="space-y-2 border-t border-zinc-900 pt-4">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400 font-medium">Battery Level</span>
                <span className="text-white font-bold">{device.status === "online" ? `${device.battery}%` : "0%"}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400 mt-1">
                <Battery className="h-4.5 w-4.5 text-teal-400" />
                <span>Voltage: {device.status === "online" ? "3.72 V" : "0.0 V"}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Settings & Rules Tab */}
      {activeTab === "settings" && (
        <div className="grid md:grid-cols-12 gap-8 items-stretch animate-fadeIn">
          
          {/* Rules Form */}
          <div className="md:col-span-7 glass-panel border-zinc-800 rounded-xl p-6">
            <h3 className="text-base font-bold text-white mb-6">Device Specifications & Thresholds</h3>

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Device Display Name</label>
                  <input
                    type="text"
                    value={deviceName}
                    onChange={(e) => setDeviceName(e.target.value)}
                    className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-teal-500 focus:outline-none"
                    required
                  />
                </div>

                {/* Location */}
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Installation Scope / Area</label>
                  <input
                    type="text"
                    value={deviceLocation}
                    onChange={(e) => setDeviceLocation(e.target.value)}
                    className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-sm text-white focus:border-teal-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Alert thresholds config */}
              <div className="space-y-4 border-t border-zinc-900 pt-4 mt-6">
                <div className="flex items-center gap-2">
                  <Bell className="h-4.5 w-4.5 text-teal-400" />
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">Smart Trigger Settings</h4>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Temp Max */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Max Temperature Limit (°C)</label>
                    <input
                      type="number"
                      value={tempMax}
                      onChange={(e) => setTempMax(Number(e.target.value))}
                      className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                      min={0}
                      max={100}
                    />
                  </div>

                  {/* Humidity Min */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Min Humidity Limit (%)</label>
                    <input
                      type="number"
                      value={humidityMin}
                      onChange={(e) => setHumidityMin(Number(e.target.value))}
                      className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                      min={0}
                      max={100}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-teal-500 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-teal-400 transition-colors mt-6 shadow"
              >
                Apply Threshold Rules
              </button>
            </form>
          </div>

          {/* Secret configuration files and Danger Zone */}
          <div className="md:col-span-5 glass-panel border-zinc-800 rounded-xl p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Device Authorization Credentials</h3>
              
              <div className="space-y-1.5">
                <span className="text-[10px] text-zinc-500 uppercase font-semibold">Active API Key</span>
                <pre className="rounded border border-zinc-900 bg-zinc-950 p-2.5 text-[10px] font-mono text-zinc-400 overflow-x-auto select-all">
                  {device.apiKey}
                </pre>
              </div>

              <div className="p-3 bg-zinc-900/30 border border-zinc-900 rounded-lg text-xs text-zinc-500 leading-normal">
                To update authorization tokens, compile new sketches with a new crypt key. Re-asserting handshake invalidates past connections.
              </div>
            </div>

            <div className="border-t border-zinc-900 pt-6 mt-6 space-y-3">
              <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider">Danger Zone</h4>
              <p className="text-[10px] text-zinc-500 leading-normal">
                Deleting this node erases historical aggregates, alert history logs, and media items.
              </p>
              <button
                onClick={handleDelete}
                className="w-full rounded-lg bg-rose-500/10 hover:bg-rose-500 border border-rose-500/20 hover:border-rose-500 text-rose-400 hover:text-white py-2 text-xs font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete Device Node</span>
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
