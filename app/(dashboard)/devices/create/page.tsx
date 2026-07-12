"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMockData, Device } from "@/providers/mock-data-provider";
import { 
  ArrowLeft, 
  Cpu, 
  MapPin, 
  Key, 
  CheckCircle, 
  Copy, 
  Loader2, 
  BookOpen, 
  Terminal 
} from "lucide-react";

export default function CreateDevicePage() {
  const router = useRouter();
  const { addDevice } = useMockData();
  
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [type, setType] = useState<Device["type"]>("ESP32-Telemetry");
  const [location, setLocation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [createdDevice, setCreatedDevice] = useState<Device | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleSubmitParams = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !location) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const newDev = addDevice(name, type, location);
      setCreatedDevice(newDev);
      setStep(2);
    }, 1200);
  };

  const handleCopyKey = () => {
    if (!createdDevice) return;
    navigator.clipboard.writeText(createdDevice.apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const firmwareCodeSnippet = createdDevice?.type === "ESP32-Audio" ? `
/*
 * ConnectX ESP32 Super Mini - I2S Audio Recording Firmware Example
 * Mic: INMP441 (WS -> GPIO 5, SCK -> GPIO 6, SD -> GPIO 7)
 */
#include <WiFi.h>
#include <driver/i2s.h>
#include <HTTPClient.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* upload_url = "http://connectx.io/api/media/upload";
const char* auth_key = "${createdDevice?.apiKey || "cx_live_a1b2c3d4e5f6g7h8"}";

#define I2S_WS 5
#define I2S_SD 7
#define I2S_SCK 6
#define SAMPLE_RATE 16000
#define RECORD_TIME_SECONDS 5

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) { delay(500); }
  
  // See full firmware example in firmware/esp32/audio_recording/audio_recording.ino
  // for complete WAV headers generation and multi-part HTTP POST streaming buffer.
}
  `.trim() : `
#include <WiFi.h>
#include <WebSocketsClient.h>
#include <ArduinoJson.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// ConnectX Cloud Configuration
const char* ws_host = "connectx.io";
const int ws_port = 443;
const char* auth_key = "${createdDevice?.apiKey || "cx_live_a1b2c3d4e5f6g7h8"}";

WebSocketsClient webSocket;

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  // Set auth request header
  String headers = "Authorization: Bearer " + String(auth_key);
  webSocket.beginSslWithHeaders(ws_host, ws_port, "/api/websocket", headers.c_str());
  webSocket.onEvent(webSocketEvent);
}
  `.trim();

  const handleCopyCode = () => {
    navigator.clipboard.writeText(firmwareCodeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link 
          href="/devices"
          className="p-2 border border-zinc-800 bg-zinc-900/60 rounded-lg text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </Link>
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Onboard Edge Node</h1>
          <p className="text-zinc-500 text-xs">Provision hardware profiles onto the central registry.</p>
        </div>
      </div>

      {/* Step Indicators */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { num: 1, label: "Register Node" },
          { num: 2, label: "API Key Credentials" },
          { num: 3, label: "Firmware Setup" },
        ].map((s) => (
          <div 
            key={s.num}
            className={`border-b-2 pb-2 text-xs font-semibold ${
              step === s.num 
                ? "border-teal-500 text-teal-400" 
                : step > s.num 
                  ? "border-zinc-500 text-zinc-300" 
                  : "border-zinc-900 text-zinc-600"
            }`}
          >
            <span className="font-mono mr-1">0{s.num}.</span>
            {s.label}
          </div>
        ))}
      </div>

      {/* Step 1: Form */}
      {step === 1 && (
        <div className="glass-panel border-zinc-800 rounded-xl p-6 shadow-xl space-y-6">
          <h3 className="text-base font-bold text-white">Device Parameters</h3>
          
          <form onSubmit={handleSubmitParams} className="space-y-4">
            
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Device Identifier / Name
              </label>
              <div className="relative">
                <Cpu className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-zinc-500" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Living Room Monitor"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Model Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Hardware Model Profile
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2.5 text-sm text-white focus:border-teal-500 focus:ring-1 focus:ring-teal-500 focus:outline-none transition-colors"
              >
                <option value="ESP32-Telemetry">ESP32 Telemetry (DHT22, Soil, Env)</option>
                <option value="ESP32-Camera">ESP32 Camera Streamer (OV2640 Cam)</option>
                <option value="ESP32-Tracker">ESP32 GPS Location Asset Tracker</option>
                <option value="ESP32-Audio">ESP32 Audio Recorder (Super Mini / INMP441)</option>
                <option value="ESP32-Gateway">ESP32 Multi-bridge Client Gateway</option>
              </select>
            </div>

            {/* Location */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Installation Location / Scope
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-zinc-500" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Ground Floor greenhouse"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-teal-500 py-2.5 text-sm font-semibold text-zinc-950 shadow hover:bg-teal-400 disabled:bg-teal-500/50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors mt-4"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-zinc-950" />
                  Generating cryptographic nodes...
                </>
              ) : (
                "Provision Profile"
              )}
            </button>
          </form>
        </div>
      )}

      {/* Step 2: Key Display */}
      {step === 2 && createdDevice && (
        <div className="glass-panel border-zinc-800 rounded-xl p-6 shadow-xl space-y-6">
          <div className="flex items-center gap-3 text-emerald-400">
            <CheckCircle className="h-6 w-6 shrink-0" />
            <h3 className="text-base font-bold text-white">Device Registered Successfully</h3>
          </div>
          
          <p className="text-xs text-zinc-400 leading-relaxed">
            Below is the secret credentials key assigned for the board. You must compile this token directly into your Arduino firmware file. Once connected, your ESP32 starts publishing payloads.
          </p>

          <div className="space-y-2">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block">
              Platform Secret API Token
            </span>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Key className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  readOnly
                  value={createdDevice.apiKey}
                  className="w-full rounded-lg border border-zinc-850 bg-zinc-950 pl-9 pr-4 py-2.5 text-xs text-white font-mono select-all focus:outline-none"
                />
              </div>
              <button
                onClick={handleCopyKey}
                className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 px-4 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
              >
                <Copy className="h-4 w-4" />
                <span>{copiedKey ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <span className="text-[10px] text-rose-400/80 block font-semibold">
              ⚠️ Warning: Keep this credentials token secure. Do not share publicly.
            </span>
          </div>

          <button
            onClick={() => setStep(3)}
            className="w-full rounded-lg bg-teal-500 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-teal-400 flex items-center justify-center gap-2 transition-colors mt-4"
          >
            Continue to Firmware Setup
          </button>
        </div>
      )}

      {/* Step 3: Integration Code */}
      {step === 3 && createdDevice && (
        <div className="glass-panel border-zinc-800 rounded-xl p-6 shadow-xl space-y-6">
          <div className="flex items-center gap-2 text-teal-400">
            <BookOpen className="h-5.5 w-5.5 shrink-0" />
            <h3 className="text-base font-bold text-white">ESP32 Firmware Setup</h3>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed">
            Copy the boilerplate integration code block below and integrate it into your Arduino/ESP32 framework program. This sets up SSL sockets connected securely to the ConnectX portal.
          </p>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-semibold uppercase tracking-wider">
                <Terminal className="h-4 w-4" />
                <span>Arduino C++ source snippet</span>
              </div>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copiedCode ? "Copied" : "Copy Source"}</span>
              </button>
            </div>
            
            <pre className="rounded-lg border border-zinc-900 bg-zinc-950 p-4 overflow-x-auto text-[10px] font-mono text-zinc-400 leading-normal max-h-72">
              <code>{firmwareCodeSnippet}</code>
            </pre>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-zinc-900">
            <Link
              href="/devices"
              className="flex-1 text-center rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 py-2.5 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
            >
              Go to Devices list
            </Link>
            <Link
              href={`/devices/${createdDevice.id}`}
              className="flex-1 text-center rounded-lg bg-teal-500 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-teal-400 transition-colors"
            >
              Inspect Live Console
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
