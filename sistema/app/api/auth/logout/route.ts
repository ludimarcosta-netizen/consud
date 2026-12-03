import { NextResponse } from "next/server";
import { checkOrigin, endStaffSession } from "@/lib/auth";
import { jsonError } from "@/lib/errors";

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    await endStaffSession();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
