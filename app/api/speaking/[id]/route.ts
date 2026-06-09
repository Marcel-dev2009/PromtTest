/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function GET(_req: Request, { params }: { params: Promise<any> }) {
  try {
    const p = await params
    const result = await db.query(`SELECT * FROM speaking_engagements WHERE id = ${p.id}`)
    if (!result.rows || result.rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 })
    const engagement = result.rows[0]
    const media = await db.query(`SELECT * FROM speaking_media WHERE speaking_id = ${engagement.id} ORDER BY position ASC`)
    return NextResponse.json({ data: { ...engagement, media } })
  } catch (e) {
    console.error("Speaking fetch error", e)
    return NextResponse.json({ error: "Failed to fetch speaking engagement" }, { status: 500 })
  }
}

export async function PUT(req: Request, { params }: { params: Promise<any> }) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const body = await req.json()
    const updatable = [
      "slug","title","event","event_type","date","location","is_virtual","status","description","long_description","audience","topics","tags","featured","access_type","event_url",
      "brief_description","full_markdown","overview_markdown","featured_writeup"
    ] as const

    const sets: string[] = []
    const values: any[] = []
    updatable.forEach((key) => {
      if (key in body) {
        sets.push(`${key} = $${sets.length + 1}`)
        values.push(body[key])
      }
    })
    if (sets.length === 0 && !("media" in body)) return NextResponse.json({ error: "No fields to update" }, { status: 400 })

    if (sets.length) {
      const query = `UPDATE speaking_engagements SET ${sets.join(", ")}, updated_at = NOW() WHERE id = $${sets.length + 1} RETURNING *`
      const p = await params
      const rows = await db.query(query, [...values, p.id])
      if (!rows.rows || rows.rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 })
    }

    // Replace media if provided
    if (Array.isArray(body.media)) {
      const p = await params
      await db.query(`DELETE FROM speaking_media WHERE speaking_id = ${p.id}`)
      for (let i = 0; i < body.media.length; i++) {
        const m = body.media[i]
        await db.query(`INSERT INTO speaking_media (speaking_id, media_type, url, title, thumbnail, duration, is_primary, file_size, file_type, position)
          VALUES (${p.id}, ${m.media_type}, ${m.url}, ${m.title || null}, ${m.thumbnail || null}, ${m.duration || null}, ${m.is_primary || false}, ${m.file_size || null}, ${m.file_type || null}, ${m.position || i})`)
      }
    }

    return NextResponse.json({ success: true })
  } catch (e) {
    console.error("Speaking update error", e)
    return NextResponse.json({ error: "Failed to update speaking engagement" }, { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<any> }) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const p = await params
    await db.query(`DELETE FROM speaking_engagements WHERE id = ${p.id}`)
    return NextResponse.json({ success: true })
  } catch (e) {
    console.error("Speaking delete error", e)
    return NextResponse.json({ error: "Failed to delete speaking engagement" }, { status: 500 })
  }
}
