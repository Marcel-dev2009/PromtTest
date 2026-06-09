-- 016_tta_categories.sql
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_tables WHERE schemaname='public' AND tablename='tta_categories'
  ) THEN
    CREATE TABLE tta_categories (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name TEXT NOT NULL UNIQUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    INSERT INTO tta_categories (name) VALUES ('Programming'), ('Web Development'), ('Design'), ('Robotics'), ('Game Development')
    ON CONFLICT DO NOTHING;
  END IF;
END $$;
