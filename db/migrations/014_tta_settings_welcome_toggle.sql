-- 014_tta_settings_welcome_toggle.sql
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='tta_settings' AND column_name='welcome_video_enabled'
  ) THEN
    ALTER TABLE tta_settings ADD COLUMN welcome_video_enabled BOOLEAN NOT NULL DEFAULT true;
  END IF;
END $$;
