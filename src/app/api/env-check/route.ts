import { NextResponse } from "next/server";

export async function GET() {
  const vars: Record<string, boolean> = {
    NEXT_PUBLIC_APP_NAME: !!process.env.NEXT_PUBLIC_APP_NAME,
    SECRET_TOKEN: !!process.env.SECRET_TOKEN,
  };

  return NextResponse.json(vars);
}