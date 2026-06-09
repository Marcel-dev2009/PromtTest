/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const page = Math.max(1, parseInt(url.searchParams.get('page') || '1'))
    const limit = Math.min(100, Math.max(10, parseInt(url.searchParams.get('limit') || '20')))
    const offset = (page - 1) * limit
    const search = (url.searchParams.get('search') || '').trim()
    const source = (url.searchParams.get('source') || '').trim()
    const dateStart = url.searchParams.get('date_start')
    const dateEnd = url.searchParams.get('date_end')
    const hasCardParam = url.searchParams.get('has_card')
    const hasCard = hasCardParam === null ? null : hasCardParam === 'true' ? true : hasCardParam === 'false' ? false : null
    const sortByParam = (url.searchParams.get('sort_by') || '').trim().toLowerCase()
    const sortDirParam = (url.searchParams.get('sort_dir') || 'desc').trim().toLowerCase()
    const allowedSort: Record<string, string> = {
      name: 'name',
      phone: 'phone',
      email: 'email',
      school: 'school',
      age: 'age',
      visits: 'visits_count',
      created_at: 'created_at',
      last_visit: 'last_visit',
      has_card: 'has_card',
      heard_about: 'heard_about',
    }
    const sortCol = allowedSort[sortByParam] || 'last_visit'
    const sortDir = sortDirParam === 'asc' ? 'ASC' : 'DESC'

    const whereParts: string[] = []
    const values: any[] = []
    if (search) {
      whereParts.push(`(COALESCE(name,'') || ' ' || COALESCE(phone,'') || ' ' || COALESCE(email,'') || ' ' || COALESCE(school,'') || ' ' || COALESCE(heard_about,'')) ILIKE $${values.length+1}`)
      values.push(`%${search}%`)
    }
    if (source) {
      whereParts.push(`heard_about = $${values.length+1}`)
      values.push(source)
    }
    if (hasCard !== null) {
      whereParts.push(`has_card = $${values.length+1}`)
      values.push(hasCard)
    }
    if (dateStart) {
      whereParts.push(`created_at >= $${values.length+1}`)
      values.push(new Date(dateStart))
    }
    if (dateEnd) {
      whereParts.push(`created_at <= $${values.length+1}`)
      values.push(new Date(dateEnd))
    }
    const whereClause = whereParts.length ? `WHERE ${whereParts.join(' AND ')}` : ''

    const listQuery = `SELECT *, CASE 
      WHEN age IS NULL THEN NULL
      WHEN age >= 30 THEN '30+'
      WHEN age >= 27 THEN '27-30 years'
      WHEN age >= 23 THEN '23-26 years'
      WHEN age >= 19 THEN '19-22 years'
      WHEN age >= 17 THEN '17-18 years'
      WHEN age >= 14 THEN '14-16 years'
      WHEN age >= 11 THEN '11-13 years'
      WHEN age >= 7 THEN '7-10 years'
      ELSE age::text
    END AS age_range FROM tta_visitors ${whereClause} ORDER BY ${sortCol} ${sortDir} NULLS LAST, created_at DESC NULLS LAST LIMIT $${values.length+1} OFFSET $${values.length+2}`
    const countQuery = `SELECT COUNT(*)::int as total, SUM((visits_count>1)::int)::int as returning FROM tta_visitors ${whereClause}`
    const rows = await db.query(listQuery, [...values, limit, offset])
    const totals = await db.query(countQuery, values)
    return NextResponse.json({ data: rows, stats: totals?.rows[0] || { total: 0, returning: 0 }, page, limit })
  } catch (e) {
    return NextResponse.json({ error: "Failed to list visitors" }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const { id } = await req.json()
    if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })
    await db.query(`DELETE FROM tta_visitors WHERE id = ${id}`)
    return NextResponse.json({ success: true })
  } catch (e) {
    return NextResponse.json({ error: "Failed to delete visitor" }, { status: 500 })
  }
}
