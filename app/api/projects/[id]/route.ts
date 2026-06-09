import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { sql } from "@/lib/db"

type ParamsPromise = Promise<{ id: string }>

export async function GET(_req: Request, { params }: { params: ParamsPromise }) {
  try {
    const { id } = await params
    const rows = await sql`SELECT * FROM projects WHERE id = ${id}`
    if (!rows || rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 })
    const project = rows[0]

    // Safe tag fetch (skip if link table missing)
    let tagNames: string[] = []
    try {
      const reg = await sql`SELECT to_regclass('public.project_project_tags') AS reg`
      if (reg[0].reg) {
        const tagRows = await sql`SELECT pt.name FROM project_project_tags ppt JOIN project_tags pt ON pt.id = ppt.tag_id WHERE ppt.project_id = ${project.id}`
        tagNames = tagRows.map((t: any) => t.name)
      }
    } catch (e) {
      console.warn("Tag link table missing or query failed", e)
    }

    let galleryRows: any[] = []
    try {
      const regGal = await sql`SELECT to_regclass('public.project_gallery') AS reg`
      if (regGal[0].reg) {
        galleryRows = await sql`SELECT image_url, image_public_id, position FROM project_gallery WHERE project_id = ${project.id} ORDER BY position ASC`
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
      "slug","title","description","full_description","overview_markdown","featured_writeup","category","type","status","client","duration","year","image_url","image_public_id","link","external_link","github_link","code_link","team","featured","showcase_featured","related_slugs"
    ] as const

    const sets: string[] = []
    const values: any[] = []
    updatable.forEach((key) => {
      if (key in body) {
        sets.push(`${key} = $${sets.length + 1}`)
        values.push(body[key])
      }
    })
    if (sets.length === 0 && !("tags" in body)) return NextResponse.json({ error: "No fields to update" }, { status: 400 })

    if (sets.length) {
      const query = `UPDATE projects SET ${sets.join(", ")}, updated_at = NOW() WHERE id = $${sets.length + 1} RETURNING id`
      const rows = await sql.query(query, [...values, id])
      if (!rows || rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 })
    }

    if (Array.isArray(body.tags)) {
      const reg = await sql`SELECT to_regclass('public.project_project_tags') AS reg`
      if (reg[0].reg) {
        await sql`DELETE FROM project_project_tags WHERE project_id = ${id}`
        for (const tagName of body.tags) {
          const tagRows = await sql`INSERT INTO project_tags (name) VALUES (${tagName}) ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name RETURNING id`
          const tagId = tagRows[0].id
          await sql`INSERT INTO project_project_tags (project_id, tag_id) VALUES (${id}, ${tagId}) ON CONFLICT DO NOTHING`
        }
      }
    }

    if (Array.isArray(body.gallery)) {
      const regGal = await sql`SELECT to_regclass('public.project_gallery') AS reg`
      if (regGal[0].reg) {
        await sql`DELETE FROM project_gallery WHERE project_id = ${id}`
        for (let i = 0; i < body.gallery.length; i++) {
          const g = body.gallery[i]
          await sql`INSERT INTO project_gallery (project_id, image_url, image_public_id, position) VALUES (${id}, ${g.image_url}, ${g.image_public_id || null}, ${g.position || i})`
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
    await sql`DELETE FROM projects WHERE id = ${id}`
    return NextResponse.json({ success: true })
  } catch (e) {
    console.error("Project delete error", e)
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 })
  }
}
