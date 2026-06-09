"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ChevronLeft, Calendar, MapPin, Users, Download, Play, FileText, LinkIcon, Lock, Mic } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ExternalLink } from "@/components/ui/external-link"
import DocumentViewer from "@/components/ui/document-viewer"
import VideoPlayer from "@/components/ui/video-player"
import type { SpeakingEngagement } from "@/types/speaking-engagement"

interface SpeakingDetailProps {
  engagement: SpeakingEngagement
  speakingEngagements: SpeakingEngagement[]
}

export default function SpeakingDetail({ engagement, speakingEngagements }: SpeakingDetailProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedDocument, setSelectedDocument] = useState<{
    title: string
    url: string
    type: "pdf" | "slides" | "doc"
    thumbnailUrl?: string
    totalPages?: number
  } | null>(null)
  const [selectedVideo, setSelectedVideo] = useState<{
    title: string
    url: string
  } | null>(null)

  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  // Group media by type
  const videos = engagement.media.filter((m) => m.type === "video" || m.type === "reel")
  const images = engagement.media.filter((m) => m.type === "image")
  const slides = engagement.media.filter((m) => m.type === "slides")
  const links = engagement.media.filter((m) => m.type === "link")
  const texts = engagement.media.filter((m) => m.type === "text")

  // Determine if we have media for tabs
  const hasMedia = videos.length > 0 || images.length > 0 || slides.length > 0 || links.length > 0

  // Format date
  const formattedDate = new Date(engagement.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div ref={containerRef} className="relative overflow-hidden bg-slate-950 pt-32 pb-16">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900/95 to-slate-800/90" />

        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/speaking">
              <Button variant="ghost" className="mb-6 text-slate-300 hover:text-white">
                <ChevronLeft className="mr-2 h-4 w-4" /> Back to All Speaking
              </Button>
            </Link>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Left Column - Event Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge className="bg-primary-600 text-white hover:bg-primary-700">
                  {engagement.eventType.charAt(0).toUpperCase() + engagement.eventType.slice(1)}
                </Badge>

                <Badge className="bg-secondary-600 text-white hover:bg-secondary-700">
                  {new Date(engagement.date).getFullYear()}
                </Badge>

                {engagement.isVirtual && (
                  <Badge className="bg-emerald-600 text-white hover:bg-emerald-700">Virtual Event</Badge>
                )}

                {engagement.status === "upcoming" && (
                  <Badge className="bg-amber-600 text-white hover:bg-amber-700">Upcoming</Badge>
                )}

                {engagement.accessType === "paid" && (
                  <Badge className="bg-purple-600 text-white hover:bg-purple-700">Premium Content</Badge>
                )}
              </div>

              <h1 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                {engagement.title}
              </h1>

              <p className="mt-4 text-xl font-medium text-secondary-400">{engagement.event}</p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-slate-300">
                  <Calendar className="h-5 w-5 text-secondary-400" />
                  <span>{formattedDate}</span>
                </div>

                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="h-5 w-5 text-secondary-400" />
                  <span>{engagement.location}</span>
                </div>

                {engagement.audience && (
                  <div className="flex items-center gap-3 text-slate-300">
                    <Users className="h-5 w-5 text-secondary-400" />
                    <span>{engagement.audience}</span>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {engagement.status === "upcoming" && engagement.registrationUrl && (
                  <Button
                    asChild
                    className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white hover:shadow-lg hover:shadow-primary-900/20"
                  >
                    <ExternalLink href={engagement.registrationUrl}>Register Now</ExternalLink>
                  </Button>
                )}

                {engagement.eventUrl && (
                  <Button
                    asChild
                    variant="outline"
                    className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                  >
                    <ExternalLink href={engagement.eventUrl} className="flex items-center gap-2">
                      <span>Event Website</span>
                    </ExternalLink>
                  </Button>
                )}
              </div>
            </motion.div>

            {/* Right Column - Featured Media */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              {engagement.media.find((m) => m.isPrimary)?.thumbnail ||
              (engagement.media.find((m) => m.isPrimary)?.type === "image" &&
                engagement.media.find((m) => m.isPrimary)?.url) ? (
                <div className="relative aspect-video w-full">
                  <Image
                    src={
                      engagement.media.find((m) => m.isPrimary)?.thumbnail ||
                      engagement.media.find((m) => m.isPrimary)?.url ||
                      "/placeholder.svg?height=720&width=1280&query=speaking engagement" ||
                      "/placeholder.svg" ||
                      "/placeholder.svg"
                    }
                    alt={engagement.title}
                    fill
                    className="object-cover"
                  />

                  {/* Play button overlay for video content */}
                  {engagement.media.find((m) => m.isPrimary)?.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <button
                        onClick={() => {
                          const primaryVideo = engagement.media.find((m) => m.isPrimary && m.type === "video")
                          if (primaryVideo && !primaryVideo.requiresPayment) {
                            setSelectedVideo({
                              title: primaryVideo.title || engagement.title,
                              url: primaryVideo.url,
                            })
                          } else if (primaryVideo && primaryVideo.requiresPayment) {
                            window.open(primaryVideo.paymentUrl || "#", "_blank")
                          }
                        }}
                        className="group"
                      >
                        <div className="rounded-full bg-white/20 p-1 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                          <div className="rounded-full bg-primary-600 p-4 transition-transform duration-300 group-hover:scale-110">
                            {engagement.media.find((m) => m.isPrimary)?.requiresPayment ? (
                              <Lock className="h-8 w-8 text-white" />
                            ) : (
                              <Play className="h-8 w-8 text-white" fill="white" />
                            )}
                          </div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex aspect-video w-full items-center justify-center bg-slate-800">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-700">
                      {engagement.eventType === "keynote" ? (
                        <Mic className="h-8 w-8 text-slate-300" />
                      ) : engagement.eventType === "panel" ? (
                        <Users className="h-8 w-8 text-slate-300" />
                      ) : (
                        <Calendar className="h-8 w-8 text-slate-300" />
                      )}
                    </div>
                    <p className="text-slate-300">No preview available</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Document Viewer Modal */}
      {selectedDocument && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-5xl">
            <DocumentViewer
              title={selectedDocument.title}
              url={selectedDocument.url}
              type={selectedDocument.type}
              thumbnailUrl={selectedDocument.thumbnailUrl}
              totalPages={selectedDocument.totalPages || 1}
              onClose={() => setSelectedDocument(null)}
              isModal={true}
            />
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {selectedVideo && (
        <VideoPlayer videoUrl={selectedVideo.url} title={selectedVideo.title} onClose={() => setSelectedVideo(null)} />
      )}

      {/* Content Section */}
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content - Left 2/3 */}
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              {/* Tabs Navigation */}
              <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
                <div className="border-b border-slate-200">
                  <TabsList className="h-auto justify-start rounded-none bg-transparent p-0">
                    <TabsTrigger
                      value="overview"
                      className="rounded-none border-b-2 border-transparent px-4 py-3 data-[state=active]:border-primary-600 data-[state=active]:bg-transparent data-[state=active]:text-primary-600 data-[state=active]:shadow-none"
                    >
                      Overview
                    </TabsTrigger>

                    {hasMedia && (
                      <TabsTrigger
                        value="media"
                        className="rounded-none border-b-2 border-transparent px-4 py-3 data-[state=active]:border-primary-600 data-[state=active]:bg-transparent data-[state=active]:text-primary-600 data-[state=active]:shadow-none"
                      >
                        Media & Resources
                      </TabsTrigger>
                    )}

                    {engagement.topics && engagement.topics.length > 0 && (
                      <TabsTrigger
                        value="topics"
                        className="rounded-none border-b-2 border-transparent px-4 py-3 data-[state=active]:border-primary-600 data-[state=active]:bg-transparent data-[state=active]:text-primary-600 data-[state=active]:shadow-none"
                      >
                        Topics
                      </TabsTrigger>
                    )}
                  </TabsList>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                  <TabsContent value="overview" className="mt-0">
                    <div className="prose prose-slate max-w-none">
                      <h2 className="text-2xl font-bold text-slate-900">About This Event</h2>

                      <p className="text-lg text-slate-700">{engagement.description}</p>

                      {engagement.longDescription &&
                        engagement.longDescription.map((paragraph, index) => (
                          <p key={index} className="text-slate-700">
                            {paragraph}
                          </p>
                        ))}
                    </div>

                    {engagement.testimonials && engagement.testimonials.length > 0 && (
                      <div className="mt-12">
                        <h3 className="mb-6 text-xl font-bold text-slate-900">Testimonials</h3>

                        <div className="space-y-6">
                          {engagement.testimonials.map((testimonial, index) => (
                            <div key={index} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                              <p className="mb-4 text-lg italic text-slate-700">&qote;{testimonial.quote}&quote;</p>

                              <div className="flex items-center gap-3">
                                {testimonial.image && (
                                  <div className="relative h-10 w-10 overflow-hidden rounded-full">
                                    <Image
                                      src={testimonial.image || "/placeholder.svg?height=40&width=40&query=person"}
                                      alt={testimonial.author}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                )}

                                <div>
                                  <p className="font-medium text-slate-900">{testimonial.author}</p>
                                  {testimonial.role && <p className="text-sm text-slate-600">{testimonial.role}</p>}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="media" className="mt-0">
                    <div className="space-y-12">
                      {/* Videos Section */}
                      {videos.length > 0 && (
                        <div>
                          <h2 className="mb-6 text-2xl font-bold text-slate-900">Videos</h2>

                          <div className="grid gap-6 sm:grid-cols-2">
                            {videos.map((video, index) => (
                              <div
                                key={index}
                                className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
                              >
                                <div className="relative aspect-video w-full">
                                  <Image
                                    src={
                                      video.thumbnail || "/placeholder.svg?height=720&width=1280&query=video thumbnail"
                                    }
                                    alt={video.title || engagement.title}
                                    fill
                                    className="object-cover"
                                  />

                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <button
                                      onClick={() => {
                                        if (!video.requiresPayment) {
                                          setSelectedVideo({
                                            title: video.title || engagement.title,
                                            url: video.url,
                                          })
                                        } else {
                                          window.open(video.paymentUrl || "#", "_blank")
                                        }
                                      }}
                                      className="group/btn"
                                    >
                                      <div className="rounded-full bg-white/20 p-1 backdrop-blur-sm transition-transform duration-300 group-hover/btn:scale-110">
                                        <div className="rounded-full bg-primary-600 p-3 transition-transform duration-300 group-hover/btn:scale-110">
                                          {video.requiresPayment ? (
                                            <Lock className="h-6 w-6 text-white" />
                                          ) : (
                                            <Play className="h-6 w-6 text-white" fill="white" />
                                          )}
                                        </div>
                                      </div>
                                    </button>
                                  </div>

                                  {video.duration && (
                                    <div className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-1 text-xs text-white">
                                      {video.duration}
                                    </div>
                                  )}
                                </div>

                                <div className="p-4">
                                  <h3 className="font-medium text-slate-900">{video.title || "Watch Video"}</h3>

                                  {video.requiresPayment && (
                                    <div className="mt-2 flex items-center gap-2">
                                      <Badge className="bg-purple-100 text-purple-800">Premium Content</Badge>
                                      <ExternalLink
                                        href={video.paymentUrl || "#"}
                                        className="text-sm font-medium text-primary-600 hover:text-primary-700"
                                      >
                                        Purchase Access
                                      </ExternalLink>
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Images Section */}
                      {images.length > 0 && (
                        <div>
                          <h2 className="mb-6 text-2xl font-bold text-slate-900">Images</h2>

                          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                            {images.map((image, index) => (
                              <div
                                key={index}
                                className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
                              >
                                <div className="relative aspect-video w-full">
                                  <Image
                                    src={image.url || "/placeholder.svg?height=720&width=1280&query=event image"}
                                    alt={image.title || `${engagement.title} - Image ${index + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                  />
                                </div>

                                {image.title && (
                                  <div className="p-3">
                                    <p className="text-sm text-slate-700">{image.title}</p>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Slides Section */}
                      {slides.length > 0 && (
                        <div>
                          <h2 className="mb-6 text-2xl font-bold text-slate-900">Presentation Slides</h2>

                          <div className="space-y-4">
                            {slides.map((slide, index) => (
                              <div
                                key={index}
                                className="flex flex-col md:flex-row items-center justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100">
                                    <FileText className="h-5 w-5 text-primary-600" />
                                  </div>

                                  <div>
                                    <h3 className="font-medium text-slate-900">
                                      {slide.title || "Presentation Slides"}
                                    </h3>
                                    {slide.fileSize && slide.fileType && (
                                      <p className="text-xs text-slate-500">
                                        {slide.fileType} • {slide.fileSize}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                <div className="flex gap-2 mt-3 md:mt-0">
                                  <Button
                                    variant="outline"
                                    className="border-slate-200 text-primary-600 hover:bg-primary-50 hover:text-primary-700"
                                    onClick={() =>
                                      setSelectedDocument({
                                        title: slide.title || "Presentation Slides",
                                        url: slide.url,
                                        type: "slides",
                                        thumbnailUrl: slide.thumbnail,
                                        totalPages: slide.totalPages || 10,
                                      })
                                    }
                                  >
                                    View Online
                                  </Button>

                                  <Button
                                    asChild
                                    variant="outline"
                                    className="border-slate-200 text-primary-600 hover:bg-primary-50 hover:text-primary-700"
                                  >
                                    <ExternalLink href={slide.url} className="flex items-center gap-2">
                                      <span>Download</span>
                                      <Download className="h-4 w-4" />
                                    </ExternalLink>
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Links Section */}
                      {links.length > 0 && (
                        <div>
                          <h2 className="mb-6 text-2xl font-bold text-slate-900">Additional Resources</h2>

                          <div className="space-y-4">
                            {links.map((link, index) => (
                              <div
                                key={index}
                                className="flex flex-col md:flex-row items-center justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-100">
                                    <LinkIcon className="h-5 w-5 text-secondary-600" />
                                  </div>

                                  <div>
                                    <h3 className="font-medium text-slate-900">{link.title || "External Resource"}</h3>
                                    {link.description && <p className="text-xs text-slate-500">{link.description}</p>}
                                  </div>
                                </div>

                                <Button
                                  asChild
                                  variant="outline"
                                  className="border-slate-200 text-primary-600 hover:bg-primary-50 hover:text-primary-700 mt-3 md:mt-0"
                                >
                                  <ExternalLink href={link.url} className="flex items-center gap-2">
                                    <span>View Resource</span>
                                  </ExternalLink>
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="topics" className="mt-0">
                    <div>
                      <h2 className="mb-6 text-2xl font-bold text-slate-900">Topics Covered</h2>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {engagement.topics?.map((topic, index) => (
                          <div key={index} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                            <h3 className="font-medium text-slate-900">{topic}</h3>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </div>

          {/* Sidebar - Right 1/3 */}
          <div>
            <div className="space-y-6">
              {/* Event Status */}
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-bold text-slate-900">Event Status</h3>

                <div className="rounded-lg bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-700">Status:</span>
                    <Badge
                      className={`
                      ${
                        engagement.status === "upcoming"
                          ? "bg-amber-100 text-amber-800"
                          : engagement.status === "ongoing"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-800"
                      }
                    `}
                    >
                      {engagement.status.charAt(0).toUpperCase() + engagement.status.slice(1)}
                    </Badge>
                  </div>

                  {engagement.status === "upcoming" && (
                    <div className="mt-4">
                      <p className="text-sm text-slate-600">This event is scheduled for {formattedDate}.</p>

                      {engagement.registrationUrl && (
                        <Button
                          asChild
                          className="mt-4 w-full bg-gradient-to-r from-secondary-600 to-primary-600 text-white"
                        >
                          <ExternalLink href={engagement.registrationUrl}>Register Now</ExternalLink>
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Related Engagements */}
              {engagement.relatedEngagements && engagement.relatedEngagements.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-lg font-bold text-slate-900">Related Speaking Engagements</h3>

                  <div className="space-y-4">
                    {engagement.relatedEngagements?.map((relatedId) => {
                      const relatedEngagement = speakingEngagements.find((e) => e.id === relatedId)
                      if (!relatedEngagement) return null

                      return (
                        <div key={relatedId} className="group flex gap-3">
                          <div className="relative h-16 w-24 flex-shrink-0 overflow-hidden rounded-md">
                            {relatedEngagement.media.find((m) => m.isPrimary)?.thumbnail ? (
                              <Image
                                src={
                                  relatedEngagement.media.find((m) => m.isPrimary)?.thumbnail ||
                                  "/placeholder.svg?height=64&width=96&query=event thumbnail" ||
                                  "/placeholder.svg" ||
                                  "/placeholder.svg"
                                }
                                alt={relatedEngagement.title}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-slate-100">
                                <Calendar className="h-6 w-6 text-slate-400" />
                              </div>
                            )}
                          </div>

                          <div>
                            <Link
                              href={`/speaking/${relatedEngagement.slug}`}
                              className="font-medium text-slate-900 hover:text-primary-600"
                            >
                              {relatedEngagement.title}
                            </Link>
                            <p className="text-sm text-slate-500">{relatedEngagement.event}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Tags */}
              {engagement.tags && engagement.tags.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-lg font-bold text-slate-900">Tags</h3>

                  <div className="flex flex-wrap gap-2">
                    {engagement.tags.map((tag, index) => (
                      <Badge key={index} className="bg-slate-100 text-slate-800 hover:bg-slate-200">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Share */}
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-lg font-bold text-slate-900">Share This Event</h3>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1 border-slate-200 text-slate-700 hover:bg-slate-50"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        window.open(
                          `https://twitter.com/intent/tweet?text=${encodeURIComponent(engagement.title)}&url=${encodeURIComponent(window.location.href)}`,
                          "_blank",
                        )
                      }
                    }}
                  >
                    Twitter
                  </Button>

                  <Button
                    variant="outline"
                    className="flex-1 border-slate-200 text-slate-700 hover:bg-slate-50"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        window.open(
                          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
                          "_blank",
                        )
                      }
                    }}
                  >
                    LinkedIn
                  </Button>

                  <Button
                    variant="outline"
                    className="flex-1 border-slate-200 text-slate-700 hover:bg-slate-50"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        navigator.clipboard.writeText(window.location.href)
                        alert("Link copied to clipboard!")
                      }
                    }}
                  >
                    Copy Link
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-12 text-center">
          <Button asChild variant="outline" className="border-slate-200 hover:bg-slate-50">
            <Link href="/speaking">
              <ChevronLeft className="mr-2 h-4 w-4" /> Back to All Speaking Engagements
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
