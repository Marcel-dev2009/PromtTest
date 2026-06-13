import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId, productTitle, action, formatSelected, userName, userEmail } = body

    if (!productId || !action) {
      return NextResponse.json({ error: "productId and action are required" }, { status: 400 })
    }

    const result = await db.query(
      `INSERT INTO product_interactions
         (product_id, product_title, action, format_selected, user_name, user_email)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, created_at`,
      [productId, productTitle ?? null, action, formatSelected ?? null, userName ?? null, userEmail ?? null],
    )

    return NextResponse.json({ success: true, data: result.rows[0] })
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error"
    console.error("product-interactions POST:", msg)
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const productId = searchParams.get("productId")

    let rows
    if (productId) {
      const result = await db.query(
        `SELECT * FROM product_interactions WHERE product_id = $1 ORDER BY created_at DESC LIMIT 500`,
        [productId],
      )
      rows = result.rows
    } else {
      // Summary: count per product + action
      const result = await db.query(`
        SELECT
          product_id,
          MAX(product_title) AS product_title,
          COUNT(*) FILTER (WHERE action = 'view')              AS views,
          COUNT(*) FILTER (WHERE action = 'download_click')    AS download_clicks,
          COUNT(*) FILTER (WHERE action = 'format_select')     AS format_selects,
          COUNT(*) FILTER (WHERE action = 'purchase_click')    AS purchase_clicks,
          MAX(created_at) AS last_activity
        FROM product_interactions
        GROUP BY product_id
        ORDER BY MAX(created_at) DESC
      `)
      rows = result.rows
    }

    return NextResponse.json({ success: true, data: rows })
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error"
    console.error("product-interactions GET:", msg)
    return NextResponse.json({ error: msg, data: [] }, { status: 500 })
  }
}
