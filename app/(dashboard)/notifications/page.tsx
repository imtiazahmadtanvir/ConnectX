"use client";

import React, { useState } from "react";
import { useMockData, NotificationItem } from "@/providers/mock-data-provider";
import { 
  Bell, 
  Mail, 
  MessageSquare, 
  Send, 
  Smartphone, 
  AlertTriangle, 
  Check, 
  Trash2, 
  Info,
  Sliders,
  Clock
} from "lucide-react";

export default function NotificationsPage() {
  const { 
    notifications, 
    channels, 
    updateChannels, 
    clearNotifications, 
    markNotificationRead 
  } = useMockData();

  const [activeTab, setActiveTab] = useState<"history" | "rules">("history");
  const [smtpServer, setSmtpServer] = useState("smtp.connectx.io");
  const [telegramChatId, setTelegramChatId] = useState("@connectx_alerts_channel");
  const [smsPhone, setSmsPhone] = useState("+1 (555) 234-5678");

  const handleToggleChannel = (channel: keyof typeof channels) => {
    updateChannels({
      ...channels,
      [channel]: !channels[channel]
    });
  };

  const handleSaveRules = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Alert channel configurations applied successfully.");
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Notification Center</h1>
          <p className="text-zinc-400 text-sm">Configure global alerts routing and inspect notification logs.</p>
        </div>
        
        {activeTab === "history" && notifications.length > 0 && (
          <button 
            onClick={clearNotifications}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-950/20 transition-colors"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear Alert Log</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-900 gap-6 text-sm font-medium">
        <button
          onClick={() => setActiveTab("history")}
          className={`flex items-center gap-2 pb-3 relative focus:outline-none ${
            activeTab === "history" ? "text-teal-400 font-bold" : "text-zinc-400 hover:text-white"
          }`}
        >
          <Clock className="h-4.5 w-4.5" />
          <span>Alert Logs</span>
          {unreadCount > 0 && (
            <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-1">
              {unreadCount}
            </span>
          )}
          {activeTab === "history" && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-teal-400" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("rules")}
          className={`flex items-center gap-2 pb-3 relative focus:outline-none ${
            activeTab === "rules" ? "text-teal-400 font-bold" : "text-zinc-400 hover:text-white"
          }`}
        >
          <Sliders className="h-4.5 w-4.5" />
          <span>Routing & SMTP Channels</span>
          {activeTab === "rules" && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-teal-400" />
          )}
        </button>
      </div>

      {/* TABS VIEWPORT */}
      {activeTab === "history" && (
        <div className="space-y-4 animate-fadeIn">
          {notifications.map((notif) => (
            <div 
              key={notif.id}
              onClick={() => markNotificationRead(notif.id)}
              className={`glass-panel border-zinc-800 rounded-xl p-5 cursor-pointer hover:border-zinc-700 transition-all flex gap-4 ${
                notif.read ? "opacity-60" : "bg-teal-500/5 border-l-4 border-teal-500"
              }`}
            >
              {/* Icon classification */}
              <div className={`h-10 w-10 shrink-0 rounded-lg flex items-center justify-center ${
                notif.type === "alert" ? "bg-rose-950/40 text-rose-400" : "bg-zinc-900 text-zinc-400"
              }`}>
                {notif.type === "alert" ? <AlertTriangle className="h-5 w-5" /> : <Info className="h-5 w-5" />}
              </div>

              {/* Text */}
              <div className="flex-1 space-y-1">
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-bold text-white">{notif.title}</h4>
                  <span className="text-[10px] text-zinc-500 font-mono">
                    {new Date(notif.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">{notif.message}</p>
                {notif.deviceName && (
                  <span className="inline-block text-[9px] font-semibold text-zinc-500 bg-zinc-900 border border-zinc-850 rounded px-1.5 mt-1">
                    Device: {notif.deviceName}
                  </span>
                )}
              </div>

              {/* Status Indicator */}
              <div className="flex items-center shrink-0">
                {!notif.read && (
                  <span className="h-2 w-2 rounded-full bg-teal-400" title="Unread alert" />
                )}
              </div>
            </div>
          ))}

          {notifications.length === 0 && (
            <div className="glass-panel border-dashed border-zinc-800 rounded-xl p-16 text-center space-y-2">
              <Bell className="h-8 w-8 text-zinc-650 mx-auto" />
              <h4 className="font-bold text-white text-sm">Alert Log Empty</h4>
              <p className="text-zinc-500 text-xs max-w-xs mx-auto leading-relaxed">
                No telemetry alerts or connection status reports have populated. Standard updates will log automatically.
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === "rules" && (
        <div className="grid md:grid-cols-12 gap-8 items-stretch animate-fadeIn">
          
          {/* Channel Switches */}
          <div className="md:col-span-6 glass-panel border-zinc-800 rounded-xl p-6 space-y-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Active Alerting Channels</h3>
            
            <div className="space-y-4">
              {/* Channel 1: Email */}
              <div className="flex items-center justify-between p-3 border border-zinc-900 bg-zinc-900/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Email Notifications</h4>
                    <p className="text-[10px] text-zinc-500">Route alerts to SMTP mailboxes</p>
                  </div>
                </div>
                <button
                  onClick={() => handleToggleChannel("email")}
                  className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                    channels.email ? "bg-teal-500" : "bg-zinc-800"
                  }`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-zinc-950 transition-transform ${
                    channels.email ? "translate-x-5" : ""
                  }`} />
                </button>
              </div>

              {/* Channel 2: SMS */}
              <div className="flex items-center justify-between p-3 border border-zinc-900 bg-zinc-900/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                    <Smartphone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">SMS Alerting</h4>
                    <p className="text-[10px] text-zinc-500">Dispatch cell text messages via Twilio</p>
                  </div>
                </div>
                <button
                  onClick={() => handleToggleChannel("sms")}
                  className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                    channels.sms ? "bg-teal-500" : "bg-zinc-800"
                  }`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-zinc-950 transition-transform ${
                    channels.sms ? "translate-x-5" : ""
                  }`} />
                </button>
              </div>

              {/* Channel 3: Telegram */}
              <div className="flex items-center justify-between p-3 border border-zinc-900 bg-zinc-900/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
                    <Send className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Telegram Channel Bot</h4>
                    <p className="text-[10px] text-zinc-500">Post details to Telegram chats</p>
                  </div>
                </div>
                <button
                  onClick={() => handleToggleChannel("telegram")}
                  className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                    channels.telegram ? "bg-teal-500" : "bg-zinc-800"
                  }`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-zinc-950 transition-transform ${
                    channels.telegram ? "translate-x-5" : ""
                  }`} />
                </button>
              </div>

              {/* Channel 4: Push */}
              <div className="flex items-center justify-between p-3 border border-zinc-900 bg-zinc-900/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-pink-500/10 text-pink-400 flex items-center justify-center">
                    <Bell className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">System Push Notifications</h4>
                    <p className="text-[10px] text-zinc-500">Show native browser banner alerts</p>
                  </div>
                </div>
                <button
                  onClick={() => handleToggleChannel("push")}
                  className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                    channels.push ? "bg-teal-500" : "bg-zinc-800"
                  }`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-zinc-950 transition-transform ${
                    channels.push ? "translate-x-5" : ""
                  }`} />
                </button>
              </div>

            </div>
          </div>

          {/* Config fields */}
          <div className="md:col-span-6 glass-panel border-zinc-800 rounded-xl p-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Channel Specifications</h3>
            
            <form onSubmit={handleSaveRules} className="space-y-4">
              
              {/* SMTP */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">SMTP Server Host</label>
                <input
                  type="text"
                  value={smtpServer}
                  onChange={(e) => setSmtpServer(e.target.value)}
                  className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                  disabled={!channels.email}
                />
              </div>

              {/* Telegram ID */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Telegram Channel Username / ChatID</label>
                <input
                  type="text"
                  value={telegramChatId}
                  onChange={(e) => setTelegramChatId(e.target.value)}
                  className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                  disabled={!channels.telegram}
                />
              </div>

              {/* Phone number */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Receiver Mobile Number</label>
                <input
                  type="text"
                  value={smsPhone}
                  onChange={(e) => setSmsPhone(e.target.value)}
                  className="w-full rounded-lg border border-zinc-805 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-teal-500 focus:outline-none"
                  disabled={!channels.sms}
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-teal-500 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-teal-400 transition-colors mt-6 shadow"
              >
                Apply Channel Configurations
              </button>
            </form>
          </div>

        </div>
      )}
    </div>
  );
}
