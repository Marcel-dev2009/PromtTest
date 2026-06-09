import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const offset = Number(searchParams.get("offset") || 0)
    const limit = Math.min(Number(searchParams.get("limit") || 20), 100)

    const result = await db.query(
      `SELECT * FROM recognitions
       ORDER BY COALESCE(year, to_char(created_at, 'YYYY'))::text DESC, created_at DESC
       OFFSET $1 LIMIT $2`,
      [offset, limit]
    )

    return NextResponse.json({ data: result.rows })
  } catch (error) {
    console.error("Recognitions list error:", error)
    return NextResponse.json({ error: "Failed to list recognitions" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = await request.json()
    const {
      slug,
      type,
      title,
      category,
      year,
      date,
      publication,
      image_url,
      image_public_id,
      description,
      long_description,
      link,
      blog_post,
      verification_link,
      expiry_date,
      excerpt,
      is_featured = false,
    } = body

    if (!slug || !type || !title || !category || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = await db.query(
      `INSERT INTO recognitions (
        slug, type, title, category, year, date, publication,
        image_url, image_public_id, description, long_description,
        link, blog_post, verification_link, expiry_date, excerpt, is_featured
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11,
        $12, $13, $14, $15, $16, $17
      ) RETURNING *`,
      [
        slug, type, title, category, year || null, date || null, publication || null,
        image_url || null, image_public_id || null, description, long_description || null,
        link || null, blog_post || null, verification_link || null,
        expiry_date || null, excerpt || null, is_featured,
      ]
    )

    return NextResponse.json({ data: result.rows[0] }, { status: 201 })
  } catch (error) {
    console.error("Recognition create error:", error)
    return NextResponse.json({ error: "Failed to create recognition" }, { status: 500 })
  }
}