import { type NextRequest, NextResponse } from "next/server"
import { getUrlById, updateUrl, deleteUrl } from "@/lib/db"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    // Extract the ID from params
    const { id } = await params
    const url = await getUrlById(id)

    if (!url) {
      return NextResponse.json({ error: "URL not found" }, { status: 404 })
    }

    return NextResponse.json(url)
  } catch (error: any) {
    console.error("Error fetching URL:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    // Extract the ID from params
    const { id } = await params
    const body = await request.json()

    // Validate slug format if provided
    if (body.slug) {
      const slugRegex = /^[a-z0-9-_]+$/
      if (!slugRegex.test(body.slug)) {
        return NextResponse.json(
          {
            error: "Slug can only contain lowercase letters, numbers, hyphens, and underscores",
          },
          { status: 400 },
        )
      }
    }

    // Update the URL
    const result = await updateUrl(id, body)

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

    return NextResponse.json(result.data)
  } catch (error: any) {
    console.error("Error updating URL:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    // Extract the ID from params
    const { id } = await params

    // Delete the URL
    const result = await deleteUrl(id)

    if (!result.success) {
      throw new Error(result.error)
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("Error deleting URL:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
