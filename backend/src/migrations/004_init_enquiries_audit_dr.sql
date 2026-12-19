-- 004_init_enquiries_audit_dr.sql
-- Enquiries with privacy consent & retention, Security Audit Logs, Backup & DR Registry

CREATE TABLE IF NOT EXISTS enquiries (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(140) NOT NULL,
  phone_encrypted TEXT NOT NULL,
  phone_hash VARCHAR(128) NOT NULL,
  email_encrypted TEXT DEFAULT '',
  email_hash VARCHAR(128) DEFAULT '',
  service_name VARCHAR(160) NOT NULL,
  message_encrypted TEXT DEFAULT '',
  status VARCHAR(32) NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'in_progress', 'replied', 'archived')),
  internal_notes TEXT DEFAULT '',
  consent_given BOOLEAN NOT NULL DEFAULT TRUE,
  consent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  retention_until TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '365 days'),
  is_anonymized BOOLEAN NOT NULL DEFAULT FALSE,
  source_ip VARCHAR(64) DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries (status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_email_hash ON enquiries (email_hash);
CREATE INDEX IF NOT EXISTS idx_enquiries_phone_hash ON enquiries (phone_hash);

CREATE TABLE IF NOT EXISTS audit_logs (
  id SERIAL PRIMARY KEY,
  actor_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actor_email VARCHAR(180) DEFAULT 'anonymous',
  actor_role VARCHAR(32) DEFAULT 'public',
  action VARCHAR(100) NOT NULL,
  resource VARCHAR(80) NOT NULL,
  resource_id VARCHAR(64) DEFAULT '',
  severity VARCHAR(20) NOT NULL DEFAULT 'info'
    CHECK (severity IN ('info', 'warning', 'critical')),
  ip_address VARCHAR(64) DEFAULT '',
  user_agent VARCHAR(255) DEFAULT '',
  request_id VARCHAR(64) DEFAULT '',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs (action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_severity ON audit_logs (severity);

CREATE TABLE IF NOT EXISTS backup_records (
  id SERIAL PRIMARY KEY,
  file_name VARCHAR(200) NOT NULL UNIQUE,
  checksum_sha256 VARCHAR(128) NOT NULL,
  size_bytes BIGINT NOT NULL DEFAULT 0,
  tables_included JSONB NOT NULL DEFAULT '[]'::jsonb,
  status VARCHAR(32) NOT NULL DEFAULT 'completed'
    CHECK (status IN ('completed', 'restored', 'failed')),
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
