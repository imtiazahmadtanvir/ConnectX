# 🚀 ConnectX

> **Connect Everything. Monitor Anywhere.**

ConnectX is a modern, scalable, real-time IoT platform that enables users to securely connect, monitor, and manage smart devices through a centralized web application.

Unlike traditional IoT projects that only display sensor values on a serial monitor, ConnectX is designed as a production-ready platform capable of handling real-world IoT deployments with authentication, device management, real-time communication, media storage, and analytics.

---

# 🌟 Features

- 🔐 Secure User Authentication
- 📡 Device Registration & Management
- 📊 Real-Time Dashboard
- 🌡️ Live Sensor Monitoring
- 📈 Historical Analytics
- 📷 Image Upload Support
- 🎤 Audio Upload Support
- 🎥 Video Upload Support
- 🔔 Notification System
- 🌍 Multi-Device Support
- ☁️ Cloud Deployment Ready

---

# 🎯 Project Goals

The primary objective of ConnectX is to build a production-ready IoT platform using modern web technologies while following software engineering best practices.

The project aims to:

- Build a scalable IoT ecosystem
- Learn full-stack application development
- Support multiple ESP32 devices
- Enable secure communication
- Store historical device data
- Visualize live sensor information
- Build a portfolio-quality SaaS application

---

# 🏗 System Overview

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

# 🛠 Technology Stack

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query
- Recharts

## Backend

- Next.js Route Handlers
- WebSocket
- Socket.IO
- Server Actions

## Database

- PostgreSQL
- Prisma ORM

## Authentication

- Auth.js
- JWT

## Validation

- Zod

## State Management

- Zustand

## IoT

- ESP32
- Arduino Framework
- WebSocket
- HTTP
- JSON

## Deployment

- Docker
- Railway
- Vercel

---

# 📂 Project Structure

```
connectx/

├── app/
├── components/
├── actions/
├── hooks/
├── lib/
├── services/
├── repositories/
├── prisma/
├── middleware/
├── providers/
├── store/
├── validators/
├── types/
├── utils/
├── public/
├── firmware/
├── docs/
├── tests/
│
├── README.md
├── PROJECT_SPEC.md
├── AI_CONTEXT.md
├── TASKS.md
├── ROADMAP.md
└── package.json
```

---

# 🚀 Supported Data Types

ConnectX is designed to support any structured data transmitted by IoT devices.

Current planned support includes:

### Environmental

- Temperature
- Humidity
- Pressure
- Air Quality
- Light Intensity

### Security

- Motion Detection
- Door Status
- Camera Images
- Video Clips
- Audio Clips

### Tracking

- GPS
- Speed
- Battery Status
- Network Signal

### System

- Device Health
- CPU Usage
- Memory Usage
- Uptime
- Firmware Version

---

# 📚 Documentation

Complete documentation is located inside the `/docs` directory.

| Document | Description |
|----------|-------------|
| AI_CONTEXT.md | AI development instructions |
| PROJECT_SPEC.md | Complete project specification |
| TASKS.md | Development checklist |
| ROADMAP.md | Development roadmap |
| ARCHITECTURE.md | Software architecture |
| DATABASE.md | Database schema |
| API.md | REST API documentation |
| WEBSOCKET.md | Real-time communication |
| DEVICE_REGISTRATION.md | Device onboarding flow |
| SECURITY.md | Authentication & authorization |
| DEPLOYMENT.md | Deployment guide |

---

# 🚧 Development Status

Current Version

```
v0.1.0
```

Current Phase

```
Project Planning & Architecture
```

Upcoming

- Project Setup
- Authentication
- Database
- Dashboard
- Device Registration
- WebSocket Integration

---

# 🤝 Contributing

Contributions are welcome.

Before contributing, please read:

- CONTRIBUTING.md
- CODING_GUIDELINES.md

---

# 📄 License

This project is licensed under the MIT License.

---

# ❤️ Vision

ConnectX is more than an ESP32 dashboard.

The long-term vision is to create an extensible IoT platform capable of supporting sensors, cameras, audio devices, industrial equipment, and future smart systems through a unified, secure, and scalable architecture.

---

# 📬 Contact

For questions, feature requests, or collaboration, please open an issue or discussion in this repository.