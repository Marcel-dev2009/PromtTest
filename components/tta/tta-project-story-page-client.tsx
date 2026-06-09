/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useEffect, useState } from "react"
import TTAProjectStory from "@/components/tta/tta-project-story"
import TTABottomNav from "@/components/tta/tta-bottom-nav"

interface TTAProjectStoryPageClientProps {
  archiveView?: "all" | "blog" | "media" | "gallery-social"
  archiveTitle?: string
}

export default function TTAProjectStoryPageClient({
  archiveView = "all",
  archiveTitle,
}: TTAProjectStoryPageClientProps) {
  const [highlightVideoUrl, setHighlightVideoUrl] = useState<string | null>(null)
  const [featuredMedia, setFeaturedMedia] = useState<any[]>([])

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch("/api/tta/settings", { cache: "no-store" })
        const json = await res.json()
        setHighlightVideoUrl(json?.data?.welcome_video_url || null)
        setFeaturedMedia(Array.isArray(json?.data?.featured_media) ? json.data.featured_media : [])
      } catch {
        setHighlightVideoUrl(null)
        setFeaturedMedia([])
      }
    })()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900 pt-24 pb-32">
      <TTABottomNav
        onStoryPage={() => window.open("/tta/project-story", "_self")}
        onArchive={() => document.getElementById("tta-content-archive")?.scrollIntoView({ behavior: "smooth" })}
        onCourses={() => window.open("/tta#tta-courses", "_self")}
        onPortal={() => window.open("/tta#tta-registration", "_self")}
        onPartner={() => window.open("/contact#contact-form", "_self")}
      />
      <TTAProjectStory
        highlightVideoUrl={highlightVideoUrl}
        featuredMedia={featuredMedia}
        showStandaloneActions={true}
        archiveView={archiveView}
        archiveTitle={archiveTitle}
      />
    </div>
  )
}
