import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, requireRole, requireUser } from "@/lib/auth";
import { institutionalInputSchema } from "@/lib/domain";
import { listInstitutionalItems } from "@/lib/queries";
import { jsonError } from "@/lib/errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireUser();
    const items = await listInstitutionalItems(undefined, true);
    return NextResponse.json({ items });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await requireRole(["admin", "revisor"]);
    const input = institutionalInputSchema.parse(await request.json());

    const id = randomUUID();
    const now = new Date().toISOString();

    await db()
      .prepare(
        `INSERT INTO institutional_items
         (id, section, title, subtitle, content, contact_name, contact_role, contact_email, contact_phone, address, schedule, sort_order, active, updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .run(
        id,
        input.section,
        input.title,
        input.subtitle,
        input.content,
        input.contactName,
        input.contactRole,
        input.contactEmail,
        input.contactPhone,
        input.address,
        input.schedule,
        input.sortOrder,
        input.active ? 1 : 0,
        now,
      );

    await auditLog(user.id, user.name, "institutional.create", input.section, id, {
      title: input.title,
    });

    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
