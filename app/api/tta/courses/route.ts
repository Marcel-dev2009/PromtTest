import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const rows = await db.query(`SELECT * FROM tta_courses ORDER BY created_at DESC`)
    return NextResponse.json({ data: rows })
  } catch (e) {
    return NextResponse.json({ error: "Failed to list courses" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const b = await req.json()
    const row = await db.query(`
            INSERT INTO tta_courses (title, category, level, age_min, age_max, free_url, paid_url, description, tags, thumbnail, provider, duration, is_active)
            VALUES (${b.title}, ${b.category || null}, ${b.level || null}, ${b.age_min || 7}, ${b.age_max || 18},
              ${b.free_url || null}, ${b.paid_url || null}, ${b.description || null}, ${b.tags || null},
              ${b.thumbnail || null}, ${b.provider || null}, ${b.duration || null}, ${b.is_active ?? true})
      RETURNING *
    `)
    return NextResponse.json({ data: row.rows[0] })
  } catch (e) {
    return NextResponse.json({ error: "Failed to create course" }, { status: 500 })
  }
}
