# 🚀 ConnectX

> **Connect Everything. Monitor Anywhere.**

ConnectX is a modern, scalable, real-time IoT platform designed to enable users to securely connect, monitor, and manage smart devices through a centralized, premium web application. 

Unlike traditional IoT projects that only display sensor values on a local serial monitor, ConnectX is engineered as a production-ready platform capable of handling real-world IoT deployments. It comes fully equipped with user authentication, robust device management, real-time communication, media storage, alerts, and analytics.

---

## 🌟 Key Features

ConnectX is built around a comprehensive module architecture supporting everything from authentication to media and alert routing:

### 🔐 User & Security
- **Authentication:** Secure user accounts via Auth.js & JWT.
- **Access Flow:** Email verification, secure registration, login, and password recovery.
- **User Profile:** Manage user settings and profiles.

### 📡 Device Management
- **Onboarding:** Seamless device registration.
- **Detailed Insights:** Device details page, settings, health monitoring, and system/device logs.
- **Multi-Device Support:** Manage multiple ESP32 and remote clients in a single account.

### 🌡️ Real-Time Monitoring & Sensors
- **Live Stream:** Real-time data streams for active parameters.
- **Sensor Telemetry:** Native support for:
  - Temperature & Humidity
  - GPS & Tracking Coordinates
  - Motion Detection
  - Battery Level & Health
  - Active Connection Status

### 📁 Rich Media Capabilities
- **Upload & Storage:** Store image captures, video clips, and audio snippets sent by devices.
- **Live Stream Support:** Real-time visual monitoring capabilities directly in the app.

### 📊 Historical Analytics
- **Interactive Charts:** Beautiful data visualization using Recharts.
- **Sleek Dashboards:** A centralized live view of all connected metrics.
- **Reports & Statistics:** Exportable or viewable reports and statistical models of device telemetry.

### 🔔 Smart Notifications
- **Multi-Channel Alerts:** Deliver alerts instantaneously via **Email, Push, Telegram, or SMS** based on custom rules.

---

## 🏗️ System Architecture

ConnectX links edge hardware to a modern web stack over secure, fast communication channels:

```
                   ESP32 Devices
        ┌────────────────────────────────┐
        │ Temperature                    │
        │ Humidity                       │
        │ Camera                         │
        │ Microphone                     │
        │ GPS                            │
        │ Motion Sensor                  │
        └────────────────────────────────┘
                      │
                 Wi-Fi / Internet
                      │
              WebSocket / HTTP API
                      │
               ConnectX Application
                      │
       ┌───────────────────────────────┐
       │ Authentication                │
       │ Device Management             │
       │ Dashboard                     │
       │ Analytics                     │
       │ Notification Service          │
       └───────────────────────────────┘
                      │
                PostgreSQL Database
                      │
              Object/File Storage
```

---

## 🛠️ Technology Stack

ConnectX utilizes a robust, modern technology stack:

*   **Frontend:** [Next.js](https://nextjs.org/) (App Router), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [TanStack Query](https://tanstack.com/query), [Recharts](https://recharts.org/)
*   **Backend:** Next.js Route Handlers, [Socket.IO](https://socket.io/) (WebSockets), React Server Actions
*   **Database & ORM:** [PostgreSQL](https://www.postgresql.org/), [Prisma ORM](https://www.prisma.io/)
*   **Authentication & Validation:** Auth.js, JWT, [Zod](https://zod.dev/)
*   **State Management:** [Zustand](https://zustand-demo.pmnd.rs/)
*   **IoT & Edge:** ESP32, Arduino Framework (communicating over WebSocket & HTTP JSON)
*   **Infrastructure & Deployment:** [Docker](https://www.docker.com/), [Railway](https://railway.app/), [Vercel](https://vercel.com/)

---

## 🚀 Supported Telemetry & Data Types

ConnectX is designed to handle any structured JSON payload sent by IoT devices:

| Category | Supported Metrics & Telemetry |
| :--- | :--- |
| **Environmental** | Temperature, Humidity, Barometric Pressure, Air Quality index, Light Intensity |
| **Security** | Motion Detection events, Door/Window Status, Camera Images, Video Clips, Audio Clips |
| **Tracking** | GPS Coordinates (Latitude/Longitude), Speed, Battery Status, Network Signal Strength (RSSI) |
| **System Health** | CPU Usage, Memory/RAM Usage, Device Uptime, Firmware Version |

---

## 📂 Project Directory Structure

```
connectx/
├── app/                             # Next.js App Router (pages and layouts)
│   ├── (auth)/                      # Authentication screens (login, register, forgot-password)
│   ├── (dashboard)/                 # Workspace views (dashboard, devices, analytics, profile, etc.)
│   └── api/                         # Backend REST API routes (devices, sensors, media, websocket)
├── components/                      # Reusable UI elements
│   ├── ui/                          # shadcn/ui base design components
│   ├── layout/                      # Structural parts (navbar, sidebar, footer)
│   └── [modules]/                   # Component libraries corresponding to application features
├── features/                        # Core business modules and business-domain specific UI
├── actions/                         # Next.js Server Actions
├── services/                        # Business logic layers (Auth, Device, WebSocket, Notifications)
├── repositories/                    # Database access layers (User, Device, Sensor repositories)
├── hooks/                           # Custom React Hooks (useAuth, useSocket, useDevice, etc.)
├── providers/                       # React Context providers (Auth, Query, Socket, Theme)
├── store/                           # Frontend state management files (Zustand stores)
├── lib/                             # Shared client/server utility configurations (Prisma, Logger, Env)
├── prisma/                          # Database schemas, migrations, and seeds
├── validators/                      # Zod validation schemas (Auth, Device, Sensor schemas)
├── types/                           # TypeScript interfaces and type definitions
├── constants/                       # Application constant variables (routes, permissions, configurations)
├── utils/                           # Helper functions (formatting, date-utils, cryptography, uploads)
├── config/                          # Subsystem configuration files
├── public/                          # Static assets (images, icons, fonts)
├── docs/                            # Internal documentation markdown files
├── tests/                           # Unit, Integration, and End-to-End tests
├── firmware/                        # ESP32 source code and implementation examples
├── docker/                          # Containerization configuration
└── scripts/                         # Task scripts and automation runbooks
```

---

## 📚 Project Documentation Index

Full documentation on individual systems is located in the [/docs](file:///d:/ConnectX/docs) directory:

| Document | Description |
| :--- | :--- |
| **[PROJECT_SPEC.md](file:///d:/ConnectX/docs/PROJECT_SPEC.md)** | Complete project functional and technical specification |
| **[AI_CONTEXT.md](file:///d:/ConnectX/docs/AI_CONTEXT.md)** | AI developer rules, contexts, and instructions |
| **[TASKS.md](file:///d:/ConnectX/docs/TASKS.md)** | Overall development task checklist |
| **[ROADMAP.md](file:///d:/ConnectX/docs/ROADMAP.md)** | Development schedule, phases, and milestones |
| **[ARCHITECTURE.md](file:///d:/ConnectX/docs/ARCHITECTURE.md)** | Software structural architecture overview |
| **[DATABASE.md](file:///d:/ConnectX/docs/DATABASE.md)** | Database relationships and Prisma Schema guidelines |
| **[API.md](file:///d:/ConnectX/docs/API.md)** | REST API routing and endpoints reference |
| **[WEBSOCKET.md](file:///d:/ConnectX/docs/WEBSOCKET.md)** | WebSocket events and real-time communication details |
| **[DEVICE_REGISTRATION.md](file:///d:/ConnectX/docs/DEVICE_REGISTRATION.md)** | Guide on how new edge devices authenticate and join |
| **[SECURITY.md](file:///d:/ConnectX/docs/SECURITY.md)** | Rules for authentication, authorization, and network safety |
| **[DEPLOYMENT.md](file:///d:/ConnectX/docs/DEPLOYMENT.md)** | Deployment guidelines for Vercel, Railway, and Docker |

---

## 🚧 Development Status

*   **Current Version:** `v0.1.0`
*   **Current Phase:** `Project Planning & Architecture`
*   **Immediate Milestones:**
    - Initialize Next.js project and setup Prisma database
    - Establish Authentication system (Auth.js & JWT)
    - Build Core Database schemas and seed data
    - Implement base Device Registration protocols
    - Design and integrate the Dashboard UI layout
    - Integrate WebSocket server handler for live data streams

---

## 🤝 Contributing

Contributions to ConnectX are welcome. Before making any pull request or writing code, please review our contribution guidelines:
- `CONTRIBUTING.md`
- `CODING_GUIDELINES.md`

---

## 📄 License

This project is licensed under the **MIT License**.

---

## ❤️ Vision

ConnectX is more than an ESP32 dashboard. The long-term vision is to create a fully extensible, secure, and production-grade IoT platform that supports standard sensors, advanced cameras, audio devices, industrial machinery, and future smart systems under a unified and elegant software architecture.
