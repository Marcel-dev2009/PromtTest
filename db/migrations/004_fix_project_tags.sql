-- Fix project_tags schema for missing 'name' column
-- Safe to run multiple times

-- Add column if missing
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='project_tags' AND column_name='name'
  ) THEN
    ALTER TABLE project_tags ADD COLUMN name TEXT;
  END IF;
END$$;

-- Ensure NOT NULL if possible (skip if existing nulls)
-- You can clean data then set NOT NULL later if needed

-- Create unique index on name if not exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes WHERE tablename='project_tags' AND indexname='project_tags_name_key'
  ) THEN
    CREATE UNIQUE INDEX project_tags_name_key ON project_tags (name);
  END IF;
END$$;

-- Optional: set NOT NULL if all rows have names
-- ALTER TABLE project_tags ALTER COLUMN name SET NOT NULL;
