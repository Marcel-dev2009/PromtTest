import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { getSiteContent, listSiteContentKeys, upsertSiteContent, type JsonValue } from "@/lib/content/site-content"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const key = searchParams.get("key")
    if (key) {
      const data = await getSiteContent(key)
      return NextResponse.json({ data })
    }
    const data = await listSiteContentKeys()
    return NextResponse.json({ data })
  } catch (e) {
    console.error("site-content GET error", e)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = await request.json()
    const key = body?.key
    const content = (body?.content ?? {}) as JsonValue
    if (!key) return NextResponse.json({ error: "Missing key" }, { status: 400 })

    await upsertSiteContent(key, content)
    const data = await getSiteContent(key)
    return NextResponse.json({ data })
  } catch (e) {
    console.error("site-content PUT error", e)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}
