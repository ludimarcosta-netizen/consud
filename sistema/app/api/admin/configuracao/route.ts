import { randomUUID } from "node:crypto";
import { auditLog, checkOrigin, requireRole } from "@/lib/auth";
import { db, transaction } from "@/lib/db";
import { AppError, jsonError } from "@/lib/errors";
import { defaultLogo, logoMimeType, maxLogoBytes } from "@/lib/site-logo";

export async function PUT(request: Request) {
  try {
    checkOrigin(request);
    const actor = await requireRole(["admin"]);
    const reader = request.body?.getReader();
    if (!reader) throw new AppError(400, "Selecione um arquivo de imagem.");
    const chunks: Uint8Array[] = [];
    let size = 0;
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > maxLogoBytes) {
          await reader.cancel();
          throw new AppError(413, "O logo deve ter até 1 MB.");
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
    const content = Buffer.concat(chunks, size);
    const mimeType = logoMimeType(content);
    const revision = randomUUID();
    await transaction(async () => {
      await db().prepare(
        `INSERT INTO site_logo(id, revision, mime_type, content) VALUES(1, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET revision = excluded.revision,
         mime_type = excluded.mime_type, content = excluded.content`,
      ).run(revision, mimeType, content);
      await auditLog(actor.id, actor.name, "site.logo.update", "site", "logo");
    });
    return Response.json({ logoUrl: `/api/logo?v=${revision}` });
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    checkOrigin(request);
    const actor = await requireRole(["admin"]);
    await transaction(async () => {
      await db().prepare("DELETE FROM site_logo WHERE id = 1").run();
      await auditLog(actor.id, actor.name, "site.logo.reset", "site", "logo");
    });
    return Response.json({ logoUrl: defaultLogo });
  } catch (error) {
    return jsonError(error);
  }
}
