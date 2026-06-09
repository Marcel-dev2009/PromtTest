-- Add image_public_id column to project_gallery if missing
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='project_gallery' AND column_name='image_public_id'
  ) THEN
    ALTER TABLE project_gallery ADD COLUMN image_public_id TEXT;
  END IF;
END$$;
