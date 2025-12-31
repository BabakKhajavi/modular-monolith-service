# Middleware Architecture

This service ships with a production-ready middleware stack tailored for a modular monolith backend. The layers below harden request handling, normalize input, and enforce security controls before traffic reaches domain modules.

## Overview

- **Authn/Authz**: Guards protected routes with JWT validation and role-aware checks.
- **Validation**: Uses Zod schemas to guarantee request shape early in the pipeline.
- **Sanitization & Hardening**: Mitigates XSS/HPP vectors and constrains payload sizes.

Each middleware is colocated under `src/shared/middlewares` and is wired centrally inside `src/app.ts`.

---

## 1. Authentication Middleware

**Location:** `src/shared/middlewares/auth.middleware.ts`

### Purpose

Validates bearer tokens, enriches `req.user`, and exposes helpers for route-level authorization.

### Features

- Reads `Authorization: Bearer <token>` headers
- Verifies tokens for signature and expiry
- Attaches `{ id, email, role }` to `req.user`
- Rejects missing/invalid tokens with `401`
- Provides `authorize(...roles)` for role-gated endpoints

### Usage

```ts
import { authenticate, authorize } from "@shared/middlewares/auth.middleware";

app.get("/protected", authenticate, (req, res) => {
  res.json({ user: req.user });
});

app.get("/admin", authenticate, authorize("ADMIN"), handler);
```

---

## 2. Validation Middleware (Zod)

**Location:** `src/shared/middlewares/validate.middleware.ts`

### Purpose

Ensures incoming payloads match contract-specific schemas before they reach controllers.

### Features

- Supports body, query, and params validation
- Rewrites `req.body` with parsed data for strong typing downstream
- Returns standardized validation errors
- Blocks malformed or unsafe payloads early

### Usage

```ts
import { validate } from "@shared/middlewares/validate.middleware";
import { RegisterSchema } from "@modules/auth/dto/register.dto";

authRouter.post("/register", validate(RegisterSchema), controller.register);

export const RegisterSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
});
```

---

## 3. Sanitization Middleware

**Location:** `src/shared/middlewares/sanitize.middleware.ts`

### Purpose

Protects the API from malicious payloads and enforces safe parsing defaults.

### Features

- XSS protection via `xss-clean`
- HTTP Parameter Pollution prevention with `hpp`
- Body-size limits for JSON and URL-encoded payloads
- Centralized helper (`applySanitization`) to keep middleware ordering consistent

### Usage

```ts
import { applySanitization } from "@shared/middlewares/sanitize.middleware";

const app = express();
applySanitization(app);
```

> Apply sanitization before registering feature routers so every request passes through the security layer first.

# Logging Architecture

This project uses a two‑layer logging system designed for both development and production environments, including full compatibility with AWS CloudWatch.

---

## 1. HTTP Request Logging (Morgan)

**Location:**  
`src/shared/middlewares/logging.middleware.ts`

Morgan provides clean, human‑readable HTTP logs.

### Features

- Logs method, path, status, response time
- Runs before all other middleware
- Helps debug routing, CORS, rate limiting, and auth issues
- Disabled in test environments

### Usage

```ts
applyHttpLogging(app);
```
