import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = Math.min(Number(searchParams.get("limit") || 20), 100)
    const offset = Number(searchParams.get("offset") || 0)

    const result = await db.query(
      `SELECT * FROM projects ORDER BY created_at DESC OFFSET $1 LIMIT $2`,
      [offset, limit]
    )
    return NextResponse.json({ data: result.rows })
  } catch (e) {
    console.error("Projects list error", e)
    return NextResponse.json({ error: "Failed to list projects" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = await request.json()
    const {
      slug,
      title,
      description,
      full_description,
      overview_markdown,
      featured_writeup,
      category,
      type,
      status,
      client,
      duration,
      year,
      image_url,
      image_public_id,
      link,
      external_link,
      github_link,
      code_link,
      team,
      featured = false,
      showcase_featured = false,
      related_slugs,
      tags = [],
      gallery = [],
    } = body

    if (!slug || !title || !description || !category || !type || !status) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = await db.query(
      `INSERT INTO projects (
        slug, title, description, full_description, overview_markdown,
        featured_writeup, category, type, status, client, duration, year,
        image_url, image_public_id, link, external_link, github_link,
        code_link, team, featured, showcase_featured, related_slugs
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12,
        $13, $14, $15, $16, $17, $18, $19, $20, $21, $22
      ) RETURNING *`,
      [
        slug, title, description, full_description || null, overview_markdown || null,
        featured_writeup || null, category, type, status, client || null,
        duration || null, year || null, image_url || null, image_public_id || null,
        link || null, external_link || null, github_link || null, code_link || null,
        team || null, featured, showcase_featured, related_slugs || null,
      ]
    )

    const project = result.rows[0]

    // Tags insert
    for (const tagName of tags) {
      const tagResult = await db.query(
        `INSERT INTO project_tags (name) 
         VALUES ($1) 
         ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name 
         RETURNING id`,
        [tagName]
      )
      const tagId = tagResult.rows[0].id
      await db.query(
        `INSERT INTO project_project_tags (project_id, tag_id) 
         VALUES ($1, $2) 
         ON CONFLICT DO NOTHING`,
        [project.id, tagId]
      )
    }

    // Gallery insert
    if (Array.isArray(gallery)) {
      for (let i = 0; i < gallery.length; i++) {
        const g = gallery[i]
        await db.query(
          `INSERT INTO project_gallery (project_id, image_url, image_public_id, position)
           VALUES ($1, $2, $3, $4)`,
          [project.id, g.image_url, g.image_public_id || null, g.position ?? i]
        )
      }
    }

    return NextResponse.json({ data: project }, { status: 201 })
  } catch (e) {
    console.error("Project create error", e)
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 })
  }
}