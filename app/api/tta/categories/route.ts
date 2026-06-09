import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { sql } from "@/lib/db"

export async function GET() {
  try {
    const rows = await sql`SELECT * FROM tta_categories ORDER BY name ASC`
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
    const row = await sql`INSERT INTO tta_categories (name) VALUES (${b.name}) RETURNING *`
    return NextResponse.json({ data: row[0] })
  } catch (e) {
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 })
  }
}
