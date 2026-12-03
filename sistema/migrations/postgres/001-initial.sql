CREATE TABLE IF NOT EXISTS migrations (version INTEGER PRIMARY KEY);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('admin', 'revisor', 'editor')),
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  reset_at BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  actor_id TEXT NOT NULL,
  actor_name TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  details_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS transparency_records (
  id TEXT PRIMARY KEY,
  module TEXT NOT NULL,
  exercise_year INTEGER NOT NULL,
  reference_date TEXT NOT NULL,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  status_label TEXT NOT NULL DEFAULT 'Publicado',
  amount_planned DOUBLE PRECISION NOT NULL DEFAULT 0,
  amount_executed DOUBLE PRECISION NOT NULL DEFAULT 0,
  document_url TEXT NOT NULL DEFAULT '',
  metadata_json TEXT NOT NULL DEFAULT '{}',
  publish_status TEXT NOT NULL DEFAULT 'publicado' CHECK(publish_status IN ('rascunho', 'revisao', 'publicado', 'arquivado')),
  author_id TEXT NOT NULL DEFAULT 'system',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_transp_module_pub ON transparency_records(module, publish_status, exercise_year DESC, reference_date DESC);
CREATE INDEX IF NOT EXISTS idx_transp_module_cat ON transparency_records(module, category);

CREATE TABLE IF NOT EXISTS news_articles (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT NOT NULL DEFAULT '',
  image_alt TEXT NOT NULL DEFAULT '',
  featured INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'publicado' CHECK(status IN ('rascunho', 'revisao', 'publicado', 'arquivado')),
  author_id TEXT NOT NULL DEFAULT 'system',
  published_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS municipalities (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  ibge_code TEXT NOT NULL,
  mayor_name TEXT NOT NULL,
  ratification_law TEXT NOT NULL,
  population INTEGER NOT NULL DEFAULT 0,
  health_region TEXT NOT NULL DEFAULT 'Sudoeste Goiano',
  annual_rateio DOUBLE PRECISION NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'ativo' CHECK(status IN ('ativo', 'em_adesao', 'inativo')),
  website TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS institutional_items (
  id TEXT PRIMARY KEY,
  section TEXT NOT NULL CHECK(section IN ('estrutura', 'lgpd', 'faq')),
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  contact_name TEXT NOT NULL DEFAULT '',
  contact_role TEXT NOT NULL DEFAULT '',
  contact_email TEXT NOT NULL DEFAULT '',
  contact_phone TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT '',
  schedule TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS service_requests (
  id TEXT PRIMARY KEY,
  protocol TEXT NOT NULL UNIQUE,
  tracking_code TEXT NOT NULL,
  channel TEXT NOT NULL CHECK(channel IN ('esic', 'ouvidoria')),
  manifestation_type TEXT NOT NULL,
  anonymous INTEGER NOT NULL DEFAULT 0,
  requester_name TEXT NOT NULL DEFAULT '',
  requester_email TEXT NOT NULL DEFAULT '',
  requester_phone TEXT NOT NULL DEFAULT '',
  municipality TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'aberto' CHECK(status IN ('aberto', 'em_analise', 'prorrogado', 'respondido', 'encerrado')),
  due_date TEXT NOT NULL,
  response_text TEXT NOT NULL DEFAULT '',
  responded_by TEXT NOT NULL DEFAULT '',
  responded_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_service_req_status ON service_requests(channel, status, created_at DESC);

INSERT INTO migrations(version) VALUES(1) ON CONFLICT DO NOTHING;
