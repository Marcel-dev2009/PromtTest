/* eslint-disable @typescript-eslint/no-explicit-any */
import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { createUrl, getAllUrls } from "@/lib/db"

export async function GET() {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const urls = await getAllUrls()
    return NextResponse.json(urls)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.slug) {
      return NextResponse.json({ error: "Slug is required" }, { status: 400 })
    }

    if (!body.destination_url) {
      return NextResponse.json({ error: "Destination URL is required" }, { status: 400 })
    }

    // Validate slug format
    const slugRegex = /^[a-z0-9-]+$/
    if (!slugRegex.test(body.slug)) {
      return NextResponse.json(
        {
          error: "Slug can only contain lowercase letters, numbers, and hyphens",
        },
        { status: 400 },
      )
    }

    // Create the URL
    const result = await createUrl({
      slug: body.slug,
      destination_url: body.destination_url,
      title: body.title,
      description: body.description,
    })

    if (!result.success) {
      // Check for duplicate slug error
      if (result.error?.includes("duplicate key value violates unique constraint")) {
        return NextResponse.json(
          {
            error: "This slug is already in use. Please choose another one.",
          },
          { status: 409 },
        )
      }

      throw new Error(result.error)
    }

    return NextResponse.json(result.data, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
