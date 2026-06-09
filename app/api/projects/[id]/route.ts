/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

type ParamsPromise = Promise<{ id: string }>

export async function GET(_req: Request, { params }: { params: ParamsPromise }) {
  try {
    const { id } = await params
    const result = await db.query(
      `SELECT * FROM projects WHERE id = $1`,
      [id]
    )
    if ( !result || result.rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 })
    const project = result.rows[0]

    let tagNames: string[] = []
    try {
      const reg = await db.query(`SELECT to_regclass('public.project_project_tags') AS reg`)
      if (reg.rows[0].reg) {
        const tagRows = await db.query(
          `SELECT pt.name FROM project_project_tags ppt 
           JOIN project_tags pt ON pt.id = ppt.tag_id 
           WHERE ppt.project_id = $1`,
          [project.id]
        )
        tagNames = tagRows.rows.map((t: any) => t.name)
      }
    } catch (e) {
      console.warn("Tag link table missing or query failed", e)
    }

    let galleryRows: any[] = []
    try {
      const regGal = await db.query(`SELECT to_regclass('public.project_gallery') AS reg`)
      if (regGal.rows[0].reg) {
        const galleryResult = await db.query(
          `SELECT image_url, image_public_id, position 
           FROM project_gallery 
           WHERE project_id = $1 
           ORDER BY position ASC`,
          [project.id]
        )
        galleryRows = galleryResult.rows
      }
    } catch (e) {
      console.warn("Gallery table missing or query failed", e)
    }

    return NextResponse.json({ data: { ...project, tags: tagNames, gallery: galleryRows } })
  } catch (e) {
    console.error("Project fetch error", e)
    return NextResponse.json({ error: "Failed to fetch project" }, { status: 500 })
  }
}

export async function PUT(req: Request, { params }: { params: ParamsPromise }) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const { id } = await params
    const body = await req.json()
    const updatable = [
      "slug", "title", "description", "full_description", "overview_markdown",
      "featured_writeup", "category", "type", "status", "client", "duration",
      "year", "image_url", "image_public_id", "link", "external_link",
      "github_link", "code_link", "team", "featured", "showcase_featured", "related_slugs"
    ] as const

    const sets: string[] = []
    const values: any[] = []
    updatable.forEach((key) => {
      if (key in body) {
        sets.push(`${key} = $${sets.length + 1}`)
        values.push(body[key])
      }
    })

    if (sets.length === 0 && !("tags" in body) && !("gallery" in body)) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 })
    }

    if (sets.length) {
      const result = await db.query(
        `UPDATE projects 
         SET ${sets.join(", ")}, updated_at = NOW() 
         WHERE id = $${sets.length + 1} 
         RETURNING id`,
        [...values, id]
      )
      if (result.rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 })
    }

    if (Array.isArray(body.tags)) {
      const reg = await db.query(`SELECT to_regclass('public.project_project_tags') AS reg`)
      if (reg.rows[0].reg) {
        await db.query(`DELETE FROM project_project_tags WHERE project_id = $1`, [id])
        for (const tagName of body.tags) {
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
            [id, tagId]
          )
        }
      }
    }

    if (Array.isArray(body.gallery)) {
      const regGal = await db.query(`SELECT to_regclass('public.project_gallery') AS reg`)
      if (regGal.rows[0].reg) {
        await db.query(`DELETE FROM project_gallery WHERE project_id = $1`, [id])
        for (let i = 0; i < body.gallery.length; i++) {
          const g = body.gallery[i]
          await db.query(
            `INSERT INTO project_gallery (project_id, image_url, image_public_id, position) 
             VALUES ($1, $2, $3, $4)`,
            [id, g.image_url, g.image_public_id || null, g.position ?? i]
          )
        }
      }
    }

    return NextResponse.json({ success: true })
  } catch (e) {
    console.error("Project update error", e)
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: { params: ParamsPromise }) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const { id } = await params
    await db.query(`DELETE FROM projects WHERE id = $1`, [id])
    return NextResponse.json({ success: true })
  } catch (e) {
    console.error("Project delete error", e)
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 })
  }
}