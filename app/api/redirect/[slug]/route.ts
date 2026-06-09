import { type NextRequest, NextResponse } from "next/server"

interface RouteContext {
  params: Promise<{ slug: string }>
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { slug } = await context.params

  if (!slug) {
    console.error("[API] GET /api/redirect - Error: Slug parameter is missing")
    return NextResponse.json({ error: "Slug parameter is required" }, { status: 400 })
  }

  console.log(`[API] GET /api/redirect/${slug} - Request received`)

  try {
    // Check if this is a direct API request (not a redirect)
    const referer = request.headers.get("referer")
    const isDirectApiRequest = !referer || referer.includes("/api/")

    // If this is a direct API request, return the destination URL instead of redirecting
    if (isDirectApiRequest) {
      let destinationUrl = "/" // Default redirect URL

      if (slug === "projects") {
        destinationUrl = "/projects"
      } else if (slug === "admin") {
        destinationUrl = "/admin"
      } else if (slug === "contact") {
        destinationUrl = "/contact"
      } else {
        // More complex logic: try to find a project with this slug
        const baseUrl = request.headers.get("origin") || request.url
        const projectApiUrl = new URL("/api/projects", baseUrl).toString()
        console.log(`[API] GET /api/redirect/${slug} - Fetching projects from: ${projectApiUrl}`)

        const projectResponse = await fetch(projectApiUrl)

        if (projectResponse.ok) {
          const data = await projectResponse.json()
          console.log(`[API] GET /api/redirect/${slug} - Fetched projects data:`, data)
          const project = data.projects?.find((p: { slug: string }) => p.slug === slug)

          if (project) {
            destinationUrl = `/projects/${slug}`
            console.log(`[API] GET /api/redirect/${slug} - Found project, destination: ${destinationUrl}`)
          } else {
            console.log(`[API] GET /api/redirect/${slug} - Project with slug not found, using default redirect.`)
          }
        } else {
          console.error(`[API] GET /api/redirect/${slug} - Failed to fetch projects, status: ${projectResponse.status}`)
        }
      }

      return NextResponse.json({ destinationUrl })
    }

    // For actual redirects, proceed with the redirect logic
    let destinationUrl = "/" // Default redirect URL

    if (slug === "projects") {
      destinationUrl = "/projects"
    } else if (slug === "admin") {
      destinationUrl = "/admin"
    } else if (slug === "contact") {
      destinationUrl = "/contact"
    } else {
      // More complex logic: try to find a project with this slug
      const baseUrl = request.headers.get("origin") || request.url
      const projectApiUrl = new URL("/api/projects", baseUrl).toString()
      console.log(`[API] GET /api/redirect/${slug} - Fetching projects from: ${projectApiUrl}`)

      const projectResponse = await fetch(projectApiUrl)

      if (projectResponse.ok) {
        const data = await projectResponse.json()
        console.log(`[API] GET /api/redirect/${slug} - Fetched projects data:`, data)
        const project = data.projects?.find((p: { slug: string }) => p.slug === slug)

        if (project) {
          destinationUrl = `/projects/${slug}`
          console.log(`[API] GET /api/redirect/${slug} - Found project, redirecting to: ${destinationUrl}`)
        } else {
          console.log(`[API] GET /api/redirect/${slug} - Project with slug not found, using default redirect.`)
        }
      } else {
        console.error(`[API] GET /api/redirect/${slug} - Failed to fetch projects, status: ${projectResponse.status}`)
      }
    }

    const absoluteDestinationUrl = new URL(destinationUrl, request.url).toString()
    console.log(`[API] GET /api/redirect/${slug} - Redirecting to: ${absoluteDestinationUrl}`)

    return NextResponse.redirect(absoluteDestinationUrl)
  } catch (error) {
    console.error(`[API] GET /api/redirect/${slug} - Unexpected error:`, error)
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    return NextResponse.json({ error: "Failed to process redirect", details: errorMessage }, { status: 500 })
  }
}
