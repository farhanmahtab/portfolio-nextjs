import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    name: "Portfolio",
    version: "2.1.0",
    "current-time": new Date().toISOString(),
  });
}
