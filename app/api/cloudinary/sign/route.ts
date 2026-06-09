import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { signCloudinaryParams } from "@/lib/cloudinary"

export async function POST(request: Request) {
  const { userId } = await auth()
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json().catch(() => ({}))
    const { folder = "uploads", eager, public_id, overwrite, invalidate } = body || {}

    const timestamp = Math.floor(Date.now() / 1000)

    const params: Record<string, string | number> = {
      timestamp,
      folder,
    } 

    if (eager) params["eager"] = eager
    if (public_id) params["public_id"] = public_id
    if (overwrite !== undefined) params["overwrite"] = overwrite ? 1 : 0
    if (invalidate !== undefined) params["invalidate"] = invalidate ? 1 : 0

    const { signature, apiKey, cloudName } = signCloudinaryParams(params)

    return NextResponse.json({
      signature,
      timestamp,
      apiKey,
      cloudName,
      folder,
    })
  } catch (error) {
    console.error("Cloudinary sign error:", error)
    return NextResponse.json({ error: "Unable to sign Cloudinary params" }, { status: 500 })
  }
}
