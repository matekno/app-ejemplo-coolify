import { NextResponse } from "next/server";

const startTime = Date.now();

export async function GET() {
  const hasSecretToken = !!process.env.SECRET_TOKEN;
  const env = process.env.NODE_ENV || "unknown";

  const ok = hasSecretToken;

  const body = {
    status: ok ? "ok" : "degraded",
    uptime: Math.round((Date.now() - startTime) / 100) / 10,
    timestamp: new Date().toISOString(),
    env,
    hasSecretToken,
  };

  return NextResponse.json(body, { status: ok ? 200 : 503 });
}