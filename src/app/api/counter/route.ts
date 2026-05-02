import { NextResponse } from "next/server";

let counter = 0;

export async function GET() {
  return NextResponse.json({ count: counter, warning: "Resets on redeploy/restart" });
}

export async function POST() {
  counter += 1;
  return NextResponse.json({ count: counter, warning: "Resets on redeploy/restart" });
}