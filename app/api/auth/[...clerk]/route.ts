import { NextResponse } from "next/server"
import type { WebhookEvent } from "@clerk/nextjs/server"

export async function POST(req: Request) {
  // Get the webhook event
  const evt = (await req.json()) as WebhookEvent

  // Handle the webhook event
  try {
    switch (evt.type) {
      case "user.created":
        // Handle user creation
        break
      case "user.updated":
        // Handle user update
        break
      case "user.deleted":
        // Handle user deletion
        break
      default:
        console.log(`Unhandled webhook event: ${evt.type}`)
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
