import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const rows = await db.query(`SELECT * FROM tta_categories ORDER BY name ASC`)
    return NextResponse.json({ data: rows })
  } catch (e) {
    return NextResponse.json({ error: "Failed to list categories" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const b = await req.json()
    const result = await db.query(`INSERT INTO tta_categories (name) VALUES (${b.name}) RETURNING *`)
    return NextResponse.json({ data: result.rows[0] })
  } catch (e) {
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 })
  }
}
