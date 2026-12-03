import { randomInt, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkOrigin, clientIp, rateLimit } from "@/lib/auth";
import { serviceRequestCreateSchema } from "@/lib/domain";
import { jsonError } from "@/lib/errors";

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    await rateLimit(`atendimento:${clientIp(request)}`, 15, 10 * 60 * 1000);

    const input = serviceRequestCreateSchema.parse(await request.json());
    const now = new Date();
    const year = now.getFullYear();
    const countRow = await db()
      .prepare("SELECT COUNT(*) AS total FROM service_requests")
      .get();
    const seq = Number(countRow?.total ?? 0) + 1;
    const protocol = `CONSUD-${year}-${String(seq).padStart(4, "0")}-${randomInt(10, 99)}`;
    const trackingCode = String(randomInt(100000, 999999));

    const due = new Date(now);
    due.setDate(due.getDate() + 20);
    const dueDate = due.toISOString().slice(0, 10);
    const isoNow = now.toISOString();

    await db()
      .prepare(
        `INSERT INTO service_requests
         (id, protocol, tracking_code, channel, manifestation_type, anonymous, requester_name, requester_email, requester_phone, municipality, subject, description, status, due_date, response_text, responded_by, responded_at, created_at, updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .run(
        randomUUID(),
        protocol,
        trackingCode,
        input.channel,
        input.manifestationType,
        input.anonymous ? 1 : 0,
        input.anonymous ? "" : input.requesterName,
        input.anonymous ? "" : input.requesterEmail,
        input.anonymous ? "" : input.requesterPhone,
        input.municipality,
        input.subject,
        input.description,
        "aberto",
        dueDate,
        "",
        "",
        null,
        isoNow,
        isoNow,
      );

    return NextResponse.json(
      {
        protocol,
        trackingCode,
        dueDate,
        channel: input.channel,
        status: "aberto",
      },
      { status: 201 },
    );
  } catch (error) {
    return jsonError(error);
  }
}
