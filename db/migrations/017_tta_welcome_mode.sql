-- 017_tta_welcome_mode.sql
-- Add welcome_mode, hero_image_url, and instagram_posts to tta_settings

DO $$
BEGIN
  -- Add welcome_mode column (video or image)
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='tta_settings' AND column_name='welcome_mode'
  ) THEN
    ALTER TABLE tta_settings ADD COLUMN welcome_mode TEXT DEFAULT 'video';
  END IF;

  -- Add hero_image_url for image hero mode
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='tta_settings' AND column_name='hero_image_url'
  ) THEN
    ALTER TABLE tta_settings ADD COLUMN hero_image_url TEXT;
  END IF;

  -- Add instagram_posts JSON array for featured reels
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='tta_settings' AND column_name='instagram_posts'
  ) THEN
    ALTER TABLE tta_settings ADD COLUMN instagram_posts JSONB DEFAULT '[]'::jsonb;
  END IF;
END $$;
