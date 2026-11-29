import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Email signup is currently closed." },
    { status: 410 },
  );
}
