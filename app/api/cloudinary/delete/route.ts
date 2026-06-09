import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { signCloudinaryParams } from "@/lib/cloudinary"

export async function POST(request: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = await request.json()
    const { public_id } = body

    if (!public_id) {
      return NextResponse.json({ error: "Missing public_id" }, { status: 400 })
    }

    const timestamp = Math.floor(Date.now() / 1000)
    const params: Record<string, string | number> = {
      public_id,
      timestamp,
    }

    const { signature, apiKey, cloudName } = signCloudinaryParams(params)

    const formData = new FormData()
    formData.append("public_id", public_id)
    formData.append("api_key", apiKey)
    formData.append("timestamp", String(timestamp))
    formData.append("signature", signature)

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
      { method: "POST", body: formData }
    )
    const data = await res.json()

    return NextResponse.json({ result: data.result })
  } catch (error) {
    console.error("Cloudinary delete error:", error)
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 })
  }
}
