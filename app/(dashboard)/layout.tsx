"use client";

import React, { ReactNode, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useMockData } from "@/providers/mock-data-provider";
import {
  Activity,
  LayoutDashboard,
  Cpu,
  Bell,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Wifi,
  AlertTriangle
} from "lucide-react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { devices, notifications, markNotificationRead, clearNotifications } = useMockData();

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifDropdownOpen, setIsNotifDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [userEmail, setUserEmail] = useState("admin@connectx.io");
  const [userName, setUserName] = useState("Platform Administrator");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Authenticate session via Supabase Auth
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { createClient } = await import("@/utils/supabase/client");
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        
        if (!user) {
          router.push("/login");
        } else {
          setUserEmail(user.email || "admin@connectx.io");
          setUserName(user.user_metadata?.name || user.email?.split("@")[0] || "User");
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.error("Dashboard auth validation error:", err);
        router.push("/login");
      }
    };
    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      const { createClient } = await import("@/utils/supabase/client");
      const supabase = createClient();
      await supabase.auth.signOut();
      localStorage.removeItem("cx_session");
      router.push("/login");
    } catch (err) {
      console.error("Failed to sign out of Supabase session:", err);
      localStorage.removeItem("cx_session");
      router.push("/login");
    }
  };

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Devices", href: "/devices", icon: Cpu },
    { name: "Notifications", href: "/notifications", icon: Bell, badgeCount: notifications.filter(n => !n.read).length },
    { name: "Profile", href: "/profile", icon: User },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  const onlineCount = devices.filter((d) => d.status === "online").length;
  const unreadNotifs = notifications.filter((n) => !n.read);

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-400">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
          <span className="text-sm font-semibold tracking-wider uppercase text-zinc-500">Checking auth token...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col bg-zinc-950 border-r border-zinc-900 transition-all duration-300 ${isSidebarOpen ? "w-64" : "w-16"
          }`}
      >
        <div className="h-16 flex items-center px-4 border-b border-zinc-900 justify-between">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-500 text-zinc-950 font-bold">
              <Activity className="h-4.5 w-4.5" />
            </div>
            {isSidebarOpen && (
              <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">
                Connect<span className="text-teal-400">X</span>
              </span>
            )}
          </Link>
        </div>

        {/* Sidebar Nav Links */}
        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors relative group ${isActive
                    ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white border border-transparent"
                  }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {isSidebarOpen && <span className="flex-1">{item.name}</span>}
                {isSidebarOpen && item.badgeCount && item.badgeCount > 0 ? (
                  <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {item.badgeCount}
                  </span>
                ) : null}

                {/* Tooltip if collapsed */}
                {!isSidebarOpen && (
                  <span className="absolute left-14 bg-zinc-900 text-white border border-zinc-800 text-xs px-2 py-1 rounded shadow-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap z-50">
                    {item.name}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-zinc-900">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-rose-400 hover:bg-rose-950/20 hover:text-rose-300 transition-colors border border-transparent"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {isSidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main content wrapper */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top Navbar */}
        <header className="h-16 border-b border-zinc-900 bg-zinc-950 flex items-center justify-between px-6 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="hidden md:flex text-zinc-400 hover:text-white focus:outline-none"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden text-zinc-400 hover:text-white focus:outline-none"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* System Status Indicators */}
            <div className="flex items-center gap-3 text-xs">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-400 bg-emerald-950/30 px-2 py-0.5 rounded-full border border-emerald-500/10">
                <Wifi className="h-3.5 w-3.5" />
                <span>{onlineCount} Devices Online</span>
              </span>
              {unreadNotifs.length > 0 && (
                <span className="inline-flex items-center gap-1.5 text-amber-400 bg-amber-950/30 px-2 py-0.5 rounded-full border border-amber-500/10">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>{unreadNotifs.length} Alerts Active</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 relative">

            {/* Alert / Notification Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsNotifDropdownOpen(!isNotifDropdownOpen)}
                className="relative p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-900 transition-colors"
              >
                <Bell className="h-5 w-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500" />
                )}
              </button>

              {isNotifDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsNotifDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-80 glass-panel border border-zinc-800 rounded-xl shadow-xl z-50 overflow-hidden">
                    <div className="p-3.5 border-b border-zinc-900 bg-zinc-900/30 flex justify-between items-center">
                      <span className="text-sm font-bold text-white">Notifications</span>
                      <div className="flex gap-2">
                        <button
                          onClick={clearNotifications}
                          className="text-[10px] text-zinc-500 hover:text-white hover:underline"
                        >
                          Clear All
                        </button>
                      </div>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-zinc-900/50">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center text-xs text-zinc-600 italic">
                          No alerts recorded.
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            onClick={() => {
                              markNotificationRead(notif.id);
                              setIsNotifDropdownOpen(false);
                            }}
                            className={`p-3 text-xs cursor-pointer hover:bg-zinc-900 transition-colors ${notif.read ? "opacity-60" : "bg-teal-500/5 border-l-2 border-teal-500"
                              }`}
                          >
                            <div className="flex justify-between items-start mb-0.5">
                              <span className="font-semibold text-white">{notif.title}</span>
                              <span className="text-[9px] text-zinc-500 whitespace-nowrap">
                                {new Date(notif.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                              </span>
                            </div>
                            <p className="text-zinc-400 leading-normal">{notif.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                    <div className="p-2 border-t border-zinc-900 text-center">
                      <Link
                        href="/notifications"
                        onClick={() => setIsNotifDropdownOpen(false)}
                        className="text-xs text-teal-400 hover:text-teal-300 font-semibold block py-1"
                      >
                        View Notification Console
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Profile Menu Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center gap-2 p-1 rounded-lg hover:bg-zinc-900 transition-colors focus:outline-none"
              >
                <div className="h-8 w-8 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold text-sm border border-teal-500/30 uppercase">
                  {userName.charAt(0)}
                </div>
              </button>

              {isUserDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsUserDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 glass-panel border border-zinc-800 rounded-xl shadow-xl z-50 p-1">
                    <div className="px-3.5 py-2.5 border-b border-zinc-900 mb-1">
                      <p className="text-xs text-zinc-500">Logged in as</p>
                      <p className="text-sm font-bold text-white truncate">{userName}</p>
                      <p className="text-xs text-zinc-400 truncate">{userEmail}</p>
                    </div>
                    <Link
                      href="/profile"
                      onClick={() => setIsUserDropdownOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors"
                    >
                      <User className="h-4 w-4 text-zinc-400" />
                      <span>My Profile</span>
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setIsUserDropdownOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white transition-colors"
                    >
                      <Settings className="h-4 w-4 text-zinc-400" />
                      <span>System Settings</span>
                    </Link>
                    <button
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-400 hover:bg-rose-950/20 hover:text-rose-300 transition-colors mt-1"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content viewport */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-zinc-950">
          {children}
        </main>
      </div>

      {/* Mobile Drawer Backdrop */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-64 bg-zinc-950 border-r border-zinc-900 z-50 flex flex-col p-4 transform transition-transform duration-300 md:hidden ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between pb-4 border-b border-zinc-900 mb-6">
          <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500 text-zinc-950 font-bold">
              <Activity className="h-4.5 w-4.5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Connect<span className="text-teal-400">X</span>
            </span>
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-zinc-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                    ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white border border-transparent"
                  }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="flex-1">{item.name}</span>
                {item.badgeCount && item.badgeCount > 0 ? (
                  <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {item.badgeCount}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-zinc-900 pt-4">
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              handleLogout();
            }}
            className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-rose-400 hover:bg-rose-950/20 hover:text-rose-300 transition-colors"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

    </div>
  );
}
