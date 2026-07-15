# Secure JWT Authentication with Supabase Auth

ConnectX is integrated with **Supabase Auth** to manage user registrations, logins, and session validations.

Supabase Auth uses **JSON Web Tokens (JWTs)** under the hood. When a user registers or logs in, Supabase issues a cryptographically signed JWT access token. This token is stored in the browser's cookies/local storage and is automatically refreshed.

---

## 1. Folder Structure & Client Helpers

The setup includes official Supabase SSR integration helpers located under `utils/supabase/`:

1. **[utils/supabase/client.ts](file:///d:/connectx/utils/supabase/client.ts)**: 
   - Browser client configuration helper. Used inside Next.js `"use client"` components to authenticate users directly from the browser.
2. **[utils/supabase/server.ts](file:///d:/connectx/utils/supabase/server.ts)**: 
   - Server client configuration helper. Manages cookie reading and writing within Next.js Server Components.
3. **[utils/supabase/middleware.ts](file:///d:/connectx/utils/supabase/middleware.ts)**:
   - Server-side middleware helper. intercepting requests, validating JWT active statuses, and keeping browser cookie sessions refreshed in the background.

---

## 2. Integrated Codebase Routes

### Login Form ([app/(auth)/login/page.tsx](file:///d:/connectx/app/(auth)/login/page.tsx))
Calls the Supabase authentication service to verify credentials:
```typescript
const { createClient } = await import("@/utils/supabase/client");
const supabase = createClient();
const { error } = await supabase.auth.signInWithPassword({ email, password });
```

### Sign Up Form ([app/(auth)/register/page.tsx](file:///d:/connectx/app/(auth)/register/page.tsx))
Registers new users in your Supabase Auth catalog, saving custom parameters like full name metadata:
```typescript
const { createClient } = await import("@/utils/supabase/client");
const supabase = createClient();
const { error } = await supabase.auth.signUp({
  email,
  password,
  options: {
    data: { name },
  },
});
```

### Secure Dashboard Protection ([app/(dashboard)/layout.tsx](file:///d:/connectx/app/(dashboard)/layout.tsx))
Protects routes from unauthorized visitors by reading the active JWT session:
```typescript
const { createClient } = await import("@/utils/supabase/client");
const supabase = createClient();
const { data: { user } } = await supabase.auth.getUser();

if (!user) {
  router.push("/login"); // Route to login if token is expired/invalid
}
```

---

## 3. How to Enable Supabase JWT Auth in your Project

### Step 1: Enable Email Sign In
1. Go to your **[Supabase Dashboard](https://supabase.com)**.
2. Navigate to **Authentication** -> **Providers** -> **Email**.
3. Ensure **Enable Email Signup** and **Enable Email Provider** are toggled **ON**.
4. *(Optional)* Turn **Confirm Email** **OFF** if you want users to log in instantly without waiting for verification emails.

### Step 2: Test Logins
1. Run your development server:
   ```bash
   pnpm dev
   ```
2. Navigate to `http://localhost:3000/register`.
3. Create an account, and you will be signed in and redirected to the dashboard.
