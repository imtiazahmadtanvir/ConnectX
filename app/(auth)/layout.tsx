"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import { Activity } from "lucide-react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-mesh-gradient flex flex-col items-center justify-center p-6 relative">
      {/* Home link */}
      <Link 
        href="/"
        className="absolute top-8 left-8 flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500 text-zinc-950 font-bold">
          <Activity className="h-4 w-4" />
        </div>
        <span className="text-sm font-bold tracking-tight text-white">
          Connect<span className="text-teal-400">X</span>
        </span>
      </Link>

      {/* Main card */}
      <div className="w-full max-w-md glass-card rounded-2xl border border-zinc-800 p-8 shadow-2xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
        
        <div className="relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
}
