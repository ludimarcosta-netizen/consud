import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { listAuditLogs } from "@/lib/queries";
import { jsonError } from "@/lib/errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireRole(["admin", "revisor"]);
    const items = await listAuditLogs(150);
    return NextResponse.json({ items });
  } catch (error) {
    return jsonError(error);
  }
}
