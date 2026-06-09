import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const rows = await db.query(`SELECT * FROM tta_partners ORDER BY position ASC, created_at DESC`)
    return NextResponse.json({ data: rows })
  } catch (e) {
    return NextResponse.json({ error: "Failed to list partners" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const b = await req.json()
    const row = await db.query(`
      INSERT INTO tta_partners (name, logo_url, website_url, position, is_active)
      VALUES (${b.name}, ${b.logo_url}, ${b.website_url || null}, ${b.position || 0}, ${b.is_active ?? true})
      RETURNING *
    `)
    return NextResponse.json({ data: row.rows[0] })
  } catch (e) {
    return NextResponse.json({ error: "Failed to create partner" }, { status: 500 })
  }
}
