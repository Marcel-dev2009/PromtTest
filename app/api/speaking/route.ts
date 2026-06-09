import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = Math.min(Number(searchParams.get("limit") || 20), 100)
    const offset = Number(searchParams.get("offset") || 0)

    const result = await db.query(
      `SELECT * FROM speaking_engagements 
       ORDER BY date DESC NULLS LAST 
       OFFSET $1 LIMIT $2`,
      [offset, limit]
    )
    return NextResponse.json({ data: result.rows })
  } catch (e) {
    console.error("Speaking list error", e)
    return NextResponse.json({ error: "Failed to list speaking engagements" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = await request.json()
    const {
      slug, title, event, event_type, date, location,
      is_virtual, status, description, long_description,
      audience, topics, tags, featured, access_type, event_url,
      media, brief_description, full_markdown, overview_markdown, featured_writeup
    } = body

    if (!slug || !title || !event || !(description || full_markdown)) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = await db.query(
      `INSERT INTO speaking_engagements (
        slug, title, event, event_type, date, location, is_virtual,
        status, description, long_description, audience, topics, tags,
        featured, access_type, event_url, brief_description, full_markdown,
        overview_markdown, featured_writeup
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12, $13,
        $14, $15, $16, $17, $18,
        $19, $20
      ) RETURNING *`,
      [
        slug, title, event, event_type || null, date || null, location || null, is_virtual || false,
        status || null, description || '', long_description || null, audience || null,
        topics || null, tags || null, featured || false, access_type || null,
        event_url || null, brief_description || null, full_markdown || null,
        overview_markdown || null, featured_writeup || null,
      ]
    )

    const engagement = result.rows[0]

    if (Array.isArray(media)) {
      for (let i = 0; i < media.length; i++) {
        const m = media[i]
        await db.query(
          `INSERT INTO speaking_media (
            speaking_id, media_type, url, title, thumbnail,
            duration, is_primary, file_size, file_type, position
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
          [
            engagement.id, m.media_type, m.url, m.title || null,
            m.thumbnail || null, m.duration || null, m.is_primary || false,
            m.file_size || null, m.file_type || null, m.position ?? i,
          ]
        )
      }
    }

    return NextResponse.json({ data: engagement }, { status: 201 })
  } catch (e) {
    console.error("Speaking create error", e)
    return NextResponse.json({ error: "Failed to create speaking engagement" }, { status: 500 })
  }
}