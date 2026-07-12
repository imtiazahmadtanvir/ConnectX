"use client";

import React from "react";
import Link from "next/link";
import { useMockData, Device } from "@/providers/mock-data-provider";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip,
  CartesianGrid 
} from "recharts";
import { 
  Cpu, 
  Wifi, 
  Battery, 
  AlertTriangle, 
  FolderOpen, 
  Plus, 
  ArrowRight,
  TrendingUp,
  MapPin,
  RefreshCw,
  Compass
} from "lucide-react";

export default function DashboardPage() {
  const { devices, history, notifications, media } = useMockData();

  const totalDevices = devices.length;
  const onlineDevices = devices.filter((d) => d.status === "online");
  const onlineCount = onlineDevices.length;
  const activeAlertsCount = notifications.filter((n) => !n.read).length;
  const mediaCount = media.length;

  // Find the first telemetry device that is online to show on the main live chart
  const primaryTelemetryDevice = onlineDevices.find((d) => d.type === "ESP32-Telemetry") || onlineDevices[0];
  const chartData = primaryTelemetryDevice ? (history[primaryTelemetryDevice.id] || []) : [];

  // Helper for rendering battery levels
  const getBatteryIcon = (level: number) => {
    if (level === 0) return <Battery className="h-4 w-4 text-zinc-600" />;
    if (level < 20) return <Battery className="h-4 w-4 text-rose-500 animate-pulse" />;
    if (level < 50) return <Battery className="h-4 w-4 text-amber-500" />;
    return <Battery className="h-4 w-4 text-emerald-400" />;
  };

  // Helper for rssi signal strength
  const getSignalStrengthColor = (rssi: number) => {
    if (rssi > -60) return "text-emerald-400";
    if (rssi > -75) return "text-teal-400";
    if (rssi > -85) return "text-amber-500";
    return "text-rose-500";
  };

  return (
    <div className="space-y-8">
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">IoT Command Center</h1>
          <p className="text-zinc-400 text-sm">Real-time status overview of registered edge nodes.</p>
        </div>
        <Link 
          href="/devices/create"
          className="flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-teal-400 transition-colors shadow-lg shadow-teal-500/10"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>Onboard Device</span>
        </Link>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1 */}
        <div className="glass-panel rounded-xl p-5 border border-zinc-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Fleet Size</span>
            <div className="text-2xl font-black text-white">{totalDevices}</div>
            <span className="text-[10px] text-zinc-500 block">Total registered clients</span>
          </div>
          <div className="h-10 w-10 rounded-lg bg-zinc-900 flex items-center justify-center text-zinc-400">
            <Cpu className="h-5 w-5" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-panel rounded-xl p-5 border border-zinc-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Active Links</span>
            <div className="text-2xl font-black text-emerald-400 flex items-baseline gap-1">
              {onlineCount}
              <span className="text-xs text-zinc-500 font-normal">/ {totalDevices}</span>
            </div>
            <span className="text-[10px] text-zinc-500 block">Transmitting payloads</span>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-950/20 flex items-center justify-center text-emerald-400">
            <Wifi className="h-5 w-5 animate-pulse" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-panel rounded-xl p-5 border border-zinc-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Active Alerts</span>
            <div className={`text-2xl font-black ${activeAlertsCount > 0 ? "text-rose-400" : "text-white"}`}>
              {activeAlertsCount}
            </div>
            <span className="text-[10px] text-zinc-500 block">Requires attention</span>
          </div>
          <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${activeAlertsCount > 0 ? "bg-rose-950/30 text-rose-400" : "bg-zinc-900 text-zinc-400"}`}>
            <AlertTriangle className="h-5 w-5" />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-panel rounded-xl p-5 border border-zinc-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Media Assets</span>
            <div className="text-2xl font-black text-white">{mediaCount}</div>
            <span className="text-[10px] text-zinc-500 block">Snapshots & recordings</span>
          </div>
          <div className="h-10 w-10 rounded-lg bg-zinc-900 flex items-center justify-center text-zinc-400">
            <FolderOpen className="h-5 w-5" />
          </div>
        </div>

      </div>

      {/* Main Graph & Tracker Maps Row */}
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Real-time Telemetry Live Chart */}
        <div className="lg:col-span-8 glass-panel rounded-xl p-6 border border-zinc-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4.5 w-4.5 text-teal-400" />
                  <h3 className="text-base font-bold text-white">Live Telemetry Analysis</h3>
                </div>
                <p className="text-xs text-zinc-500">
                  {primaryTelemetryDevice 
                    ? `Displaying online feed for ${primaryTelemetryDevice.name} (${primaryTelemetryDevice.location})`
                    : "No active telemetry devices available"}
                </p>
              </div>

              {primaryTelemetryDevice && (
                <div className="flex items-center gap-1.5 text-xs text-teal-400 bg-teal-950/30 border border-teal-500/20 px-2 py-0.5 rounded-full">
                  <RefreshCw className="h-3 w-3 animate-spin" />
                  <span>Real-Time Stream</span>
                </div>
              )}
            </div>

            <div className="h-72 w-full text-xs">
              {chartData.length === 0 ? (
                <div className="h-full flex items-center justify-center text-zinc-600 italic">
                  Waiting for telemetry logs...
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorHum" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f1f23" />
                    <XAxis dataKey="timestamp" stroke="#52525b" />
                    <YAxis stroke="#52525b" domain={["auto", "auto"]} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#09090b", 
                        borderColor: "#27272a", 
                        borderRadius: "8px",
                        color: "#fafafa" 
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="temp" 
                      name="Temp (°C)" 
                      stroke="#14b8a6" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorTemp)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="humidity" 
                      name="Humidity (%)" 
                      stroke="#6366f1" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorHum)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        {/* GPS Tracker Map Simulation */}
        <div className="lg:col-span-4 glass-panel rounded-xl p-6 border border-zinc-800 flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Compass className="h-4.5 w-4.5 text-teal-400" />
                <h3 className="text-base font-bold text-white">Live Tracking Map</h3>
              </div>
              <p className="text-xs text-zinc-500">Fleet coordinates positioning simulation.</p>
            </div>

            {/* Simulated map layout grid */}
            <div className="flex-1 bg-zinc-950 border border-zinc-900 rounded-lg overflow-hidden relative min-h-[200px] flex items-center justify-center">
              
              {/* Radar Sweeps */}
              <div className="absolute w-48 h-48 rounded-full border border-teal-500/10 flex items-center justify-center">
                <div className="absolute w-32 h-32 rounded-full border border-teal-500/5 flex items-center justify-center">
                  <div className="absolute w-16 h-16 rounded-full border border-teal-500/5" />
                </div>
              </div>
              
              {/* Radar line sweep */}
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/0 via-teal-500/5 to-teal-500/0 rotate-45 transform origin-center animate-spin" style={{ animationDuration: "6s" }} />

              {/* Grid background */}
              <div 
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(#14b8a6 1px, transparent 0)",
                  backgroundSize: "16px 16px"
                }}
              />

              {/* Markers */}
              {devices.map((dev, idx) => {
                if (dev.status === "offline") return null;
                // Generate a stable relative position on the radar screen
                const top = 30 + (idx * 20) % 50;
                const left = 25 + (idx * 15) % 60;
                
                return (
                  <div 
                    key={dev.id} 
                    className="absolute group cursor-pointer"
                    style={{ top: `${top}%`, left: `${left}%` }}
                  >
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500 border border-zinc-950" />
                    </span>
                    
                    {/* Tooltip */}
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-5 w-40 glass-panel border border-zinc-800 rounded p-1.5 shadow-md text-[10px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-50">
                      <p className="font-bold text-white truncate">{dev.name}</p>
                      <p className="text-zinc-500 text-[9px]">{dev.location}</p>
                      {dev.lat && (
                        <p className="text-teal-400 mt-0.5">
                          {dev.lat.toFixed(4)}, {dev.lng?.toFixed(4)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}

              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[10px] text-zinc-500">
                <MapPin className="h-3 w-3 text-teal-400" />
                <span>GPS coordinates active</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Connected Devices Table & Alert Stream Grid */}
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Devices Summary */}
        <div className="lg:col-span-8 glass-panel rounded-xl p-6 border border-zinc-800">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-base font-bold text-white">Active Device Fleet</h3>
            <Link 
              href="/devices" 
              className="text-xs text-teal-400 hover:text-teal-300 font-semibold flex items-center gap-1"
            >
              Manage Fleet <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-400">
              <thead className="text-xs font-semibold text-zinc-500 uppercase tracking-wider border-b border-zinc-900 pb-2">
                <tr>
                  <th className="py-2.5">Device Name</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>RSSI</th>
                  <th>Battery</th>
                  <th className="text-right">Metrics</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/50">
                {devices.slice(0, 4).map((dev) => (
                  <tr key={dev.id} className="hover:bg-zinc-900/10 transition-colors">
                    <td className="py-3 font-semibold text-white">
                      <Link href={`/devices/${dev.id}`} className="hover:text-teal-400 transition-colors">
                        {dev.name}
                      </Link>
                      <span className="block text-[10px] font-mono text-zinc-600">{dev.apiKey}</span>
                    </td>
                    <td>{dev.location}</td>
                    <td>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                        dev.status === "online" 
                          ? "bg-teal-950 text-teal-400 border border-teal-500/10" 
                          : "bg-zinc-900 text-zinc-500 border border-zinc-800"
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${dev.status === "online" ? "bg-teal-400 animate-pulse" : "bg-zinc-600"}`} />
                        {dev.status}
                      </span>
                    </td>
                    <td className={`font-mono text-xs ${getSignalStrengthColor(dev.rssi)}`}>
                      {dev.status === "online" ? `${dev.rssi} dBm` : "N/A"}
                    </td>
                    <td>
                      {dev.status === "online" ? (
                        <div className="flex items-center gap-1.5">
                          {getBatteryIcon(dev.battery)}
                          <span className="text-xs">{dev.battery}%</span>
                        </div>
                      ) : (
                        <span className="text-zinc-600">N/A</span>
                      )}
                    </td>
                    <td className="text-right font-mono text-xs text-zinc-300">
                      {dev.status === "online" ? (
                        <span>
                          {dev.temp.toFixed(1)}°C / {dev.humidity.toFixed(0)}%
                        </span>
                      ) : (
                        <span className="text-zinc-600">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Alerts Feed */}
        <div className="lg:col-span-4 glass-panel rounded-xl p-6 border border-zinc-800 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">Recent Security Alerts</h3>
            
            <div className="space-y-3">
              {notifications.slice(0, 4).map((notif) => (
                <div 
                  key={notif.id}
                  className={`p-3 rounded-lg border text-xs relative ${
                    notif.read 
                      ? "bg-zinc-900/10 border-zinc-900 text-zinc-500" 
                      : "bg-rose-500/5 border-rose-500/20 text-zinc-300"
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-semibold text-white">{notif.title}</span>
                    <span className="text-[9px] text-zinc-500 font-mono">
                      {new Date(notif.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                  <p className="leading-relaxed">{notif.message}</p>
                </div>
              ))}
              
              {notifications.length === 0 && (
                <div className="p-8 text-center text-xs text-zinc-600 italic">
                  No notifications recorded.
                </div>
              )}
            </div>
          </div>

          <Link 
            href="/notifications" 
            className="text-xs text-teal-400 hover:text-teal-300 font-semibold block text-center pt-4 border-t border-zinc-900"
          >
            Configure Rules & Routing
          </Link>
        </div>

      </div>

    </div>
  );
}
