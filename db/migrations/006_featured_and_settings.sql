-- Migration: add is_featured columns & site_settings table
-- Safe, idempotent alterations

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='recognitions' AND column_name='is_featured'
  ) THEN
    ALTER TABLE recognitions ADD COLUMN is_featured BOOLEAN NOT NULL DEFAULT false;
  END IF;
END$$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='speaking_engagements' AND column_name='featured'
  ) THEN
    ALTER TABLE speaking_engagements ADD COLUMN featured BOOLEAN NOT NULL DEFAULT false;
  END IF;
END$$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='projects' AND column_name='is_featured'
  ) THEN
    ALTER TABLE projects ADD COLUMN is_featured BOOLEAN NOT NULL DEFAULT false;
  END IF;
END$$;

-- Site settings singleton table
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_title TEXT,
  tagline TEXT,
  background_music_url TEXT,
  background_music_public_id TEXT,
  music_volume NUMERIC NOT NULL DEFAULT 0.05,
  music_autoplay BOOLEAN NOT NULL DEFAULT true,
  music_loop BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS site_settings_set_updated_at ON site_settings;
CREATE TRIGGER site_settings_set_updated_at
BEFORE UPDATE ON site_settings
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Ensure one row exists
INSERT INTO site_settings (site_title, tagline)
SELECT 'My Site', 'Welcome' WHERE NOT EXISTS (SELECT 1 FROM site_settings);
