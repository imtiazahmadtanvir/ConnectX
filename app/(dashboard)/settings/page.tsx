"use client";

import React, { useState } from "react";
import { Settings, Shield, RefreshCw, Volume2, Database, Globe, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const [platformName, setPlatformName] = useState("ConnectX Cloud Portal");
  const [pollingRate, setPollingRate] = useState(4);
  const [logRetention, setLogRetention] = useState(7);
  
  const [twoFactor, setTwoFactor] = useState(false);
  const [corsOrigin, setCorsOrigin] = useState("*");
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleResetDatabase = () => {
    if (confirm("WARNING: This will clear all local devices, custom thresholds, media assets, logs, and reset variables back to factory defaults. Continue?")) {
      localStorage.clear();
      alert("Platform database reset complete. Re-routing to landing entryway.");
      window.location.href = "/";
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-black text-white tracking-tight">System Settings</h1>
        <p className="text-zinc-400 text-sm">Configure system preferences, telemetry retention, API parameters, and database states.</p>
      </div>

      {isSaved && (
        <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3.5 text-xs text-emerald-400 font-medium flex items-center gap-1.5 animate-fadeIn">
          <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
          <span>System configurations applied successfully. Connected edge streams re-asserted.</span>
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="space-y-6">
        <div className="grid md:grid-cols-12 gap-8 items-stretch">
          
          {/* General System Preferences */}
          <div className="md:col-span-6 glass-panel border-zinc-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Settings className="h-4.5 w-4.5 text-teal-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">General Configurations</h3>
            </div>

            {/* Platform Name */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Custom Portal Branding Name</label>
              <input
                type="text"
                value={platformName}
                onChange={(e) => setPlatformName(e.target.value)}
                className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                required
              />
            </div>

            {/* Polling frequency */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Live Polling Interval (seconds)</label>
              <input
                type="number"
                value={pollingRate}
                onChange={(e) => setPollingRate(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                min={1}
                max={60}
              />
              <span className="text-[9px] text-zinc-500 block">Controls the client rendering sweep rate (Minimum 1s).</span>
            </div>

            {/* Retention */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Database Telemetry Retention (Days)</label>
              <select
                value={logRetention}
                onChange={(e) => setLogRetention(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
              >
                <option value={1}>1 Day Retention</option>
                <option value={7}>7 Days Retention</option>
                <option value={30}>30 Days Retention</option>
                <option value={365}>365 Days Retention</option>
              </select>
            </div>
          </div>

          {/* Security Protocols */}
          <div className="md:col-span-6 glass-panel border-zinc-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4.5 w-4.5 text-teal-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Security & API Access</h3>
            </div>

            {/* CORS */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Allowed HTTP CORS Origin</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  value={corsOrigin}
                  onChange={(e) => setCorsOrigin(e.target.value)}
                  className="w-full rounded-lg border border-zinc-805 bg-zinc-900 pl-9 pr-4 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                  required
                />
              </div>
              <span className="text-[9px] text-zinc-500 block">Controls origin domains allowed to trigger post requests.</span>
            </div>

            {/* 2FA Toggle */}
            <div className="flex items-center justify-between p-3 border border-zinc-900 bg-zinc-900/10 rounded-lg mt-6">
              <div>
                <h4 className="text-xs font-bold text-white">Require 2FA</h4>
                <p className="text-[9px] text-zinc-500">Enforces two-factor code checks on logs</p>
              </div>
              <button
                type="button"
                onClick={() => setTwoFactor(!twoFactor)}
                className={`w-10 h-5.5 rounded-full transition-colors relative focus:outline-none ${
                  twoFactor ? "bg-teal-500" : "bg-zinc-800"
                }`}
              >
                <span className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-zinc-950 transition-transform ${
                  twoFactor ? "translate-x-4.5" : ""
                }`} />
              </button>
            </div>
          </div>

        </div>

        {/* Global Action Footer */}
        <div className="flex justify-between items-center pt-4">
          <button
            type="submit"
            className="rounded-lg bg-teal-500 hover:bg-teal-400 px-5 py-2.5 text-xs font-bold text-zinc-950 transition-colors shadow"
          >
            Apply Configurations
          </button>
        </div>
      </form>

      {/* Database Maintenance and Reset */}
      <div className="glass-panel border-rose-500/20 bg-rose-950/5 rounded-xl p-6 space-y-4 mt-8">
        <div className="flex items-center gap-2">
          <Database className="h-5 w-5 text-rose-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Database Cleans & Diagnostics</h3>
        </div>
        
        <p className="text-xs text-zinc-400 leading-relaxed">
          Need to wipe mock data records clean? Resetting database sweeps localStorage parameters back to pristine default values. This action clears user edits, added devices, simulated console terminal traces, and captured gallery snapshot items.
        </p>

        <button
          onClick={handleResetDatabase}
          className="rounded-lg bg-rose-500/10 hover:bg-rose-500 border border-rose-500/20 hover:border-rose-500 text-rose-400 hover:text-white px-5 py-2 text-xs font-bold transition-all flex items-center gap-1.5"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Reset Platform Database</span>
        </button>
      </div>

    </div>
  );
}
