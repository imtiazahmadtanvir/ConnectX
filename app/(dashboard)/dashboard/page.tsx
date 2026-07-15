"use client";

import React from "react";
import Link from "next/link";
import { useMockData } from "@/providers/mock-data-provider";
import {
  Cpu,
  Wifi,
  FolderOpen,
  Plus,
  ArrowRight,
  Music,
  Server,
  Bell
} from "lucide-react";

export default function DashboardPage() {
  const { devices, media, notifications } = useMockData();

  const totalDevices = devices.length;
  const onlineDevices = devices.filter((d) => d.status === "online");
  const onlineCount = onlineDevices.length;
  const mediaCount = media.length;

  return (
    <div className="space-y-8">
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Audio Command Center</h1>
          <p className="text-zinc-400 text-sm">Real-time status overview of voice recording nodes.</p>
        </div>
        <Link
          href="/devices/create"
          className="flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-teal-400 transition-colors shadow-lg shadow-teal-500/10"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>Onboard Voice Node</span>
        </Link>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric 1: Fleet Size */}
        <div className="glass-panel rounded-xl p-5 border border-zinc-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Fleet Size</span>
            <div className="text-2xl font-black text-white">{totalDevices}</div>
            <span className="text-[10px] text-zinc-500 block">Total registered audio links</span>
          </div>
          <div className="h-10 w-10 rounded-lg bg-zinc-900 flex items-center justify-center text-zinc-400">
            <Cpu className="h-5 w-5" />
          </div>
        </div>

        {/* Metric 2: Active Links */}
        <div className="glass-panel rounded-xl p-5 border border-zinc-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Active Links</span>
            <div className="text-2xl font-black text-emerald-400 flex items-baseline gap-1">
              {onlineCount}
              <span className="text-xs text-zinc-500 font-normal">/ {totalDevices}</span>
            </div>
            <span className="text-[10px] text-zinc-500 block">Streaming voice feeds</span>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-950/20 flex items-center justify-center text-emerald-400">
            <Wifi className="h-5 w-5 animate-pulse" />
          </div>
        </div>

        {/* Metric 3: Media Assets */}
        <div className="glass-panel rounded-xl p-5 border border-zinc-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Voice Recordings</span>
            <div className="text-2xl font-black text-indigo-400">{mediaCount}</div>
            <span className="text-[10px] text-zinc-500 block">Recorded audio clips</span>
          </div>
          <div className="h-10 w-10 rounded-lg bg-indigo-950/20 flex items-center justify-center text-indigo-450">
            <FolderOpen className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Uploaded clips & Device Status */}
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Recent Voice Recordings Playlist */}
        <div className="lg:col-span-8 glass-panel rounded-xl p-6 border border-zinc-800 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Music className="h-4.5 w-4.5 text-teal-400" />
                  <h3 className="text-base font-bold text-white font-mono">Recent Voice Ingestions</h3>
                </div>
                <p className="text-xs text-zinc-500">Play and verify recordings uploaded from your hardware node network.</p>
              </div>
            </div>

            <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1">
              {media.slice(0, 5).map((m) => (
                <div
                  key={m.id}
                  className="border border-zinc-900 bg-zinc-950/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-zinc-850 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-zinc-900/80 text-teal-400 shrink-0">
                      <Music className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white truncate max-w-[200px] sm:max-w-xs">{m.title}</p>
                      <p className="text-[9px] text-zinc-550 font-mono mt-0.5">
                        {new Date(m.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <audio src={m.url} controls className="w-full sm:w-60 h-8 accent-teal-500 rounded-lg scale-95 origin-right" />
                </div>
              ))}

              {media.length === 0 && (
                <div className="py-24 text-center text-xs text-zinc-650 italic flex flex-col items-center justify-center gap-2">
                  <FolderOpen className="h-8 w-8 text-zinc-800" />
                  <span>No voice data received. Connect your ESP32 device to start streaming.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Security Log / Server Notices Feed */}
        <div className="lg:col-span-4 glass-panel rounded-xl p-6 border border-zinc-800 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Server className="h-4.5 w-4.5 text-teal-400" />
              <h3 className="text-base font-bold text-white">System Events</h3>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {notifications.slice(0, 4).map((notif) => (
                <div
                  key={notif.id}
                  className={`p-3 rounded-lg border text-xs relative ${
                    notif.read
                      ? "bg-zinc-900/10 border-zinc-900 text-zinc-500"
                      : "bg-teal-500/5 border-teal-500/10 text-zinc-300"
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-semibold text-white">{notif.title}</span>
                    <span className="text-[9px] text-zinc-550 font-mono">
                      {new Date(notif.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                  <p className="leading-relaxed text-zinc-450">{notif.message}</p>
                </div>
              ))}

              {notifications.length === 0 && (
                <div className="py-12 text-center text-xs text-zinc-650 italic">
                  No system warnings active.
                </div>
              )}
            </div>
          </div>

          <Link
            href="/notifications"
            className="text-xs text-teal-400 hover:text-teal-300 font-semibold block text-center pt-4 border-t border-zinc-900"
          >
            Manage Notifications Rules
          </Link>
        </div>
      </div>

      {/* Fleet Overview Grid */}
      <div className="glass-panel rounded-xl p-6 border border-zinc-800">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-base font-bold text-white">Registered Audio Nodes</h3>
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
                <th className="py-2.5">Device Profile</th>
                <th>Location</th>
                <th>Status</th>
                <th>Uptime Status</th>
                <th className="text-right">Access Token</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/50">
              {devices.map((dev) => (
                <tr key={dev.id} className="hover:bg-zinc-900/10 transition-colors">
                  <td className="py-3 font-semibold text-white">
                    <Link href={`/devices/${dev.id}`} className="hover:text-teal-400 transition-colors">
                      {dev.name}
                    </Link>
                    <span className="block text-[10px] font-mono text-zinc-600">Model: {dev.type}</span>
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
                  <td className="text-xs text-zinc-500">
                    {dev.status === "online" ? "Active stream (10s interval)" : "Disconnected"}
                  </td>
                  <td className="text-right font-mono text-xs text-zinc-550 select-all">
                    {dev.apiKey}
                  </td>
                </tr>
              ))}

              {devices.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-xs text-zinc-650 italic">
                    No devices registered. Click "Onboard Voice Node" to register.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
