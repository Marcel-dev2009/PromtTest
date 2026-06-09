-- Migration: Add featured_media column to tta_settings
-- This migration adds the featured_media column to support multiple media platforms
-- It handles both cases: new column creation or renaming from instagram_posts

DO $$
BEGIN
  -- Check if instagram_posts column exists
  IF EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='tta_settings' AND column_name='instagram_posts'
  ) THEN
    -- Rename the existing column
    ALTER TABLE tta_settings RENAME COLUMN instagram_posts TO featured_media;
    RAISE NOTICE 'Renamed instagram_posts to featured_media';
  ELSIF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema='public' AND table_name='tta_settings' AND column_name='featured_media'
  ) THEN
    -- Create the column if neither exists
    ALTER TABLE tta_settings ADD COLUMN featured_media JSONB DEFAULT '[]'::jsonb;
    RAISE NOTICE 'Created featured_media column';
  ELSE
    RAISE NOTICE 'featured_media column already exists';
  END IF;
END $$;

-- Add comment to document the column's purpose
COMMENT ON COLUMN tta_settings.featured_media IS 'JSONB array of featured media items from various platforms (Instagram, Facebook, Medium, TV, YouTube, Twitter, LinkedIn, Other). Each item has: {id, type, title, url, thumbnail, description?}';
