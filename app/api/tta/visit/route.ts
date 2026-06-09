import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(req: Request) {
  try {
    const b = await req.json()
    const byId = b.id as string | undefined
    if (byId) {
      const row = await db.query(`
        UPDATE tta_visitors 
        SET visits_count = visits_count + 1, last_visit = NOW() 
        WHERE id = ${byId}
        RETURNING *
      `)
      return NextResponse.json({ data: row.rows[0] || null })
    }

    const phone = b.phone as string | undefined
    if (!phone) return NextResponse.json({ error: "Missing phone" }, { status: 400 })

    const row = await db.query(`
      INSERT INTO tta_visitors (name, phone, email, school, heard_about, has_card, age, guardian_name, guardian_phone, notes)
      VALUES (${b.name || null}, ${phone}, ${b.email || null}, ${b.school || null}, ${b.heard_about || null}, ${b.has_card ?? null}, ${b.age || null},
              ${b.guardian_name || null}, ${b.guardian_phone || null}, ${b.notes || null})
      ON CONFLICT (phone)
      DO UPDATE SET 
        visits_count = tta_visitors.visits_count + 1,
        last_visit = NOW(),
        name = COALESCE(EXCLUDED.name, tta_visitors.name),
        email = COALESCE(EXCLUDED.email, tta_visitors.email),
        school = COALESCE(EXCLUDED.school, tta_visitors.school),
        heard_about = COALESCE(EXCLUDED.heard_about, tta_visitors.heard_about),
        guardian_name = COALESCE(EXCLUDED.guardian_name, tta_visitors.guardian_name),
        guardian_phone = COALESCE(EXCLUDED.guardian_phone, tta_visitors.guardian_phone)
      RETURNING *
    `)
    return NextResponse.json({ data: row.rows[0] })
  } catch (e) {
    console.error('Visit API error', e)
    return NextResponse.json({ error: "Failed to record visit" }, { status: 500 })
  }
}
