-- 002_init_site_content.sql
-- Dynamic website branding, hero settings, About Us, and Contact & Support

CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  brand_name VARCHAR(120) NOT NULL,
  brand_sub VARCHAR(120) NOT NULL,
  full_name VARCHAR(180) NOT NULL,
  tagline VARCHAR(240) NOT NULL,
  motto VARCHAR(160) NOT NULL,
  logo_url TEXT DEFAULT '',
  hero_eyebrow VARCHAR(160) NOT NULL,
  hero_title_line1 VARCHAR(180) NOT NULL,
  hero_title_line2 VARCHAR(180) NOT NULL,
  hero_subtitle VARCHAR(320) NOT NULL,
  hero_image_url TEXT DEFAULT '',
  last_published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS about_content (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  eyebrow VARCHAR(120) NOT NULL,
  heading_line1 VARCHAR(180) NOT NULL,
  heading_line2 VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  mission TEXT DEFAULT '',
  vision TEXT DEFAULT '',
  promise VARCHAR(260) NOT NULL,
  image_url TEXT DEFAULT '',
  image_alt VARCHAR(240) DEFAULT '',
  updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_info (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  phone VARCHAR(40) NOT NULL,
  email VARCHAR(180) NOT NULL,
  location VARCHAR(240) NOT NULL,
  address TEXT DEFAULT '',
  map_embed_url TEXT DEFAULT '',
  social_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
