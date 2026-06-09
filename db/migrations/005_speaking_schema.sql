-- Speaking engagements schema
-- Safe to run multiple times

CREATE TABLE IF NOT EXISTS speaking_engagements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title TEXT NOT NULL,
  event TEXT NOT NULL,
  event_type TEXT,
  date DATE,
  location TEXT,
  is_virtual BOOLEAN NOT NULL DEFAULT false,
  status TEXT,
  description TEXT NOT NULL,
  long_description TEXT[],
  audience TEXT,
  topics TEXT[],
  tags TEXT[],
  featured BOOLEAN NOT NULL DEFAULT false,
  access_type TEXT,
  event_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS speaking_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  speaking_id UUID NOT NULL REFERENCES speaking_engagements(id) ON DELETE CASCADE,
  media_type TEXT NOT NULL, -- image | video | audio | link
  url TEXT NOT NULL,
  title TEXT,
  thumbnail TEXT,
  duration INT,
  is_primary BOOLEAN NOT NULL DEFAULT false,
  file_size INT,
  file_type TEXT,
  position INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS speaking_engagements_set_updated_at ON speaking_engagements;
CREATE TRIGGER speaking_engagements_set_updated_at
BEFORE UPDATE ON speaking_engagements
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS speaking_media_set_updated_at ON speaking_media;
CREATE TRIGGER speaking_media_set_updated_at
BEFORE UPDATE ON speaking_media
FOR EACH ROW EXECUTE FUNCTION set_updated_at();