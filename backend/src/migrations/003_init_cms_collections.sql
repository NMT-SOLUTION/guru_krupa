-- 003_init_cms_collections.sql
-- Dynamic CMS tables: Services, Leadership Team, Photo Gallery (up to 100), Valued Clients

CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(160) NOT NULL,
  description TEXT DEFAULT '',
  icon VARCHAR(40) NOT NULL DEFAULT 'truck',
  image_url TEXT DEFAULT '',
  image_alt VARCHAR(240) DEFAULT '',
  image_position VARCHAR(40) DEFAULT 'center center',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_services_sort ON services (sort_order, id);

CREATE TABLE IF NOT EXISTS team_members (
  id SERIAL PRIMARY KEY,
  name VARCHAR(140) NOT NULL,
  role VARCHAR(140) NOT NULL,
  qualification VARCHAR(200) DEFAULT '',
  bio TEXT DEFAULT '',
  photo_url TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_team_sort ON team_members (sort_order, id);

CREATE TABLE IF NOT EXISTS gallery_items (
  id SERIAL PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  alt_text VARCHAR(240) NOT NULL,
  category VARCHAR(80) DEFAULT 'General',
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gallery_sort ON gallery_items (sort_order, id);

CREATE TABLE IF NOT EXISTS valued_clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(140) NOT NULL,
  preset_key VARCHAR(60) DEFAULT '',
  logo_url TEXT DEFAULT '',
  website_url TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_clients_sort ON valued_clients (sort_order, id);
