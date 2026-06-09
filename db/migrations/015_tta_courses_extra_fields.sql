-- 015_tta_courses_extra_fields.sql
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='tta_courses' AND column_name='thumbnail'
  ) THEN
    ALTER TABLE tta_courses ADD COLUMN thumbnail TEXT;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='tta_courses' AND column_name='provider'
  ) THEN
    ALTER TABLE tta_courses ADD COLUMN provider TEXT;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='tta_courses' AND column_name='duration'
  ) THEN
    ALTER TABLE tta_courses ADD COLUMN duration TEXT;
  END IF;
END $$;
