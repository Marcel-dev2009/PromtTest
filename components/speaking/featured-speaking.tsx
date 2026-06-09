"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Calendar, MapPin, ExternalLink, Play, Mic } from "lucide-react"
import { Button } from "@/components/ui/button"
// import { speakingEngagements } from "@/components/data/speaking-engagements"
import { speakingEngagements } from "@/data/speaking-engagements"

// Get featured engagements
const featuredEngagements = speakingEngagements
  .filter((engagement) => engagement.featured && engagement.status === "past")
  .slice(0, 3)

export default function FeaturedSpeaking() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-white py-24 md:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute left-0 bottom-1/4 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-20 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-playfair text-3xl font-bold text-slate-900 md:text-4xl lg:text-5xl">Featured Speaking</h2>
          <p className="mt-6 text-lg text-slate-600">Highlights from my most impactful presentations and events</p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-500 to-primary-500 mx-auto rounded-full" />
        </motion.div>

        {/* Featured Speaking Engagements */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredEngagements.map((engagement, index) => (
            <motion.div
              key={engagement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:shadow-xl"
            >
              {/* Engagement Image/Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                {engagement.media.find((m) => m.isPrimary)?.thumbnail ? (
                  <Image
                    src={engagement.media.find((m) => m.isPrimary)?.thumbnail || "/placeholder.svg"}
                    alt={engagement.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-100">
                    <Mic className="h-12 w-12 text-slate-400" />
                  </div>
                )}

                {/* Video play button overlay for video content */}
                {engagement.media.find((m) => m.isPrimary)?.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="rounded-full bg-white/20 p-1 backdrop-blur-sm">
                      <div className="rounded-full bg-primary-600 p-3">
                        <Play className="h-8 w-8 text-white" fill="white" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Engagement Details */}
              <div className="p-6">
                <h3 className="font-playfair text-xl font-bold text-slate-900 group-hover:text-primary-600">
                  {engagement.title}
                </h3>
                <p className="mt-2 text-lg font-medium text-primary-600">{engagement.event}</p>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar className="h-4 w-4 text-primary-500" />
                    <span>
                      {new Date(engagement.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="h-4 w-4 text-primary-500" />
                    <span>{engagement.location}</span>
                  </div>
                </div>

                <p className="mt-4 text-slate-700">{engagement.description}</p>

                <div className="mt-6">
                  <Button
                    asChild
                    variant="outline"
                    className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none"
                  >
                    <Link href={`/speaking/${engagement.slug}`} className="flex items-center justify-center gap-2">
                      <span>View Details</span>
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Hover effect */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-secondary-500 to-primary-500 transition-all duration-300 group-hover:w-full" />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Button asChild
            className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600">
            <Link href="#archive">
              View All Past Events <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
