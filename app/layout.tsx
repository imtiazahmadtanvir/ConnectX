import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MockDataProvider } from "@/providers/mock-data-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ConnectX | Real-Time Smart IoT Platform",
  description: "Connect everything. Monitor anywhere. ConnectX is a modern, scalable, real-time IoT management platform for ESP32 and remote clients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body 
        className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 font-sans"
        suppressHydrationWarning
      >
        <MockDataProvider>
          {children}
        </MockDataProvider>
      </body>
    </html>
  );
}

