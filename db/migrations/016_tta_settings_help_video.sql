-- 016_tta_settings_help_video.sql
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='tta_settings' AND column_name='help_video_url'
  ) THEN
    ALTER TABLE tta_settings ADD COLUMN help_video_url TEXT;
  END IF;
END $$;
