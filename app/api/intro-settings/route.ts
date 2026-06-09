import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { getSiteContent, upsertSiteContent, type JsonValue } from "@/lib/content/site-content"

const KEY = "intro.settings"

export async function GET() {
  try {
    const data = await getSiteContent(KEY)
    return NextResponse.json({ data })
  } catch (e) {
    console.error("intro settings GET error", e)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = await request.json()
    await upsertSiteContent(KEY, body as JsonValue)
    const data = await getSiteContent(KEY)
    return NextResponse.json({ data })
  } catch (e) {
    console.error("intro settings PUT error", e)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}
