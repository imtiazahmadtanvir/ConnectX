"use client";

import React, { useState, useEffect } from "react";
import { User, Mail, Shield, Key, Clock, ShieldAlert, CheckCircle } from "lucide-react";

export default function ProfilePage() {
  const [userName, setUserName] = useState("Platform Administrator");
  const [userEmail, setUserEmail] = useState("admin@connectx.io");
  
  const [inputName, setInputName] = useState("");
  const [inputEmail, setInputEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const sessionStr = localStorage.getItem("cx_session");
    if (sessionStr) {
      const session = JSON.parse(sessionStr);
      const email = session.email || "admin@connectx.io";
      const name = session.name || "Platform Administrator";
      setUserName(name);
      setUserEmail(email);
      setInputName(name);
      setInputEmail(email);
    }
  }, []);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUserName(inputName);
    setUserEmail(inputEmail);
    
    // Save to session
    const sessionStr = localStorage.getItem("cx_session");
    if (sessionStr) {
      const session = JSON.parse(sessionStr);
      localStorage.setItem("cx_session", JSON.stringify({
        ...session,
        name: inputName,
        email: inputEmail
      }));
    }
    
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) return;

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }

    alert("Password updated successfully.");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const activityLogs = [
    { ip: "192.168.1.42", date: "Just now", action: "Profile parameters updated" },
    { ip: "192.168.1.42", date: "2 hours ago", action: "Connected device Living Room ESP32" },
    { ip: "192.168.1.42", date: "5 hours ago", action: "User session authenticated via email token" },
    { ip: "74.125.19.102", date: "2 days ago", action: "Console session logged out" },
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-white tracking-tight">Account Profile</h1>
        <p className="text-zinc-400 text-sm">Manage user session profile, passwords, and security log logs.</p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-stretch">
        {/* Profile Card & Info */}
        <div className="md:col-span-4 glass-panel border-zinc-800 rounded-xl p-6 flex flex-col justify-between items-center text-center">
          <div className="space-y-4 w-full">
            <div className="h-20 w-20 rounded-full bg-teal-500/10 text-teal-400 flex items-center justify-center font-black text-3xl border border-teal-500/25 uppercase mx-auto">
              {userName.charAt(0)}
            </div>
            
            <div>
              <h3 className="text-base font-bold text-white truncate">{userName}</h3>
              <p className="text-xs text-zinc-500 truncate">{userEmail}</p>
            </div>

            <div className="flex justify-center gap-1.5 rounded-full bg-zinc-900 border border-zinc-850 px-3 py-1 text-[10px] font-bold text-teal-400 max-w-max mx-auto">
              <Shield className="h-3.5 w-3.5" />
              <span>Full Access Developer</span>
            </div>
          </div>

          <div className="w-full border-t border-zinc-900 pt-6 mt-6 text-left space-y-3.5 text-xs text-zinc-500">
            <div className="flex justify-between">
              <span>Account Status</span>
              <span className="text-emerald-400 font-semibold">Active Verified</span>
            </div>
            <div className="flex justify-between">
              <span>Creation Date</span>
              <span>July 12, 2026</span>
            </div>
          </div>
        </div>

        {/* Profile parameters input */}
        <div className="md:col-span-8 glass-panel border-zinc-800 rounded-xl p-6 space-y-6">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Account Specifications</h3>

          {isSaved && (
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-400 font-medium flex items-center gap-1.5">
              <CheckCircle className="h-4 w-4 shrink-0" />
              <span>Session details synchronized successfully.</span>
            </div>
          )}

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Display Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <input
                    type="text"
                    value={inputName}
                    onChange={(e) => setInputName(e.target.value)}
                    className="w-full rounded-lg border border-zinc-805 bg-zinc-900/60 pl-9 pr-4 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Registered Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <input
                    type="email"
                    value={inputEmail}
                    onChange={(e) => setInputEmail(e.target.value)}
                    className="w-full rounded-lg border border-zinc-805 bg-zinc-900/60 pl-9 pr-4 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="rounded-lg bg-teal-500 hover:bg-teal-400 px-5 py-2 text-xs font-bold text-zinc-950 transition-colors shadow"
            >
              Update Profile Details
            </button>
          </form>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-stretch">
        {/* Passwords */}
        <div className="md:col-span-6 glass-panel border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-1.5 mb-6">
            <Key className="h-4.5 w-4.5 text-teal-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Update Credential Passwords</h3>
          </div>

          <form onSubmit={handleChangePassword} className="space-y-4">
            {/* Current Pass */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                required
              />
            </div>

            {/* New Pass */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                required
              />
            </div>

            {/* Confirm Pass */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white py-2 text-xs font-bold transition-colors mt-2"
            >
              Update Password
            </button>
          </form>
        </div>

        {/* Security Logs */}
        <div className="md:col-span-6 glass-panel border-zinc-800 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-6">
              <Clock className="h-4.5 w-4.5 text-teal-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Developer Security Log</h3>
            </div>

            <div className="space-y-3">
              {activityLogs.map((log, idx) => (
                <div key={idx} className="flex justify-between items-start text-xs border-b border-zinc-900 pb-2.5">
                  <div>
                    <p className="font-bold text-white">{log.action}</p>
                    <p className="text-[10px] text-zinc-500 font-mono mt-0.5">IP: {log.ip}</p>
                  </div>
                  <span className="text-[10px] text-zinc-500 whitespace-nowrap">{log.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-zinc-500 mt-6 pt-4 border-t border-zinc-900">
            <ShieldAlert className="h-4 w-4 text-teal-500 shrink-0" />
            <span>Multi-factor authentication (MFA) can be enabled inside system settings.</span>
          </div>
        </div>

      </div>

    </div>
  );
}
