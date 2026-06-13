import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId, productTitle, name, email, phone, howHeard, formatSelected } = body

    if (!productId || !name || !email || !phone) {
      return NextResponse.json(
        { error: "productId, name, email, and phone are required" },
        { status: 400 },
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    const result = await db.query(
      `INSERT INTO product_leads
         (product_id, product_title, name, email, phone, how_heard, format_selected)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, created_at`,
      [productId, productTitle ?? null, name, email, phone, howHeard ?? null, formatSelected ?? null],
    )

    return NextResponse.json({ success: true, data: result.rows[0] })
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error"
    console.error("product-leads POST:", msg)
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const productId = searchParams.get("productId")

    let result
    if (productId) {
      result = await db.query(
        `SELECT * FROM product_leads WHERE product_id = $1 ORDER BY created_at DESC LIMIT 500`,
        [productId],
      )
    } else {
      result = await db.query(`SELECT * FROM product_leads ORDER BY created_at DESC LIMIT 1000`)
    }

    return NextResponse.json({ success: true, data: result.rows })
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error"
    console.error("product-leads GET:", msg)
    return NextResponse.json({ error: msg, data: [] }, { status: 500 })
  }
}
