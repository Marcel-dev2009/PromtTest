-- 009_enable_music.sql
-- Adds enable_music flag to site_settings if missing
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'site_settings' AND column_name = 'enable_music'
  ) THEN
    ALTER TABLE site_settings ADD COLUMN enable_music boolean DEFAULT true;
  END IF;
END $$;
