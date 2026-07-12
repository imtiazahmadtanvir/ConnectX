connectx/
│
├── app/                              # Next.js App Router
│   │
│   ├── (auth)/
│   │   ├── login/
│   │   ├── register/
│   │   ├── forgot-password/
│   │   └── layout.tsx
│   │
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   ├── loading.tsx
│   │   │   └── error.tsx
│   │   │
│   │   ├── devices/
│   │   │   ├── page.tsx
│   │   │   ├── create/
│   │   │   └── [deviceId]/
│   │   │       ├── page.tsx
│   │   │       ├── sensors/
│   │   │       ├── media/
│   │   │       ├── analytics/
│   │   │       └── settings/
│   │   │
│   │   ├── notifications/
│   │   ├── analytics/
│   │   ├── profile/
│   │   ├── settings/
│   │   └── layout.tsx
│   │
│   ├── api/
│   │   ├── auth/
│   │   ├── devices/
│   │   ├── sensors/
│   │   ├── media/
│   │   ├── websocket/
│   │   ├── notifications/
│   │   └── users/
│   │
│   ├── globals.css
│   ├── favicon.ico
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   │
│   ├── ui/                           # shadcn/ui components
│   │
│   ├── layout/
│   │   ├── navbar/
│   │   ├── sidebar/
│   │   ├── footer/
│   │   └── breadcrumb/
│   │
│   ├── auth/
│   │
│   ├── dashboard/
│   │
│   ├── device/
│   │
│   ├── sensor/
│   │
│   ├── media/
│   │
│   ├── analytics/
│   │
│   ├── notification/
│   │
│   └── shared/
│
├── features/                         # Business modules
│   │
│   ├── auth/
│   ├── device/
│   ├── sensor/
│   ├── analytics/
│   ├── media/
│   ├── notification/
│   └── user/
│
├── actions/                          # Server Actions
│
├── services/                         # Business logic
│   ├── auth.service.ts
│   ├── device.service.ts
│   ├── sensor.service.ts
│   ├── media.service.ts
│   ├── websocket.service.ts
│   └── notification.service.ts
│
├── repositories/                     # Database layer
│   ├── user.repository.ts
│   ├── device.repository.ts
│   ├── sensor.repository.ts
│   ├── media.repository.ts
│   └── notification.repository.ts
│
├── hooks/
│   ├── useAuth.ts
│   ├── useSocket.ts
│   ├── useDevice.ts
│   ├── useSensor.ts
│   └── useMedia.ts
│
├── providers/
│   ├── auth-provider.tsx
│   ├── query-provider.tsx
│   ├── socket-provider.tsx
│   └── theme-provider.tsx
│
├── store/
│   ├── auth.store.ts
│   ├── device.store.ts
│   ├── sensor.store.ts
│   ├── notification.store.ts
│   └── ui.store.ts
│
├── lib/
│   ├── prisma.ts
│   ├── auth.ts
│   ├── websocket.ts
│   ├── env.ts
│   ├── logger.ts
│   └── upload.ts
│
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── validators/
│   ├── auth.schema.ts
│   ├── device.schema.ts
│   ├── sensor.schema.ts
│   ├── media.schema.ts
│   └── notification.schema.ts
│
├── types/
│   ├── auth.ts
│   ├── device.ts
│   ├── sensor.ts
│   ├── media.ts
│   ├── notification.ts
│   └── api.ts
│
├── constants/
│   ├── routes.ts
│   ├── roles.ts
│   ├── permissions.ts
│   └── sensor-types.ts
│
├── utils/
│   ├── format.ts
│   ├── date.ts
│   ├── helpers.ts
│   ├── crypto.ts
│   └── upload.ts
│
├── config/
│   ├── app.config.ts
│   ├── auth.config.ts
│   ├── socket.config.ts
│   └── upload.config.ts
│
├── middleware.ts
│
├── public/
│   ├── images/
│   ├── icons/
│   ├── logos/
│   └── fonts/
│
├── docs/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── firmware/
│   ├── esp32/
│   └── examples/
│
├── docker/
│
├── scripts/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.js
├── prettier.config.js
├── README.md
├── PROJECT_SPEC.md
├── AI_CONTEXT.md
├── TASKS.md
├── ROADMAP.md
└── LICENSE