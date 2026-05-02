# Coolify Deploy Check

Minimal Next.js app to validate Coolify deployment — build, env injection, proxy headers, and runtime health.

## Local dev

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Coolify deployment (Nixpacks)

### General config

| Campo | Valor |
|---|---|
| Build Pack | **Nixpacks** |
| Port | `3000` |
| Healthcheck Path | `/api/health` |

### Environment variables

**Runtime vars** (Environment Variables):

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_APP_NAME` | `Coolify Test` |
| `SECRET_TOKEN` | (tu secreto) |

**Build vars** (Build Environment Variables):

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_BUILD_SHA` | valor del commit (o dejar vacío) |
| `NEXT_PUBLIC_BUILD_TIME` | timestamp de build (o dejar vacío) |

> Los `NEXT_PUBLIC_*` necesitan estar disponibles en **build time** para que Next.js los inlinee en el cliente. En Coolify, configuralos como "Build Environment Variables" además de runtime.

### Domains

Con wildcard `*.majon.com.ar` configurado en Coolify:

| Campo | Valor |
|---|---|
| Domain | `https://deploy.majon.com.ar` |

> No agregar `:3000`. Coolify proxya del puerto 443 al 3000 del contenedor automáticamente.

### Healthcheck

| Campo | Valor |
|---|---|
| Type | HTTP |
| Path | `/api/health` |
| Port | `3000` |
| Interval | `30s` |
| Timeout | `5s` |
| Retries | `3` |

## API endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Health + uptime + env status |
| GET | `/api/env-check` | Which env vars are set (true/false) |
| GET | `/api/echo?msg=hi` | Echoes message + request headers |
| POST | `/api/counter` | Increments in-memory counter |
| GET | `/api/counter` | Reads current counter value |