"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useMockData, Device } from "@/providers/mock-data-provider";
import { 
  Plus, 
  Cpu, 
  Search, 
  Trash2, 
  Power, 
  MapPin, 
  Battery, 
  Wifi, 
  ExternalLink 
} from "lucide-react";

export default function DevicesPage() {
  const { devices, toggleDeviceStatus, deleteDevice } = useMockData();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "online" | "offline">("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const handleToggleStatus = (id: string, name: string) => {
    toggleDeviceStatus(id);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}? All telemetry history will be lost.`)) {
      deleteDevice(id);
    }
  };

  // Filter devices
  const filteredDevices = devices.filter((dev) => {
    const matchesSearch = 
      dev.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dev.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dev.apiKey.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = 
      statusFilter === "all" ? true : dev.status === statusFilter;

    const matchesType = 
      typeFilter === "all" ? true : dev.type === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const getBatteryColor = (level: number) => {
    if (level === 0) return "text-zinc-600";
    if (level < 20) return "text-rose-500";
    if (level < 50) return "text-amber-500";
    return "text-emerald-400";
  };

  const getRssiColor = (rssi: number) => {
    if (rssi > -60) return "text-emerald-400";
    if (rssi > -75) return "text-teal-400";
    if (rssi > -85) return "text-amber-500";
    return "text-rose-500";
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Devices Fleet</h1>
          <p className="text-zinc-400 text-sm">Provision, configure, and monitor smart edge nodes.</p>
        </div>
        <Link 
          href="/devices/create"
          className="flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-teal-400 transition-colors shadow-lg shadow-teal-500/10"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>Register New Device</span>
        </Link>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="glass-panel border-zinc-850 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, location, API key..."
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 pl-9 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 items-center w-full md:w-auto justify-end">
          
          {/* Status filter */}
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="rounded-lg border border-zinc-850 bg-zinc-900 px-3 py-1.5 text-white focus:outline-none focus:border-teal-500"
            >
              <option value="all">All Statuses</option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
            </select>
          </div>

          {/* Type filter */}
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <span>Type:</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-lg border border-zinc-850 bg-zinc-900 px-3 py-1.5 text-white focus:outline-none focus:border-teal-500"
            >
              <option value="all">All Models</option>
              <option value="ESP32-Telemetry">ESP32 Telemetry</option>
              <option value="ESP32-Camera">ESP32 Camera</option>
              <option value="ESP32-Tracker">ESP32 GPS Tracker</option>
              <option value="ESP32-Audio">ESP32 Audio Recorder</option>
              <option value="ESP32-Gateway">ESP32 Gateway</option>
            </select>
          </div>

        </div>

      </div>

      {/* Grid of Devices */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDevices.map((dev) => (
          <div 
            key={dev.id} 
            className="glass-panel border-zinc-800 rounded-xl p-5 flex flex-col justify-between hover:border-zinc-700 transition-all relative group overflow-hidden"
          >
            {/* Status light */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-zinc-800 group-hover:bg-zinc-700 transition-colors" />
            {dev.status === "online" && (
              <div className="absolute top-0 left-0 w-2/3 h-[2px] bg-gradient-to-r from-teal-500 to-indigo-500 animate-pulse" />
            )}

            <div>
              {/* Card Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 block">
                    {dev.type.replace("ESP32-", "ESP32 ")}
                  </span>
                  <Link 
                    href={`/devices/${dev.id}`}
                    className="text-lg font-bold text-white hover:text-teal-400 flex items-center gap-1.5 transition-colors"
                  >
                    {dev.name}
                    <ExternalLink className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </div>
                
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  dev.status === "online" 
                    ? "bg-teal-950 text-teal-400 border border-teal-500/20" 
                    : "bg-zinc-900 text-zinc-500 border border-zinc-850"
                }`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${dev.status === "online" ? "bg-teal-400 animate-pulse" : "bg-zinc-600"}`} />
                  {dev.status}
                </span>
              </div>

              {/* Specs */}
              <div className="space-y-3.5 border-y border-zinc-900 py-3.5 my-4">
                
                {/* Location */}
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <MapPin className="h-4 w-4 text-zinc-500" />
                  <span>{dev.location}</span>
                </div>

                {/* API Key info */}
                <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                  <span className="bg-zinc-900 border border-zinc-850 rounded px-1.5 py-0.5 select-all">
                    {dev.apiKey}
                  </span>
                </div>

                {/* Live Values preview if online */}
                {dev.status === "online" ? (
                  <div className="grid grid-cols-2 gap-4 bg-zinc-900/30 border border-zinc-900 rounded-lg p-2.5 text-xs">
                    <div>
                      <span className="text-zinc-500 text-[10px] uppercase font-semibold">Temperature</span>
                      <p className="font-bold text-teal-400 text-sm mt-0.5">{dev.temp.toFixed(1)}°C</p>
                    </div>
                    <div>
                      <span className="text-zinc-500 text-[10px] uppercase font-semibold">Humidity</span>
                      <p className="font-bold text-indigo-400 text-sm mt-0.5">{dev.humidity.toFixed(0)}%</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center p-3 text-xs text-zinc-600 italic bg-zinc-900/10 border border-zinc-900 rounded-lg">
                    Offline since {new Date(dev.lastSeen).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>

            {/* Actions Footer */}
            <div className="flex justify-between items-center text-xs mt-2">
              <div className="flex items-center gap-4 text-zinc-500">
                {dev.status === "online" && (
                  <>
                    <div className="flex items-center gap-1.5">
                      <Battery className={`h-4 w-4 ${getBatteryColor(dev.battery)}`} />
                      <span className="font-semibold text-zinc-400">{dev.battery}%</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Wifi className={`h-4 w-4 ${getRssiColor(dev.rssi)}`} />
                      <span className="font-mono text-zinc-400">{dev.rssi}dBm</span>
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => handleToggleStatus(dev.id, dev.name)}
                  title={dev.status === "online" ? "Disconnect client simulation" : "Connect client simulation"}
                  className={`p-2 rounded-lg border transition-colors ${
                    dev.status === "online" 
                      ? "border-rose-500/20 text-rose-400 hover:bg-rose-950/20 hover:border-rose-500" 
                      : "border-teal-500/20 text-teal-400 hover:bg-teal-950/20 hover:border-teal-500"
                  }`}
                >
                  <Power className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(dev.id, dev.name)}
                  title="Remove device"
                  className="p-2 rounded-lg border border-zinc-800 text-zinc-400 hover:border-rose-500/50 hover:text-rose-400 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>
        ))}

        {filteredDevices.length === 0 && (
          <div className="col-span-full glass-panel border-dashed border-zinc-800 rounded-xl p-12 text-center flex flex-col items-center justify-center space-y-3">
            <Cpu className="h-10 w-10 text-zinc-650" />
            <h4 className="font-bold text-white text-lg">No Devices Found</h4>
            <p className="text-zinc-500 text-sm max-w-xs">
              No registered client models matched your search or status query. Try adjusting your parameters.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
