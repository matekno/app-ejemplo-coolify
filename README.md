# Coolify Deploy Check

Minimal Next.js app to validate Coolify deployment — build, env injection, proxy headers, and runtime health.

## Local dev

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Docker build

```bash
docker build \
  --build-arg NEXT_PUBLIC_BUILD_SHA=$(git rev-parse --short HEAD 2>/dev/null || echo dev) \
  --build-arg NEXT_PUBLIC_BUILD_TIME=$(date -u +%Y-%m-%dT%H:%M:%SZ) \
  -t coolify-check .
```

```bash
docker run --rm -p 3000:3000 \
  -e NEXT_PUBLIC_APP_NAME="Coolify Test" \
  -e SECRET_TOKEN=changeme \
  coolify-check
```

## Env vars for Coolify

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_APP_NAME` | yes | Public app name shown in the UI |
| `SECRET_TOKEN` | yes | Server-only secret; health returns 503 if missing |
| `NEXT_PUBLIC_BUILD_SHA` | no | Commit SHA injected at build time |
| `NEXT_PUBLIC_BUILD_TIME` | no | Build timestamp injected at build time |

## Coolify healthcheck

- **Path:** `/api/health`
- **Port:** `3000`
- Returns 200 when `SECRET_TOKEN` is set, 503 otherwise.

## API endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Health + uptime + env status |
| GET | `/api/env-check` | Which env vars are set (true/false) |
| GET | `/api/echo?msg=hi` | Echoes message + request headers |
| POST | `/api/counter` | Increments in-memory counter |
| GET | `/api/counter` | Reads current counter value |