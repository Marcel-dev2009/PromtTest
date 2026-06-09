/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function PUT(req: Request, { params }: { params: Promise<any> }) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const b = await req.json()
    const f = ["name","logo_url","website_url","position","is_active"] as const
    const sets:string[]=[]; const vals:any[]=[]
    f.forEach(k=>{ if(k in b){ sets.push(`${k} = $${sets.length+1}`); vals.push(b[k]) } })
    if(!sets.length) return NextResponse.json({ error:"No fields" }, { status:400 })
    const q = `UPDATE tta_partners SET ${sets.join(', ')}, updated_at = NOW() WHERE id = $${sets.length+1} RETURNING *`
    const p = await params
    const rows = await db.query(q, [...vals, p.id])
    if(!rows.rows?.length) return NextResponse.json({ error:"Not found" }, { status:404 })
    return NextResponse.json({ data: rows.rows[0] })
  } catch (e) {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<any> }) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const p = await params
    await db.query(`DELETE FROM tta_partners WHERE id = ${p.id}`)
    return NextResponse.json({ success: true })
  } catch (e) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 })
  }
}