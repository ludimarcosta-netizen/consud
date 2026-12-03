import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, requireRole, requireUser } from "@/lib/auth";
import { newsInputSchema } from "@/lib/domain";
import { AppError, jsonError } from "@/lib/errors";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    checkOrigin(request);
    const user = await requireUser();
    const { id } = await context.params;
    const existing = await db().prepare("SELECT * FROM news_articles WHERE id = ?").get(id);
    if (!existing) throw new AppError(404, "Notícia não encontrada.");

    const input = newsInputSchema.parse(await request.json());
    const status = user.role === "editor" && input.status === "publicado" ? "revisao" : input.status;
    const now = new Date().toISOString();
    const publishedAt =
      status === "publicado" ? String(existing.published_at || now) : existing.published_at;

    await db()
      .prepare(
        `UPDATE news_articles
         SET title = ?, summary = ?, content = ?, category = ?, image_url = ?, image_alt = ?, featured = ?, status = ?, published_at = ?, updated_at = ?
         WHERE id = ?`,
      )
      .run(
        input.title,
        input.summary,
        input.content,
        input.category,
        input.imageUrl,
        input.imageAlt,
        input.featured ? 1 : 0,
        status,
        publishedAt,
        now,
        id,
      );

    await auditLog(user.id, user.name, "news.update", "news_article", id, {
      title: input.title,
      status,
    });

    return NextResponse.json({ ok: true, status });
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    checkOrigin(request);
    const user = await requireRole(["admin", "revisor"]);
    const { id } = await context.params;
    const existing = await db().prepare("SELECT title FROM news_articles WHERE id = ?").get(id);
    if (!existing) throw new AppError(404, "Notícia não encontrada.");

    await db().prepare("DELETE FROM news_articles WHERE id = ?").run(id);
    await auditLog(user.id, user.name, "news.delete", "news_article", id, {
      title: String(existing.title),
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
