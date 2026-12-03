import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkOrigin, clientIp, rateLimit } from "@/lib/auth";
import { serviceRequestLookupSchema } from "@/lib/domain";
import { AppError, jsonError } from "@/lib/errors";

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    await rateLimit(`consulta:${clientIp(request)}`, 30, 10 * 60 * 1000);

    const input = serviceRequestLookupSchema.parse(await request.json());
    const row = await db()
      .prepare("SELECT * FROM service_requests WHERE UPPER(protocol) = ? AND tracking_code = ?")
      .get(input.protocol.toUpperCase(), input.trackingCode);

    if (!row) {
      throw new AppError(404, "Protocolo ou código de acompanhamento não encontrado.");
    }

    return NextResponse.json({
      protocol: String(row.protocol),
      channel: String(row.channel),
      manifestationType: String(row.manifestation_type),
      municipality: String(row.municipality ?? ""),
      subject: String(row.subject),
      description: String(row.description),
      status: String(row.status),
      dueDate: String(row.due_date),
      responseText: String(row.response_text ?? ""),
      respondedBy: String(row.responded_by ?? ""),
      respondedAt: row.responded_at ? String(row.responded_at) : null,
      createdAt: String(row.created_at),
    });
  } catch (error) {
    return jsonError(error);
  }
}
