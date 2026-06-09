import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { getComingSoonPage, listComingSoonPages, upsertComingSoonPage } from "@/lib/content/coming-soon"

function normalizeRoute(route: string): string {
  if (!route) return "/"
  const trimmed = route.trim()
  if (trimmed === "/") return "/"
  return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const route = searchParams.get("route")
    if (route) {
      const data = await getComingSoonPage(normalizeRoute(route))
      return NextResponse.json({ data })
    }
    const data = await listComingSoonPages()
    return NextResponse.json({ data })
  } catch (e) {
    console.error("Coming soon GET error", e)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = await request.json()

    // Support both single upsert and batch upsert
    if (Array.isArray(body)) {
      for (const item of body) {
        if (!item?.route) continue
        await upsertComingSoonPage(normalizeRoute(item.route), item)
      }
    } else {
      const route = body?.route
      if (!route) return NextResponse.json({ error: "Missing route" }, { status: 400 })
      await upsertComingSoonPage(normalizeRoute(route), body)
    }

    const data = await listComingSoonPages()
    return NextResponse.json({ data })
  } catch (e) {
    console.error("Coming soon PUT error", e)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}
