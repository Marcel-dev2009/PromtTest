-- Repair missing project columns (showcase_featured) and gallery position
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='projects' AND column_name='showcase_featured'
  ) THEN
    ALTER TABLE projects ADD COLUMN showcase_featured BOOLEAN NOT NULL DEFAULT false;
  END IF;
END$$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='projects' AND column_name='featured'
  ) THEN
    ALTER TABLE projects ADD COLUMN featured BOOLEAN NOT NULL DEFAULT false;
  END IF;
END$$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='project_gallery' AND column_name='position'
  ) THEN
    ALTER TABLE project_gallery ADD COLUMN position INT NOT NULL DEFAULT 0;
  END IF;
END$$;
