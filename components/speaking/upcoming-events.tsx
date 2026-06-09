"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Calendar, MapPin, ArrowRight, Download, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "@/components/ui/external-link"
import DocumentViewer from "@/components/ui/document-viewer"
import { speakingEngagements } from "@/components/data/speaking-engagements"

// Get upcoming events
const upcomingEvents = speakingEngagements
  .filter((engagement) => engagement.status === "upcoming")
  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

export default function UpcomingEvents() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })
  const [selectedDocument, setSelectedDocument] = useState<{
    title: string
    url: string
    type: "pdf" | "slides" | "doc"
    thumbnailUrl?: string
    totalPages?: number
  } | null>(null)

  return (
    <section
      id="upcoming"
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-24 md:py-32"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-10 bg-[url('/subtle-grid-pattern.png')] bg-repeat" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/3 h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

        {/* Accent glow */}
        <div className="absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="absolute -right-20 bottom-1/4 h-72 w-72 rounded-full bg-secondary-500/20 blur-3xl" />
      </div>

      {/* Document Viewer Modal */}
      {selectedDocument && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-5xl">
            <DocumentViewer
              title={selectedDocument.title}
              url={selectedDocument.url}
              type={selectedDocument.type}
              thumbnailUrl={selectedDocument.thumbnailUrl}
              totalPages={selectedDocument.totalPages || 1}
            />
            <div className="mt-4 text-center">
              <Button variant="outline" onClick={() => setSelectedDocument(null)} className="bg-white">
                Close Viewer
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-16 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">Upcoming Events</h2>
          <p className="mt-6 text-lg text-slate-300">Join me at these upcoming speaking engagements and events</p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-500 to-primary-500 mx-auto rounded-full" />
        </motion.div>

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 ? (
          <div className="space-y-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Event Image/Flyer */}
                  <div className="relative h-48 w-full md:h-auto md:w-1/3">
                    {event.media.find((m) => m.isPrimary && m.type === "image")?.url ? (
                      <Image
                        src={
                          event.media.find((m) => m.isPrimary && m.type === "image")?.url ||
                          "/placeholder.svg?height=400&width=600&query=upcoming event"
                        }
                        alt={event.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100">
                        <Calendar className="h-16 w-16 text-primary-400" />
                      </div>
                    )}
                  </div>

                  {/* Event Details */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="mb-4 flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-800">
                          {event.eventType.charAt(0).toUpperCase() + event.eventType.slice(1)}
                        </span>
                        <span className="rounded-full bg-secondary-100 px-3 py-1 text-sm font-medium text-secondary-800">
                          {new Date(event.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </span>
                        {event.isVirtual && (
                          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800">
                            Virtual Event
                          </span>
                        )}
                      </div>

                      <h3 className="mb-2 font-playfair text-2xl font-bold text-slate-900 group-hover:text-primary-600">
                        {event.title}
                      </h3>
                      <p className="mb-2 text-lg font-medium text-primary-600">{event.event}</p>

                      <div className="mb-4 flex items-center gap-2 text-sm text-slate-600">
                        <MapPin className="h-4 w-4 text-primary-500" />
                        <span>{event.location}</span>
                      </div>

                      <p className="text-slate-700">{event.description}</p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {event.registrationUrl && (
                        <Button asChild className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white">
                          <ExternalLink href={event.registrationUrl} className="flex items-center gap-2">
                            <span>Register Now</span>
                            <ArrowRight className="h-4 w-4" />
                          </ExternalLink>
                        </Button>
                      )}

                      <Button
                        asChild
                        variant="outline"
                        className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600"
                      >
                        <Link href={`/speaking/${event.slug}`} className="flex items-center gap-2">
                          <span>Event Details</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>

                      {event.media.find((m) => m.type === "slides")?.url && (
                        <>
                          <Button
                            variant="outline"
                            className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600"
                            onClick={() =>
                              setSelectedDocument({
                                title: event.media.find((m) => m.type === "slides")?.title || `${event.title} - Slides`,
                                url: event.media.find((m) => m.type === "slides")?.url || "",
                                type: "slides",
                                thumbnailUrl: event.media.find((m) => m.type === "slides")?.thumbnail,
                                totalPages: 10, // Default value, would be dynamic in real implementation
                              })
                            }
                          >
                            <span className="flex items-center gap-2">
                              <Eye className="h-4 w-4" />
                              View Slides
                            </span>
                          </Button>

                          <Button
                            asChild
                            variant="outline"
                            className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600"
                          >
                            <ExternalLink
                              href={event.media.find((m) => m.type === "slides")?.url || "#"}
                              className="flex items-center gap-2"
                              download
                            >
                              <span>Download Slides</span>
                              <Download className="h-4 w-4" />
                            </ExternalLink>
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Hover effect */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-secondary-500 to-primary-500 transition-all duration-300 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm p-8 text-center shadow-md"
          >
            <h3 className="text-xl font-bold text-white">No Upcoming Events</h3>
            <p className="mt-2 text-slate-300">Check back soon for new speaking engagements and events.</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
