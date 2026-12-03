import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, requireUser } from "@/lib/auth";
import { newsInputSchema } from "@/lib/domain";
import { slugify } from "@/lib/format";
import { listNewsArticles } from "@/lib/queries";
import { jsonError } from "@/lib/errors";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await requireUser();
    const url = new URL(request.url);
    const q = url.searchParams.get("q") || undefined;
    const data = await listNewsArticles({ includeUnpublished: true, q, limit: 100 });
    return NextResponse.json(data);
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const user = await requireUser();
    const input = newsInputSchema.parse(await request.json());

    const status = user.role === "editor" && input.status === "publicado" ? "revisao" : input.status;
    const baseSlug = input.slug || slugify(input.title) || `noticia-${Date.now()}`;
    const existingSlug = await db().prepare("SELECT id FROM news_articles WHERE slug = ?").get(baseSlug);
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const id = randomUUID();
    const now = new Date().toISOString();
    const publishedAt = status === "publicado" ? now : null;

    await db()
      .prepare(
        `INSERT INTO news_articles
         (id, slug, title, summary, content, category, image_url, image_alt, featured, status, author_id, published_at, created_at, updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .run(
        id,
        slug,
        input.title,
        input.summary,
        input.content,
        input.category,
        input.imageUrl,
        input.imageAlt,
        input.featured ? 1 : 0,
        status,
        user.id,
        publishedAt,
        now,
        now,
      );

    await auditLog(user.id, user.name, "news.create", "news_article", id, {
      title: input.title,
      status,
    });

    return NextResponse.json({ id, slug, status }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
