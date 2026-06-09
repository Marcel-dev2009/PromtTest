/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

type ParamsPromise = Promise<{ id: string }>

// GET /api/recognitions/[id]
export async function GET(_request: Request, { params }: { params: ParamsPromise }) {
  try {
    const { id } = await params
    const result = await db.query(`SELECT * FROM recognitions WHERE id = ${id}`)
    if (!result || result.rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 })
    return NextResponse.json({ data: result.rows[0] })
  } catch (error) {
    console.error("Recognition fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch recognition" }, { status: 500 })
  }
}

// PUT /api/recognitions/[id]
export async function PUT(request: Request, { params }: { params: ParamsPromise }) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const { id } = await params
    const body = await request.json()
    const fields: string[] = []
    const values: any[] = []
    const updatable = [
      "slug","type","title","category","year","date","publication",
      "image_url","image_public_id","description","long_description","link",
      "blog_post","verification_link","expiry_date","excerpt","is_featured"
    ] as const
    updatable.forEach((key) => {
      if (key in body) {
        fields.push(`${key} = $${fields.length + 1}`)
        values.push((body as any)[key])
      }
    })
    if (!fields.length) return NextResponse.json({ error: "No fields to update" }, { status: 400 })
    const query = `UPDATE recognitions SET ${fields.join(", ")}, updated_at = NOW() WHERE id = $${fields.length + 1} RETURNING *`
    const result = await db.query(query, [...values, id])
    if (!result || result.rows.length === 0) return NextResponse.json({ error: "Not found" }, { status: 404 })
    return NextResponse.json({ data: result.rows[0] })
  } catch (error) {
    console.error("Recognition update error:", error)
    return NextResponse.json({ error: "Failed to update recognition" }, { status: 500 })
  }
}

// DELETE /api/recognitions/[id]
export async function DELETE(_request: Request, { params }: { params: ParamsPromise }) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const { id } = await params
    await db.query(`DELETE FROM recognitions WHERE id = ${id}`)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Recognition delete error:", error)
    return NextResponse.json({ error: "Failed to delete recognition" }, { status: 500 })
  }
}
