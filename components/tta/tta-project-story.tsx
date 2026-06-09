"use client"

import { ArrowRight, BookOpen, ExternalLink, Handshake, PlayCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toYouTubeEmbedUrl } from "@/lib/tta-video"

type MediaType = "instagram" | "facebook" | "medium" | "tv" | "youtube" | "twitter" | "linkedin" | "blog" | "gallery" | "social" | "other"

type FeaturedMedia = {
  id: string
  type: MediaType
  title: string
  url: string
  thumbnail: string
  description?: string
}

interface TTAProjectStoryProps {
  highlightVideoUrl?: string | null
  onJoinPortal?: () => void
  showStandaloneActions?: boolean
  featuredMedia?: FeaturedMedia[]
  archiveView?: "all" | "blog" | "media" | "gallery-social"
  archiveTitle?: string
}

export default function TTAProjectStory({
  highlightVideoUrl,
  onJoinPortal,
  showStandaloneActions = false,
  featuredMedia = [],
  archiveView = "all",
  archiveTitle,
}: TTAProjectStoryProps) {
  const highlightEmbed = toYouTubeEmbedUrl(highlightVideoUrl || "")

  const isMediaType = (type: MediaType) => ["youtube", "tv", "facebook", "linkedin", "medium"].includes(type)
  const isGallerySocialType = (type: MediaType) => ["gallery", "social", "instagram", "twitter"].includes(type)

  const filteredMedia = featuredMedia.filter((item) => {
    if (archiveView === "all") return true
    if (archiveView === "blog") return item.type === "blog"
    if (archiveView === "media") return isMediaType(item.type)
    if (archiveView === "gallery-social") return isGallerySocialType(item.type)
    return true
  })

  const resolvedArchiveTitle = archiveTitle ||
    (archiveView === "blog"
      ? "Blog Archive"
      : archiveView === "media"
        ? "Media Coverage"
        : archiveView === "gallery-social"
          ? "Gallery & Social Archive"
          : "Stories, Blog, Media & Social Archive")

  return (
    <section id="tta-project-story" className="bg-gradient-to-b from-purple-900/35 via-slate-800/75 to-slate-900/85 py-16 text-slate-100">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 inline-flex rounded-2xl bg-white p-3 shadow-md">
            <img src="/tta/owohrejoice.comtta.png" alt="The Tech Advantage logo" className="h-14 w-auto object-contain" />
          </div>
          <h2 className="text-2xl font-semibold md:text-3xl">The Tech Advantage</h2>
          <p className="mt-2 text-base text-slate-300 md:text-lg">An Owoh Rejoice NYSC CDS Project</p>
          <p className="mt-3 text-slate-400">It was my dream, now it&apos;s their advantage.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-purple-400/40 bg-slate-800/70 p-6 shadow-sm backdrop-blur-sm">
            <h3 className="mb-3 text-xl font-semibold">Project Story</h3>
            <p className="text-slate-300 leading-relaxed">
              The Tech Advantage was built during my NYSC service year in Benin City, Nigeria, to equip young people with practical technology exposure, career direction, and access to curated learning resources.
            </p>
            <p className="mt-4 text-slate-300 leading-relaxed">
              The outreach moved across schools, created media stories through reels and blogs, and ended with a grand finale event. This portal now preserves those memories while still onboarding new learners into curated courses.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">School Outreachs</span>
              <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-pink-700">Grand Finale</span>
              <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-medium text-cyan-700">40+ Curated Courses</span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">Project Report</span>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-400/40 bg-slate-800/70 p-6 shadow-sm backdrop-blur-sm">
            <h3 className="mb-3 text-xl font-semibold">Event Highlight</h3>
            {highlightEmbed ? (
              <div className="aspect-video overflow-hidden rounded-xl border border-purple-400/40 bg-slate-900/40">
                <iframe
                  className="h-full w-full"
                  src={highlightEmbed + "?rel=0&modestbranding=1"}
                  title="TTA highlight video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-purple-400/40 bg-slate-800/70 text-slate-200">
                <div className="text-center">
                  <PlayCircle className="mx-auto mb-2 h-8 w-8" />
                  <p>Set your highlight video in admin settings.</p>
                </div>
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {onJoinPortal && (
                <Button
                  type="button"
                  onClick={onJoinPortal}
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:from-purple-600 hover:to-cyan-600"
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  Proceed to Learning Portal
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              <Button
                type="button"
                variant="outline"
                className="border-purple-400/40 bg-transparent text-slate-100 hover:bg-purple-500/20"
                onClick={() => window.open("/tta/report/Report%20of%20The%20Tech%20Advantage%20Project%20Proposal.pdf", "_blank")}
              >
                View Project Report
              </Button>
              {showStandaloneActions && (
                <Button
                  type="button"
                  variant="outline"
                  className="border-purple-400/40 bg-transparent text-purple-200 hover:bg-purple-500/20"
                  onClick={() => window.open("/tta", "_self")}
                >
                  <Handshake className="mr-2 h-4 w-4" />
                  Go To Main TTA Page
                </Button>
              )}
            </div>
          </div>
        </div>

        <div id="tta-content-archive" className="mt-12">
          {filteredMedia.length > 0 ? (
            <>
            <div className="mb-6 text-center">
              <h3 className="text-2xl font-semibold text-slate-100">{resolvedArchiveTitle}</h3>
              <p className="mt-2 text-slate-300">Every card here is managed from TTA admin settings.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMedia.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-2xl border border-purple-400/40 bg-slate-800/75 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-slate-800/80">
                    <img
                      src={item.thumbnail || "/placeholder.svg"}
                      alt={item.title}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <div className="mb-2 inline-flex rounded-full bg-purple-500/20 px-2.5 py-1 text-xs font-medium uppercase tracking-wide text-purple-200">
                      {item.type}
                    </div>
                    <h4 className="line-clamp-2 text-base font-semibold text-slate-100">{item.title}</h4>
                    {item.description && <p className="mt-1 line-clamp-2 text-sm text-slate-300">{item.description}</p>}
                    <div className="mt-3 inline-flex items-center text-sm font-medium text-cyan-300">
                      Open Content
                      <ExternalLink className="ml-1.5 h-4 w-4" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-purple-400/40 bg-slate-800/65 p-8 text-center">
              <h3 className="text-xl font-semibold text-slate-100">{resolvedArchiveTitle}</h3>
              <p className="mt-2 text-slate-300">No items yet for this section. Add content in TTA admin settings.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
