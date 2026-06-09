-- 011_speaking_extended.sql
-- Adds markdown-capable fields to speaking_engagements if missing
DO $$
BEGIN
  -- brief_description: shorter teaser for cards
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='speaking_engagements' AND column_name='brief_description'
  ) THEN
    ALTER TABLE speaking_engagements ADD COLUMN brief_description text;
  END IF;

  -- full_markdown: consolidated detailed body (replaces long_description array usage eventually)
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='speaking_engagements' AND column_name='full_markdown'
  ) THEN
    ALTER TABLE speaking_engagements ADD COLUMN full_markdown text;
  END IF;

  -- overview_markdown: optional extended overview / case study section
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='speaking_engagements' AND column_name='overview_markdown'
  ) THEN
    ALTER TABLE speaking_engagements ADD COLUMN overview_markdown text;
  END IF;

  -- featured_writeup: curated snippet for featured sections
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns WHERE table_name='speaking_engagements' AND column_name='featured_writeup'
  ) THEN
    ALTER TABLE speaking_engagements ADD COLUMN featured_writeup text;
  END IF;
END $$;

-- Optional future consolidation note:
-- long_description TEXT[] can be deprecated after migrating existing data into full_markdown.