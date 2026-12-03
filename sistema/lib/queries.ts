import { db, type DbRow } from "./db";
import type { PublishStatus, RequestStatus, TransparencyModuleKey, UserRoleType } from "./domain";

export type TransparencyRecord = {
  id: string;
  module: TransparencyModuleKey;
  exerciseYear: number;
  referenceDate: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  statusLabel: string;
  amountPlanned: number;
  amountExecuted: number;
  documentUrl: string;
  metadata: Record<string, string>;
  publishStatus: PublishStatus;
  authorId: string;
  createdAt: string;
  updatedAt: string;
};

export type NewsArticle = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
  status: PublishStatus;
  authorId: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type MunicipalityItem = {
  id: string;
  name: string;
  ibgeCode: string;
  mayorName: string;
  ratificationLaw: string;
  population: number;
  healthRegion: string;
  annualRateio: number;
  status: "ativo" | "em_adesao" | "inativo";
  website: string;
  createdAt: string;
  updatedAt: string;
};

export type InstitutionalItem = {
  id: string;
  section: "estrutura" | "lgpd" | "faq";
  title: string;
  subtitle: string;
  content: string;
  contactName: string;
  contactRole: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  schedule: string;
  sortOrder: number;
  active: boolean;
  updatedAt: string;
};

export type ServiceRequestItem = {
  id: string;
  protocol: string;
  trackingCode: string;
  channel: "esic" | "ouvidoria";
  manifestationType: string;
  anonymous: boolean;
  requesterName: string;
  requesterEmail: string;
  requesterPhone: string;
  municipality: string;
  subject: string;
  description: string;
  status: RequestStatus;
  dueDate: string;
  responseText: string;
  respondedBy: string;
  respondedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AuditItem = {
  id: string;
  actorId: string;
  actorName: string;
  action: string;
  entityType: string;
  entityId: string;
  detailsJson: string;
  createdAt: string;
};

function parseMetadata(raw: unknown): Record<string, string> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(String(raw));
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return Object.fromEntries(
        Object.entries(parsed).map(([k, v]) => [k, String(v ?? "")]),
      );
    }
  } catch {
    // ignore malformed json
  }
  return {};
}

export function mapTransparencyRecord(row: DbRow): TransparencyRecord {
  return {
    id: String(row.id),
    module: row.module as TransparencyModuleKey,
    exerciseYear: Number(row.exercise_year),
    referenceDate: String(row.reference_date),
    code: String(row.code),
    title: String(row.title),
    subtitle: String(row.subtitle ?? ""),
    category: String(row.category),
    statusLabel: String(row.status_label ?? ""),
    amountPlanned: Number(row.amount_planned ?? 0),
    amountExecuted: Number(row.amount_executed ?? 0),
    documentUrl: String(row.document_url ?? ""),
    metadata: parseMetadata(row.metadata_json),
    publishStatus: row.publish_status as PublishStatus,
    authorId: String(row.author_id ?? ""),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export function mapNewsArticle(row: DbRow): NewsArticle {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    summary: String(row.summary),
    content: String(row.content),
    category: String(row.category),
    imageUrl: String(row.image_url ?? ""),
    imageAlt: String(row.image_alt ?? ""),
    featured: Number(row.featured) === 1,
    status: row.status as PublishStatus,
    authorId: String(row.author_id ?? ""),
    publishedAt: row.published_at ? String(row.published_at) : null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export function mapMunicipality(row: DbRow): MunicipalityItem {
  return {
    id: String(row.id),
    name: String(row.name),
    ibgeCode: String(row.ibge_code),
    mayorName: String(row.mayor_name),
    ratificationLaw: String(row.ratification_law),
    population: Number(row.population ?? 0),
    healthRegion: String(row.health_region ?? "Sudoeste Goiano"),
    annualRateio: Number(row.annual_rateio ?? 0),
    status: row.status as MunicipalityItem["status"],
    website: String(row.website ?? ""),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export function mapInstitutional(row: DbRow): InstitutionalItem {
  return {
    id: String(row.id),
    section: row.section as InstitutionalItem["section"],
    title: String(row.title),
    subtitle: String(row.subtitle ?? ""),
    content: String(row.content ?? ""),
    contactName: String(row.contact_name ?? ""),
    contactRole: String(row.contact_role ?? ""),
    contactEmail: String(row.contact_email ?? ""),
    contactPhone: String(row.contact_phone ?? ""),
    address: String(row.address ?? ""),
    schedule: String(row.schedule ?? ""),
    sortOrder: Number(row.sort_order ?? 0),
    active: Number(row.active) === 1,
    updatedAt: String(row.updated_at),
  };
}

export function mapServiceRequest(row: DbRow): ServiceRequestItem {
  return {
    id: String(row.id),
    protocol: String(row.protocol),
    trackingCode: String(row.tracking_code),
    channel: row.channel as "esic" | "ouvidoria",
    manifestationType: String(row.manifestation_type),
    anonymous: Number(row.anonymous) === 1,
    requesterName: String(row.requester_name ?? ""),
    requesterEmail: String(row.requester_email ?? ""),
    requesterPhone: String(row.requester_phone ?? ""),
    municipality: String(row.municipality ?? ""),
    subject: String(row.subject),
    description: String(row.description),
    status: row.status as RequestStatus,
    dueDate: String(row.due_date),
    responseText: String(row.response_text ?? ""),
    respondedBy: String(row.responded_by ?? ""),
    respondedAt: row.responded_at ? String(row.responded_at) : null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function queryTransparencyRecords(options: {
  module: TransparencyModuleKey;
  year?: number | null;
  category?: string;
  statusLabel?: string;
  q?: string;
  includeUnpublished?: boolean;
  limit?: number;
  offset?: number;
}) {
  const conditions = ["module = ?"];
  const params: unknown[] = [options.module];

  if (!options.includeUnpublished) {
    conditions.push("publish_status = 'publicado'");
  }
  if (options.year && Number.isInteger(options.year)) {
    conditions.push("exercise_year = ?");
    params.push(options.year);
  }
  if (options.category?.trim()) {
    conditions.push("category = ?");
    params.push(options.category.trim());
  }
  if (options.statusLabel?.trim()) {
    conditions.push("status_label = ?");
    params.push(options.statusLabel.trim());
  }
  if (options.q?.trim()) {
    const term = `%${options.q.trim().toLowerCase()}%`;
    conditions.push(
      "(LOWER(code) LIKE ? OR LOWER(title) LIKE ? OR LOWER(subtitle) LIKE ? OR LOWER(category) LIKE ? OR LOWER(metadata_json) LIKE ?)",
    );
    params.push(term, term, term, term, term);
  }

  const where = conditions.join(" AND ");
  const limit = Math.min(Math.max(options.limit ?? 50, 1), 500);
  const offset = Math.max(options.offset ?? 0, 0);

  const [rows, summaryRow, yearsRows, categoryRows] = await Promise.all([
    db()
      .prepare(
        `SELECT * FROM transparency_records
         WHERE ${where}
         ORDER BY exercise_year DESC, reference_date DESC, code DESC
         LIMIT ? OFFSET ?`,
      )
      .all(...params, limit, offset),
    db()
      .prepare(
        `SELECT COUNT(*) AS total,
                COALESCE(SUM(amount_planned), 0) AS total_planned,
                COALESCE(SUM(amount_executed), 0) AS total_executed
         FROM transparency_records
         WHERE ${where}`,
      )
      .get(...params),
    db()
      .prepare(
        `SELECT DISTINCT exercise_year FROM transparency_records
         WHERE module = ? ${options.includeUnpublished ? "" : "AND publish_status = 'publicado'"}
         ORDER BY exercise_year DESC`,
      )
      .all(options.module),
    db()
      .prepare(
        `SELECT DISTINCT category FROM transparency_records
         WHERE module = ? ${options.includeUnpublished ? "" : "AND publish_status = 'publicado'"}
         ORDER BY category ASC`,
      )
      .all(options.module),
  ]);

  return {
    items: rows.map(mapTransparencyRecord),
    total: Number(summaryRow?.total ?? 0),
    totalPlanned: Number(summaryRow?.total_planned ?? 0),
    totalExecuted: Number(summaryRow?.total_executed ?? 0),
    availableYears: yearsRows.map((r) => Number(r.exercise_year)),
    availableCategories: categoryRows.map((r) => String(r.category)),
  };
}

export async function listNewsArticles(options: {
  includeUnpublished?: boolean;
  category?: string;
  q?: string;
  limit?: number;
  offset?: number;
} = {}) {
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (!options.includeUnpublished) {
    conditions.push("status = 'publicado'");
  }
  if (options.category?.trim()) {
    conditions.push("category = ?");
    params.push(options.category.trim());
  }
  if (options.q?.trim()) {
    const term = `%${options.q.trim().toLowerCase()}%`;
    conditions.push("(LOWER(title) LIKE ? OR LOWER(summary) LIKE ? OR LOWER(content) LIKE ?)");
    params.push(term, term, term);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const limit = Math.min(Math.max(options.limit ?? 30, 1), 200);
  const offset = Math.max(options.offset ?? 0, 0);

  const [rows, countRow] = await Promise.all([
    db()
      .prepare(
        `SELECT * FROM news_articles
         ${where}
         ORDER BY featured DESC, COALESCE(published_at, created_at) DESC
         LIMIT ? OFFSET ?`,
      )
      .all(...params, limit, offset),
    db()
      .prepare(`SELECT COUNT(*) AS total FROM news_articles ${where}`)
      .get(...params),
  ]);

  return {
    items: rows.map(mapNewsArticle),
    total: Number(countRow?.total ?? 0),
  };
}

export async function getNewsBySlug(slug: string, includeUnpublished = false) {
  const row = await db()
    .prepare(
      `SELECT * FROM news_articles WHERE slug = ? ${includeUnpublished ? "" : "AND status = 'publicado'"}`,
    )
    .get(slug);
  return row ? mapNewsArticle(row) : null;
}

export async function listMunicipalities(includeInactive = false) {
  const rows = await db()
    .prepare(
      `SELECT * FROM municipalities
       ${includeInactive ? "" : "WHERE status != 'inativo'"}
       ORDER BY name ASC`,
    )
    .all();
  return rows.map(mapMunicipality);
}

export async function listInstitutionalItems(
  section?: "estrutura" | "lgpd" | "faq",
  includeInactive = false,
) {
  const conditions: string[] = [];
  const params: unknown[] = [];
  if (section) {
    conditions.push("section = ?");
    params.push(section);
  }
  if (!includeInactive) {
    conditions.push("active = 1");
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const rows = await db()
    .prepare(`SELECT * FROM institutional_items ${where} ORDER BY sort_order ASC, title ASC`)
    .all(...params);
  return rows.map(mapInstitutional);
}

export async function listServiceRequests(options: {
  channel?: "esic" | "ouvidoria";
  status?: RequestStatus;
  q?: string;
  limit?: number;
} = {}) {
  const conditions: string[] = [];
  const params: unknown[] = [];
  if (options.channel) {
    conditions.push("channel = ?");
    params.push(options.channel);
  }
  if (options.status) {
    conditions.push("status = ?");
    params.push(options.status);
  }
  if (options.q?.trim()) {
    const term = `%${options.q.trim().toLowerCase()}%`;
    conditions.push(
      "(LOWER(protocol) LIKE ? OR LOWER(subject) LIKE ? OR LOWER(requester_name) LIKE ? OR LOWER(municipality) LIKE ?)",
    );
    params.push(term, term, term, term);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const limit = Math.min(Math.max(options.limit ?? 100, 1), 300);
  const rows = await db()
    .prepare(`SELECT * FROM service_requests ${where} ORDER BY created_at DESC LIMIT ?`)
    .all(...params, limit);
  return rows.map(mapServiceRequest);
}

export async function getAtendimentoStats() {
  const [byChannel, byStatus, byType] = await Promise.all([
    db()
      .prepare(
        `SELECT channel,
                COUNT(*) AS total,
                SUM(CASE WHEN status IN ('respondido','encerrado') THEN 1 ELSE 0 END) AS resolved,
                SUM(CASE WHEN status IN ('aberto','em_analise','prorrogado') THEN 1 ELSE 0 END) AS pending
         FROM service_requests
         GROUP BY channel`,
      )
      .all(),
    db()
      .prepare("SELECT status, COUNT(*) AS total FROM service_requests GROUP BY status")
      .all(),
    db()
      .prepare(
        "SELECT manifestation_type, COUNT(*) AS total FROM service_requests GROUP BY manifestation_type ORDER BY total DESC",
      )
      .all(),
  ]);

  return {
    byChannel: byChannel.map((r) => ({
      channel: String(r.channel) as "esic" | "ouvidoria",
      total: Number(r.total ?? 0),
      resolved: Number(r.resolved ?? 0),
      pending: Number(r.pending ?? 0),
    })),
    byStatus: byStatus.map((r) => ({
      status: String(r.status) as RequestStatus,
      total: Number(r.total ?? 0),
    })),
    byType: byType.map((r) => ({
      type: String(r.manifestation_type),
      total: Number(r.total ?? 0),
    })),
  };
}

export async function listStaffUsers() {
  const rows = await db()
    .prepare("SELECT id, name, email, role, active, created_at FROM users ORDER BY created_at ASC")
    .all();
  return rows.map((row) => ({
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    role: row.role as UserRoleType,
    active: Number(row.active) === 1,
    createdAt: String(row.created_at),
  }));
}

export async function listAuditLogs(limit = 100) {
  const rows = await db()
    .prepare("SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT ?")
    .all(Math.min(Math.max(limit, 1), 300));
  return rows.map((row) => ({
    id: String(row.id),
    actorId: String(row.actor_id),
    actorName: String(row.actor_name),
    action: String(row.action),
    entityType: String(row.entity_type),
    entityId: String(row.entity_id),
    detailsJson: String(row.details_json ?? "{}"),
    createdAt: String(row.created_at),
  })) satisfies AuditItem[];
}

export async function searchGlobalPortal(query: string) {
  const trimmed = query.trim();
  if (!trimmed) {
    return { transparency: [], news: [], municipalities: [], faq: [] };
  }
  const term = `%${trimmed.toLowerCase()}%`;
  const [transparencyRows, newsRows, muniRows, faqRows] = await Promise.all([
    db()
      .prepare(
        `SELECT * FROM transparency_records
         WHERE publish_status = 'publicado'
           AND (LOWER(code) LIKE ? OR LOWER(title) LIKE ? OR LOWER(subtitle) LIKE ? OR LOWER(category) LIKE ?)
         ORDER BY exercise_year DESC, reference_date DESC
         LIMIT 15`,
      )
      .all(term, term, term, term),
    db()
      .prepare(
        `SELECT * FROM news_articles
         WHERE status = 'publicado'
           AND (LOWER(title) LIKE ? OR LOWER(summary) LIKE ? OR LOWER(content) LIKE ?)
         ORDER BY COALESCE(published_at, created_at) DESC
         LIMIT 10`,
      )
      .all(term, term, term),
    db()
      .prepare(
        `SELECT * FROM municipalities
         WHERE status != 'inativo'
           AND (LOWER(name) LIKE ? OR LOWER(mayor_name) LIKE ? OR LOWER(ratification_law) LIKE ?)
         ORDER BY name ASC
         LIMIT 10`,
      )
      .all(term, term, term),
    db()
      .prepare(
        `SELECT * FROM institutional_items
         WHERE section = 'faq' AND active = 1
           AND (LOWER(title) LIKE ? OR LOWER(content) LIKE ?)
         ORDER BY sort_order ASC
         LIMIT 10`,
      )
      .all(term, term),
  ]);

  return {
    transparency: transparencyRows.map(mapTransparencyRecord),
    news: newsRows.map(mapNewsArticle),
    municipalities: muniRows.map(mapMunicipality),
    faq: faqRows.map(mapInstitutional),
  };
}
