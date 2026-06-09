-- Phase 1 schema: recognitions + media assets + base taxonomy
-- Using Neon Postgres (DATABASE_URL)
-- Enable UUID generation function
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  public_id TEXT NOT NULL,
  url TEXT NOT NULL,
  format TEXT,
  width INT,
  height INT,
  bytes INT,
  alt TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS recognitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('award','certification','press')),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  year TEXT,
  date DATE,
  publication TEXT,
  image_url TEXT,
  image_public_id TEXT,
  description TEXT NOT NULL,
  long_description TEXT[],
  link TEXT,
  blog_post TEXT,
  verification_link TEXT,
  expiry_date DATE,
  excerpt TEXT[],
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT recognitions_slug_ck CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

-- Optional mapping table if we want galleries per recognition
CREATE TABLE IF NOT EXISTS recognition_gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recognition_id UUID NOT NULL REFERENCES recognitions(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  image_public_id TEXT,
  position INT NOT NULL DEFAULT 0
);

-- Trigger to update updated_at automatically
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS recognitions_set_updated_at ON recognitions;
CREATE TRIGGER recognitions_set_updated_at
BEFORE UPDATE ON recognitions
FOR EACH ROW EXECUTE FUNCTION set_updated_at();
