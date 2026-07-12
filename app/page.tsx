"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Activity, 
  Cpu, 
  Database, 
  Globe, 
  Lock, 
  Bell, 
  Shield, 
  ArrowRight, 
  CheckCircle, 
  Smartphone,
  ChevronRight,
  Server
} from "lucide-react";

export default function Home() {
  const [deviceConnected, setDeviceConnected] = useState(false);
  const [simulatedTemp, setSimulatedTemp] = useState(24.5);
  const [simulatedLogs, setSimulatedLogs] = useState<string[]>([]);

  // Simulation on the landing page
  useEffect(() => {
    if (!deviceConnected) return;

    const logList = [
      "Booting firmware v1.2.4...",
      "Connecting to Wi-Fi SSID: ConnectX_IoT...",
      "IP Address assigned: 192.168.1.150",
      "WebSocket handshake initiated...",
      "Auth token accepted. Secure channel active.",
      "Streaming sensor payloads [temp, hum, rssi]..."
    ];

    let currentLogIndex = 0;
    const logInterval = setInterval(() => {
      if (currentLogIndex < logList.length) {
        setSimulatedLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${logList[currentLogIndex]}`]);
        currentLogIndex++;
      } else {
        // Fluctuate temperature
        setSimulatedTemp((t) => parseFloat((t + (Math.random() - 0.5) * 0.6).toFixed(1)));
        setSimulatedLogs((prev) => [
          ...prev, 
          `[${new Date().toLocaleTimeString()}] Telemetry Sent: Temp=${(simulatedTemp + (Math.random() - 0.5) * 0.4).toFixed(1)}°C, Hum=48%`
        ].slice(-6));
      }
    }, 1200);

    return () => clearInterval(logInterval);
  }, [deviceConnected]);

  const handleConnectToggle = () => {
    if (deviceConnected) {
      setDeviceConnected(false);
      setSimulatedLogs([]);
    } else {
      setSimulatedLogs([`[${new Date().toLocaleTimeString()}] Initializing ESP32 Controller...`]);
      setDeviceConnected(true);
    }
  };

  return (
    <div className="min-h-screen bg-mesh-gradient flex flex-col font-sans text-zinc-100 antialiased selection:bg-teal-500 selection:text-zinc-950">
      
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-500 text-zinc-950 font-bold">
              <Activity className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Connect<span className="text-teal-400">X</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#demo" className="hover:text-white transition-colors">Interactive Demo</a>
            <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>

          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/dashboard" 
              className="flex items-center gap-1 rounded-md bg-teal-500 px-3.5 py-1.5 text-sm font-semibold text-zinc-950 shadow-sm hover:bg-teal-400 transition-colors"
            >
              Console <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
        <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-950/30 px-3 py-1 text-xs text-teal-400 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-ping" />
            <span>ConnectX Platform v0.1.0 Live</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
            Connect Everything. <br />
            <span className="gradient-text">Monitor & Manage Anywhere.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            ConnectX is a modern, scalable, real-time IoT application hub designed to securely link smart devices, stream sensor telemetry, log operations, and route alerts globally.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link 
              href="/register" 
              className="flex items-center gap-2 rounded-lg bg-teal-500 px-6 py-3 text-base font-semibold text-zinc-950 shadow-md hover:bg-teal-400 transition-colors"
            >
              Get Started for Free <ArrowRight className="h-5 w-5" />
            </Link>
            <a 
              href="#demo" 
              className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-6 py-3 text-base font-semibold text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
            >
              See Live Demo
            </a>
          </div>

          {/* Quick Info Grid */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-left border-y border-zinc-900 py-10">
            <div>
              <div className="text-3xl font-black text-white">Real-Time</div>
              <div className="text-sm text-zinc-500 mt-1">Socket.IO streams</div>
            </div>
            <div>
              <div className="text-3xl font-black text-white">Secure</div>
              <div className="text-sm text-zinc-500 mt-1">Auth.js & API keys</div>
            </div>
            <div>
              <div className="text-3xl font-black text-white">Visual</div>
              <div className="text-sm text-zinc-500 mt-1">Rich Recharts analytics</div>
            </div>
            <div>
              <div className="text-3xl font-black text-white">Responsive</div>
              <div className="text-sm text-zinc-500 mt-1">Tailwind CSS dashboard</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-20 bg-zinc-950/60 border-t border-zinc-900">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              SaaS Grade IoT Architecture
            </h2>
            <p className="mt-3 text-zinc-400">
              Unlike local projects that operate strictly in local consoles, ConnectX offers a comprehensive pipeline.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass-panel rounded-xl p-6 glass-panel-hover transition-all">
              <div className="h-10 w-10 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center mb-4">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">User & Device Security</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Secure access flow featuring email verification, passwords resets, and scoped authentication via Auth.js. Device specific tokens prevent cross-channel tampering.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-panel rounded-xl p-6 glass-panel-hover transition-all">
              <div className="h-10 w-10 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Multi-Device Provisioning</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Onboard one or a hundred ESP32, Raspberry Pi, or general clients under a single portal. Track battery levels, network strength, and offline events natively.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-panel rounded-xl p-6 glass-panel-hover transition-all">
              <div className="h-10 w-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-4">
                <Activity className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Live Stream Telemetry</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Receive data points including temperature, humidity, light levels, air indices, and GPS tracking positions, visualizing live updates on custom gauges.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="glass-panel rounded-xl p-6 glass-panel-hover transition-all">
              <div className="h-10 w-10 rounded-lg bg-pink-500/10 text-pink-400 flex items-center justify-center mb-4">
                <Database className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Rich Media Storage</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Store and playback video snippets, images (ESP32-Cam), or audio recordings captured from devices. View active camera logs inside a sleek UI grid.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="glass-panel rounded-xl p-6 glass-panel-hover transition-all">
              <div className="h-10 w-10 rounded-lg bg-yellow-500/10 text-yellow-400 flex items-center justify-center mb-4">
                <Bell className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Smart Alert Routing</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Define rules (e.g. Temp &gt; 35°C) to automatically route critical notices over email, SMS, or Telegram instantly to the engineering team.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="glass-panel rounded-xl p-6 glass-panel-hover transition-all">
              <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Historical Analytics</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Aggregate database telemetry points, allowing engineers to generate reports, look back at trends, evaluate device health indexes, and isolate faulty hardware.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="py-20 border-t border-zinc-900">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white">Interactive Edge Emulator</h2>
            <p className="mt-3 text-zinc-400">
              Toggle the simulated device below to trigger a live registration and transmission log cycle. Watch telemetry populate on the fly.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-stretch">
            {/* Left: Device Simulator */}
            <div className="md:col-span-5 glass-panel rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-5 w-5 text-teal-400" />
                    <span className="font-semibold text-white">ESP32-WROOM-32E</span>
                  </div>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                    deviceConnected ? "bg-teal-950 text-teal-400 border border-teal-500/20" : "bg-zinc-800 text-zinc-400"
                  }`}>
                    {deviceConnected ? "Active Stream" : "Disconnected"}
                  </span>
                </div>

                <div className="aspect-video bg-zinc-950 rounded-lg border border-zinc-800 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden mb-6">
                  {deviceConnected ? (
                    <>
                      <div className="absolute inset-0 bg-teal-500/5 animate-pulse" />
                      <Cpu className="h-12 w-12 text-teal-400 mb-2 pulse-active rounded-full p-2 bg-teal-950/50" />
                      <div className="text-2xl font-black text-white">{simulatedTemp.toFixed(1)}°C</div>
                      <div className="text-xs text-zinc-500 mt-1">Transmitting DHT22 readings</div>
                    </>
                  ) : (
                    <>
                      <Cpu className="h-10 w-10 text-zinc-700 mb-2" />
                      <div className="text-sm font-medium text-zinc-400">Simulator Offline</div>
                      <p className="text-xs text-zinc-600 mt-1 px-4">
                        Power on the device to establish secure platform connection.
                      </p>
                    </>
                  )}
                </div>
              </div>

              <button
                onClick={handleConnectToggle}
                className={`w-full rounded-lg py-2.5 text-sm font-semibold shadow transition-colors flex items-center justify-center gap-2 ${
                  deviceConnected 
                    ? "bg-rose-500 hover:bg-rose-600 text-white" 
                    : "bg-teal-500 hover:bg-teal-400 text-zinc-950"
                }`}
              >
                {deviceConnected ? "Power Off Simulator" : "Power On & Connect"}
              </button>
            </div>

            {/* Right: Cloud Console Console */}
            <div className="md:col-span-7 glass-panel rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-900 bg-zinc-900/30">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-mono text-zinc-500">connectx-terminal_log</span>
                </div>
                <Server className="h-4 w-4 text-zinc-600" />
              </div>

              <div className="p-4 flex-1 font-mono text-xs text-zinc-400 space-y-2 overflow-y-auto min-h-[250px] max-h-[300px]">
                {simulatedLogs.length === 0 ? (
                  <div className="text-zinc-600 italic flex items-center justify-center h-full">
                    Waiting for device payload sequence...
                  </div>
                ) : (
                  simulatedLogs.map((log, idx) => (
                    <div key={idx} className={log.includes("Critical") ? "text-rose-400" : log.includes("Telemetry") ? "text-teal-400" : "text-zinc-300"}>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="py-20 bg-zinc-950/60 border-y border-zinc-900">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white">Full-Stack Connectivity</h2>
            <p className="mt-3 text-zinc-400">
              How edge nodes talk to client dashboards in real-time.
            </p>
          </div>

          <div className="relative border border-zinc-800 rounded-2xl bg-zinc-950 p-6 md:p-10 text-left overflow-hidden">
            <div className="absolute inset-0 bg-teal-500/5 blur-3xl rounded-full -top-1/2 -left-1/4 pointer-events-none" />
            <div className="grid md:grid-cols-3 gap-8 relative z-10 text-center md:text-left">
              {/* Step 1 */}
              <div>
                <span className="text-teal-400 font-mono text-sm font-bold">01 / EDGE</span>
                <h4 className="text-lg font-bold text-white mt-1.5 mb-2">ESP32 Client</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  Edges gather DHT, GPS, or camera signals, packages values into JSON, and sends over Secure WebSockets.
                </p>
              </div>

              {/* Step 2 */}
              <div className="border-t border-zinc-900 md:border-t-0 md:border-l md:pl-8 pt-6 md:pt-0">
                <span className="text-purple-400 font-mono text-sm font-bold">02 / ROUTER</span>
                <h4 className="text-lg font-bold text-white mt-1.5 mb-2">ConnectX Engine</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  Next.js App router handles REST commands, Socket.IO routes logs, and schedules db entry saves.
                </p>
              </div>

              {/* Step 3 */}
              <div className="border-t border-zinc-900 md:border-t-0 md:border-l md:pl-8 pt-6 md:pt-0">
                <span className="text-pink-400 font-mono text-sm font-bold">03 / STORAGE</span>
                <h4 className="text-lg font-bold text-white mt-1.5 mb-2">Analytics DB</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  PostgreSQL logs logs, while client portals refresh instantly via subscription states.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Call to action */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white font-mono">100% Free & Open Source</h2>
            <p className="mt-3 text-zinc-400">
              No hidden fees, subscriptions, or feature gates. Get unrestricted access today.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch max-w-3xl mx-auto">
            {/* Self-Hosted */}
            <div className="glass-panel border-zinc-800 rounded-xl p-8 flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-semibold text-zinc-300">Self-Hosted Community</h4>
                <div className="mt-4 flex items-baseline text-white">
                  <span className="text-4xl font-extrabold tracking-tight">$0</span>
                  <span className="ml-1 text-sm font-semibold text-zinc-500">/ forever</span>
                </div>
                <p className="mt-3 text-xs text-zinc-450">Deploy on your own server or Docker container locally.</p>

                <ul className="mt-6 space-y-4 text-xs text-zinc-450 border-t border-zinc-900 pt-6">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>Unlimited concurrent devices & clients</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>100% control & ownership of database (Postgres)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>Docker container support (spin up in 1 command)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>Access open-source ESP32 firmware libraries</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>Custom SMTP email and Telegram channel logs</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>Fully customizable UI dashboard layouts</span>
                  </li>
                </ul>
              </div>
              <a
                href="https://github.com/imtiazahmadtanvir/ConnectX"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block w-full text-center rounded-lg border border-zinc-700 bg-zinc-900/50 py-2 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
              >
                Get GitHub Code
              </a>
            </div>

            {/* Cloud Console */}
            <div className="glass-panel border-teal-500/30 bg-zinc-950 rounded-xl p-8 flex flex-col justify-between relative">
              <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-teal-500 text-zinc-950 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                All Features Unlocked
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white font-mono">ConnectX Cloud Console</h4>
                <div className="mt-4 flex items-baseline text-white">
                  <span className="text-4xl font-extrabold tracking-tight">$0</span>
                  <span className="ml-1 text-sm font-semibold text-zinc-500">/ user</span>
                </div>
                <p className="mt-3 text-xs text-zinc-450">Use our fully-managed, high-availability hosted sandbox.</p>

                <ul className="mt-6 space-y-4 text-xs text-zinc-200 border-t border-zinc-900 pt-6">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>Unlimited connections with instant key generation</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>Multi-channel alerting: Email, Telegram, SMS & Push</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>Real-time ESP32-Cam streaming and snapshots grid</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>30-day historical logs and Recharts analytics</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>Dynamic location-based GPS tracking maps tracker</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                    <span>Platform health checks (CPU Load, Heap Memory usage)</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/register"
                className="mt-8 block w-full text-center rounded-lg bg-teal-500 py-2 text-sm font-semibold text-zinc-950 hover:bg-teal-400 transition-colors shadow-lg shadow-teal-500/15"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-zinc-900 bg-zinc-950 pt-16 pb-12 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* Column 1: Info & GitHub */}
            <div className="space-y-4 col-span-1 md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500 text-zinc-950 font-bold">
                  <Activity className="h-4 w-4" />
                </div>
                <span className="text-base font-bold tracking-tight text-white">
                  Connect<span className="text-teal-400">X</span>
                </span>
              </div>
              <p className="text-xs text-zinc-500 max-w-xs leading-relaxed">
                Connect everything. Monitor anywhere. A premium, open-source real-time IoT gateway and console.
              </p>
              
              {/* GitHub Button */}
              <div className="pt-2">
                <a
                  href="https://github.com/imtiazahmadtanvir/ConnectX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 hover:border-zinc-700 px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white transition-all shadow-sm"
                >
                  <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
                  </svg>
                  <span>Star on GitHub</span>
                </a>
              </div>
            </div>

            {/* Column 2: Platform Links */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Platform</h4>
              <ul className="space-y-2.5 text-xs text-zinc-500">
                <li><a href="#features" className="hover:text-zinc-300 transition-colors">Key Features</a></li>
                <li><a href="#demo" className="hover:text-zinc-300 transition-colors">Live Simulation</a></li>
                <li><a href="#architecture" className="hover:text-zinc-300 transition-colors">Architecture</a></li>
                <li><Link href="/dashboard" className="hover:text-zinc-300 transition-colors">Developer Console</Link></li>
              </ul>
            </div>

            {/* Column 3: Resources */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Open Source</h4>
              <ul className="space-y-2.5 text-xs text-zinc-500">
                <li>
                  <a 
                    href="https://github.com/imtiazahmadtanvir/ConnectX" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-zinc-300 transition-colors"
                  >
                    GitHub Repository
                  </a>
                </li>
                <li><Link href="/register" className="hover:text-zinc-300 transition-colors">ESP32 Firmware Code</Link></li>
                <li>
                  <a 
                    href="https://github.com/imtiazahmadtanvir/ConnectX/blob/main/LICENSE" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-zinc-300 transition-colors"
                  >
                    MIT License Agreement
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
            <p>© {new Date().getFullYear()} ConnectX. Built for Next.js App Router and the ESP32 developer community.</p>
            <p>Released under the MIT License.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
