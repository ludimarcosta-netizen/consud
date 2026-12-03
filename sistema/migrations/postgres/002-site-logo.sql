CREATE TABLE IF NOT EXISTS site_logo (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  revision TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  content BYTEA NOT NULL
);
