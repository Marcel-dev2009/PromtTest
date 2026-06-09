-- 012_tta_schema.sql
-- The Tech Advantage (TTA) schema for Neon Postgres

DO $$
BEGIN
  -- Courses catalog
  IF NOT EXISTS (
    SELECT 1 FROM pg_tables WHERE schemaname='public' AND tablename='tta_courses'
  ) THEN
    CREATE TABLE tta_courses (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT NOT NULL,
      category TEXT,
      level TEXT, -- Beginner | Intermediate | Advanced
      age_min INT DEFAULT 7,
      age_max INT DEFAULT 18,
      free_url TEXT,
      paid_url TEXT,
      description TEXT,
      tags TEXT[],
      is_active BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  END IF;

  -- Partners logos
  IF NOT EXISTS (
    SELECT 1 FROM pg_tables WHERE schemaname='public' AND tablename='tta_partners'
  ) THEN
    CREATE TABLE tta_partners (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      logo_url TEXT NOT NULL,
      website_url TEXT,
      position INT NOT NULL DEFAULT 0,
      is_active BOOLEAN NOT NULL DEFAULT true,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  END IF;

  -- Visitors / waitlist
  IF NOT EXISTS (
    SELECT 1 FROM pg_tables WHERE schemaname='public' AND tablename='tta_visitors'
  ) THEN
    CREATE TABLE tta_visitors (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT,
      phone TEXT,
      heard_about TEXT,
      has_card BOOLEAN,
      age INT,
      guardian_name TEXT,
      guardian_phone TEXT,
      notes TEXT,
      visits_count INT NOT NULL DEFAULT 1,
      last_visit TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  END IF;

  -- Settings: launch and video
  IF NOT EXISTS (
    SELECT 1 FROM pg_tables WHERE schemaname='public' AND tablename='tta_settings'
  ) THEN
    CREATE TABLE tta_settings (
      id INT PRIMARY KEY DEFAULT 1,
      launch_date TIMESTAMPTZ,
      welcome_video_url TEXT,
      hero_copy TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    INSERT INTO tta_settings (id, launch_date, welcome_video_url, hero_copy) VALUES (1, NULL, NULL, NULL)
    ON CONFLICT (id) DO NOTHING;
  END IF;
END $$;

-- Update triggers
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_proc WHERE proname='set_updated_at') THEN
    DROP TRIGGER IF EXISTS tta_courses_set_updated_at ON tta_courses;
    CREATE TRIGGER tta_courses_set_updated_at BEFORE UPDATE ON tta_courses FOR EACH ROW EXECUTE FUNCTION set_updated_at();

    DROP TRIGGER IF EXISTS tta_partners_set_updated_at ON tta_partners;
    CREATE TRIGGER tta_partners_set_updated_at BEFORE UPDATE ON tta_partners FOR EACH ROW EXECUTE FUNCTION set_updated_at();

    DROP TRIGGER IF EXISTS tta_settings_set_updated_at ON tta_settings;
    CREATE TRIGGER tta_settings_set_updated_at BEFORE UPDATE ON tta_settings FOR EACH ROW EXECUTE FUNCTION set_updated_at();
  END IF;
END $$;