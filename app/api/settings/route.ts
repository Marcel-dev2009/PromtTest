import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { getSiteSettings, updateSiteSettings } from "@/lib/content/settings"

export async function GET() {
  try {
    const settings = await getSiteSettings()
    return NextResponse.json({ data: settings })
  } catch (e) {
    console.error("Settings fetch error", e)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const body = await req.json()
    await updateSiteSettings(body)
    const settings = await getSiteSettings()
    return NextResponse.json({ data: settings })
  } catch (e) {
    console.error("Settings update error", e)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}
