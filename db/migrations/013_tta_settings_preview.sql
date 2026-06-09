-- 013_tta_settings_preview.sql
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='tta_settings' AND column_name='preview_enabled'
  ) THEN
    ALTER TABLE tta_settings ADD COLUMN preview_enabled BOOLEAN NOT NULL DEFAULT false;
  END IF;
END $$;
