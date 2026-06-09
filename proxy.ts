import { NextResponse } from "next/server"
import { clerkMiddleware } from "@clerk/nextjs/server"

// URL shortener exclusions
const excludedPaths = [
  "/admin",
  "/api",
  "/login",
  "/register",
  "/_next",
  "/favicon.ico",
  "/assets",
  "/images",
  "/recognitions",
  "/projects",
  "/speaking",
]
const excludedExtensions = [".png", ".jpg", ".jpeg", ".gif", ".svg", ".ico", ".webp"]

const handler = clerkMiddleware(async (_auth, request) => {
  const { pathname } = request.nextUrl

  if (
    pathname === "/" ||
    excludedPaths.some((path) => pathname.startsWith(path)) ||
    excludedExtensions.some((ext) => pathname.toLowerCase().endsWith(ext))
  ) {
    return NextResponse.next()
  }

  const slug = pathname.slice(1)
  try {
    const apiUrl = new URL(`/api/redirect/${slug}`, request.url)
    const response = await fetch(apiUrl)
    if (!response.ok) return NextResponse.next()
    const data = await response.json()
    if (data.destination_url) {
      const destinationUrl = data.destination_url.startsWith("http")
        ? data.destination_url
        : new URL(data.destination_url, request.url).toString()
      return NextResponse.redirect(destinationUrl)
    }
  } catch (e) {
    console.error("Proxy redirect error", e)
  }

  return NextResponse.next()
})

// Next.js proxy convention (replacement for middleware)
export const proxy = handler
export default handler

export const config = {
  matcher: ["/((?!_next|.*\\..*|favicon.ico).*)"],
}
