"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, MapPin, ArrowRight, Download, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "@/components/ui/external-link"
import type { SpeakingEngagement } from "@/types/speaking-engagement"
import DocumentViewer from "@/components/ui/document-viewer"

interface SpeakingCardProps {
  engagement: SpeakingEngagement
}

export default function SpeakingCard({ engagement }: SpeakingCardProps) {
  const [showDocumentViewer, setShowDocumentViewer] = useState(false)
  const [selectedDocument, setSelectedDocument] = useState<{
    title: string
    url: string
    type: "pdf" | "slides" | "doc"
    thumbnailUrl?: string
    totalPages?: number
  } | null>(null)

  const handleViewDocument = (
    title: string,
    url: string,
    type: "pdf" | "slides" | "doc",
    thumbnailUrl?: string,
    totalPages?: number,
  ) => {
    setSelectedDocument({
      title,
      url,
      type,
      thumbnailUrl,
      totalPages: totalPages || 1,
    })
    setShowDocumentViewer(true)
  }

  return (
    <>
      {/* Document Viewer Modal */}
      {showDocumentViewer && selectedDocument && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-5xl">
            <DocumentViewer
              title={selectedDocument.title}
              url={selectedDocument.url}
              type={selectedDocument.type}
              thumbnailUrl={selectedDocument.thumbnailUrl}
              totalPages={selectedDocument.totalPages}
              onClose={() => setShowDocumentViewer(false)}
              isModal={true}
            />
          </div>
        </div>
      )}

      <div className="group relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800/70 backdrop-blur-sm shadow-md transition-all duration-300 hover:shadow-xl">
        <div className="flex flex-col h-full">
          {/* Card Header with Image */}
          <div className="relative h-48">
            {engagement.media.find((m) => m.isPrimary && m.type === "image")?.url ? (
              <Image
                src={
                  engagement.media.find((m) => m.isPrimary && m.type === "image")?.url ||
                  "/placeholder.svg?height=400&width=600&query=speaking engagement"
                }
                alt={engagement.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary-900/50 to-secondary-900/50">
                <Calendar className="h-16 w-16 text-primary-400" />
              </div>
            )}

            {/* Event Type Badge */}
            <div className="absolute left-4 top-4">
              <Badge className="bg-primary-500/90 hover:bg-primary-500 text-white" variant="secondary">
                {engagement.eventType.charAt(0).toUpperCase() + engagement.eventType.slice(1)}
              </Badge>
            </div>

            {/* Virtual Badge if applicable */}
            {engagement.isVirtual && (
              <div className="absolute right-4 top-4">
                <Badge className="bg-emerald-500/90 hover:bg-emerald-500 text-white" variant="secondary">
                  Virtual
                </Badge>
              </div>
            )}

            {/* Date Overlay */}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-slate-900/90 to-transparent p-4">
              <div className="flex items-center gap-2 text-white">
                <Calendar className="h-4 w-4 text-primary-400" />
                <span>
                  {new Date(engagement.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Card Content */}
          <div className="flex flex-1 bg-black/70 flex-col p-6">
            <h3 className="mb-2 font-playfair text-xl font-bold text-white group-hover:text-primary-400 line-clamp-2">
              {engagement.title}
            </h3>
            <p className="mb-3 text-primary-400 font-medium">{engagement.event}</p>

            <div className="mb-4 flex items-center gap-2 text-sm text-slate-300">
              <MapPin className="h-4 w-4 text-primary-400" />
              <span>{engagement.location}</span>
            </div>

            <p className="mb-6 text-slate-300 line-clamp-3">{engagement.description}</p>

            {/* Card Actions */}
            <div className="mt-auto flex flex-wrap gap-2">
              <Button
                asChild
                variant="outline"
                className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none"
              >
                <Link href={`/speaking/${engagement.slug}`} className="flex items-center gap-2">
                  <span>Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              {engagement.media.find((m) => m.type === "slides")?.url && (
                <>
                  <Button
                    variant="outline"
                    className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600"
                    onClick={() =>
                      handleViewDocument(
                        engagement.media.find((m) => m.type === "slides")?.title || `${engagement.title} - Slides`,
                        engagement.media.find((m) => m.type === "slides")?.url || "",
                        "slides",
                        engagement.media.find((m) => m.type === "slides")?.thumbnail,
                        10, // Default value, would be dynamic in real implementation
                      )
                    }
                  >
                    <span className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      View
                    </span>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600"
                  >
                    <ExternalLink
                      href={engagement.media.find((m) => m.type === "slides")?.url || "#"}
                      className="flex items-center gap-2"
                      download
                    >
                      <Download className="h-4 w-4" />
                      <span className="sr-only md:not-sr-only">Download</span>
                    </ExternalLink>
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Hover effect */}
          <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-secondary-500 to-primary-500 transition-all duration-300 group-hover:w-full" />
        </div>
      </div>
    </>
  )
}
