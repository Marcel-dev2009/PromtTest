-- 010_projects_extended.sql
-- Adds overview_markdown and featured_writeup columns if missing
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='projects' AND column_name='overview_markdown'
  ) THEN
    ALTER TABLE projects ADD COLUMN overview_markdown text;
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='projects' AND column_name='featured_writeup'
  ) THEN
    ALTER TABLE projects ADD COLUMN featured_writeup text;
  END IF;
END $$;
