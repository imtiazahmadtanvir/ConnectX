"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, User, CheckCircle, Loader2, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setToast(null);

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      const { createClient } = await import("@/utils/supabase/client");
      const supabase = createClient();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
          },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        setToast({ message: signUpError.message, type: "error" });
      } else {
        setSuccess(true);
        setToast({
          message: "Success! We sent a verification link to your email inbox.",
          type: "success"
        });
        setTimeout(() => setToast(null), 6000);
      }
    } catch (err: any) {
      console.error("Auth register exception:", err);
      setError("Failed to connect to authentication server.");
      setToast({ message: "Failed to connect to authentication server.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-8 space-y-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-950/60 border border-teal-500/25 text-teal-400 shadow-lg shadow-teal-500/5">
          <Mail className="h-6.5 w-6.5" />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white tracking-tight">Check your Email inbox</h3>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mx-auto">
            We have sent a secure verification link to <br />
            <span className="text-teal-400 font-semibold">{email}</span>.
          </p>
          <p className="text-[11px] text-zinc-500 max-w-xs mx-auto leading-relaxed pt-1">
            Please click the activation link inside the email to verify your address. You cannot log in until verification is complete.
          </p>
        </div>

        <div className="pt-4 border-t border-zinc-900/60">
          <Link
            href="/login"
            className="block w-full text-center rounded-lg bg-teal-500 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-teal-400 transition-colors shadow-lg shadow-teal-500/10"
          >
            Return to Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white">Create your Account</h2>
          <p className="text-sm text-zinc-400">
            Begin building and monitoring your smart hardware.
          </p>
        </div>

        {error && (
          <div className="rounded-lg bg-rose-500/10 border border-rose-500/20 p-3 text-xs text-rose-400 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-zinc-500" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Johnson"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 focus:outline-none transition-colors"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-zinc-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 focus:outline-none transition-colors"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-zinc-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 focus:outline-none transition-colors"
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-zinc-500" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 focus:outline-none transition-colors"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-teal-500 py-2.5 text-sm font-semibold text-zinc-950 shadow hover:bg-teal-400 disabled:bg-teal-500/50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors mt-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-zinc-950" />
                Creating profile...
              </>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <div className="border-t border-zinc-900 pt-4 text-center">
          <p className="text-xs text-zinc-400">
            Already have an account?{" "}
            <Link href="/login" className="text-teal-400 hover:underline font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* Floating sliding toaster alert notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm rounded-xl border border-zinc-800 bg-zinc-950 p-4 shadow-2xl flex items-start gap-3"
          >
            <div className={`p-1.5 rounded-lg shrink-0 ${
              toast.type === "success" ? "bg-teal-950 text-teal-400" : "bg-rose-950 text-rose-400"
            }`}>
              <Bell className="h-4 w-4" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-white">
                {toast.type === "success" ? "Verification Sent" : "Sign Up Error"}
              </p>
              <p className="text-[11px] text-zinc-400 leading-normal">
                {toast.message}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
