-- 015_tta_visitors_email_school.sql
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='tta_visitors' AND column_name='email'
  ) THEN
    ALTER TABLE tta_visitors ADD COLUMN email TEXT;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='tta_visitors' AND column_name='school'
  ) THEN
    ALTER TABLE tta_visitors ADD COLUMN school TEXT;
  END IF;
END $$;
