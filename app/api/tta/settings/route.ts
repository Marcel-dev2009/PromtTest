import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const rows = await db.query(`SELECT * FROM tta_settings WHERE id = 1`)
    const data = rows.rows[0] || null
    return NextResponse.json({ data })
  } catch (e) {
    return NextResponse.json({ error: "Failed to get settings" }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const b = await req.json()
    
    // Validate welcome_mode
    const welcomeMode = b.welcome_mode === 'image' ? 'image' : 'video'
    
    // Parse and validate featured_media
    let featuredMedia = b.featured_media || []
    if (typeof featuredMedia === 'string') {
      try {
        featuredMedia = JSON.parse(featuredMedia)
      } catch {
        featuredMedia = []
      }
    }
    if (!Array.isArray(featuredMedia)) featuredMedia = []
    
    const row = await db.query(`
      INSERT INTO tta_settings (
        id, launch_date, welcome_video_url, hero_copy, preview_enabled, 
        welcome_video_enabled, help_video_url, welcome_mode, hero_image_url, featured_media
      )
      VALUES (
        1, ${b.launch_date || null}, ${b.welcome_video_url || null}, ${b.hero_copy || null}, 
        ${b.preview_enabled ?? false}, ${b.welcome_video_enabled ?? true}, ${b.help_video_url || null},
        ${welcomeMode}, ${b.hero_image_url || null}, ${JSON.stringify(featuredMedia)}
      )
      ON CONFLICT (id)
      DO UPDATE SET 
        launch_date = EXCLUDED.launch_date,
        welcome_video_url = EXCLUDED.welcome_video_url,
        hero_copy = EXCLUDED.hero_copy,
        preview_enabled = EXCLUDED.preview_enabled,
        welcome_video_enabled = EXCLUDED.welcome_video_enabled,
        help_video_url = EXCLUDED.help_video_url,
        welcome_mode = EXCLUDED.welcome_mode,
        hero_image_url = EXCLUDED.hero_image_url,
        featured_media = EXCLUDED.featured_media,
        updated_at = NOW()
      RETURNING *
    `)
    return NextResponse.json({ data: row.rows[0] })
  } catch (e) {
    console.error('Settings update error:', e)
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 })
  }
}
