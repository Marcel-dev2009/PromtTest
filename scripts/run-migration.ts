import dotenv from "dotenv";
dotenv.config({path: '.env.local'})
import { db } from "@/lib/db"
async function runMigration() {

  try {
    console.log('Running migration: Add/Rename featured_media column...')

    const checkResult = await db.query(`
      SELECT column_name 
      FROM information_schema.columns 
      WHERE table_schema = 'public' 
        AND table_name = 'tta_settings' 
        AND column_name IN ('instagram_posts', 'featured_media')
    `)

    const hasInstagramPosts = checkResult.rows.some(r => r.column_name === 'instagram_posts')
    const hasFeaturedMedia = checkResult.rows.some(r => r.column_name === 'featured_media')

    if (hasInstagramPosts) {
      await db.query(`ALTER TABLE tta_settings RENAME COLUMN instagram_posts TO featured_media`)
      console.log('✅ Renamed instagram_posts to featured_media')
    } else if (!hasFeaturedMedia) {
      await db.query(`ALTER TABLE tta_settings ADD COLUMN featured_media JSONB DEFAULT '[]'::jsonb`)
      console.log('✅ Created featured_media column')
    } else {
      console.log('✅ featured_media column already exists')
    }

    await db.query(`
      COMMENT ON COLUMN tta_settings.featured_media IS 
      'JSONB array of featured media items (Instagram, Facebook, Medium, TV, YouTube, Twitter, LinkedIn, Other). Each item: {id, type, title, url, thumbnail, description?}'
    `)

    console.log('✅ Comment added successfully!')
    console.log('✅ Migration completed!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Migration failed:', error)
    process.exit(1)
  } finally {
    await db.end() // ✅ Always release the pool after a migration script
  }
}

runMigration()