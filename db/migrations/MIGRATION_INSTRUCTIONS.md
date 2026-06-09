# Featured Media Migration Instructions

## Migration: Add `featured_media` column to tta_settings

This migration adds the `featured_media` column to support multiple media platforms (Instagram, Facebook, Medium, TV, YouTube, Twitter, LinkedIn, Other).

**The migration handles both scenarios:**
- If `instagram_posts` column exists → Renames it to `featured_media`
- If neither column exists → Creates `featured_media` column
- If `featured_media` already exists → Does nothing

## Option 1: Run via SQL file (Recommended)

If you have direct database access via `psql` or Neon dashboard:

```bash
psql $DATABASE_URL -f db/migrations/018_rename_instagram_to_featured_media.sql
```

Or copy/paste the SQL into your Neon SQL Editor.

## Option 2: Run via Node script

Make sure your `DATABASE_URL` environment variable is set, then run:

```bash
npx tsx scripts/run-migration.ts
```

## Option 3: Manual SQL execution (Copy & Paste)

Connect to your Neon database and run:

```sql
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

COMMENT ON COLUMN tta_settings.featured_media IS 'JSONB array of featured media items from various platforms (Instagram, Facebook, Medium, TV, YouTube, Twitter, LinkedIn, Other). Each item has: {id, type, title, url, thumbnail, description?}';
```

## Verification

After running the migration, verify the column was renamed:

```sql
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'tta_settings' 
AND column_name = 'featured_media';
```

## What Changed

- **Column name**: `instagram_posts` → `featured_media`
- **Data structure**: Remains JSONB array, but now supports multiple platform types
- **Platform types**: instagram, facebook, medium, tv, youtube, twitter, linkedin, other
- **Item structure**: `{id, type, title, url, thumbnail, description?}`

## Code Changes Already Applied

✅ Admin UI updated to use `featured_media`
✅ API route updated (`/api/tta/settings`)
✅ Welcome hero component updated
✅ Page client component updated
✅ All TypeScript types updated

## Next Steps

1. Run the migration using one of the options above
2. The system will automatically work with the new `featured_media` column
3. Add media items from various platforms using the admin interface
4. Each media item will open in a new tab when clicked on the welcome page
