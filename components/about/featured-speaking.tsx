"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Calendar, MapPin, ExternalLink, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { speakingEngagements } from "@/data/speaking-engagements"

// Get featured engagements for the about page
const featuredEngagements = speakingEngagements
  .filter((engagement) => engagement.featured && engagement.status === "past")
  .slice(0, 3)

export default function FeaturedSpeaking() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-slate-950 py-24 md:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />

        {/* Animated shapes */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={isInView ? { y: -100, opacity: 1 } : { y: 100, opacity: 0 }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-primary-800/10 blur-[100px]"
        />
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={isInView ? { y: 100, opacity: 1 } : { y: -100, opacity: 0 }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-secondary-700/10 blur-[100px]"
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-primary-700/20 to-transparent" />
        <div className="absolute left-0 bottom-1/4 h-px w-full bg-gradient-to-r from-transparent via-secondary-700/20 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-20 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">Speaking Engagements</h2>
          <p className="mt-6 text-lg text-slate-300">
            Inspiring audiences worldwide with insights on technology, leadership, and innovation.
          </p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </motion.div>

        {/* Featured Speaking Engagements */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {featuredEngagements.map((engagement, index) => (
            <motion.div
              key={engagement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              {/* Engagement Image */}
              <div className="relative aspect-video overflow-hidden">
                {engagement.media.find((m) => m.isPrimary)?.thumbnail ||
                (engagement.media.find((m) => m.isPrimary)?.type === "image" &&
                  engagement.media.find((m) => m.isPrimary)?.url) ? (
                  <Image
                    src={
                      engagement.media.find((m) => m.isPrimary)?.thumbnail ||
                      engagement.media.find((m) => m.isPrimary)?.url ||
                      "/placeholder.svg" ||
                      "/placeholder.svg"
                    }
                    alt={engagement.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-800">
                    <Calendar className="h-12 w-12 text-slate-600" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

                {/* Play button overlay for video content */}
                {engagement.media.find((m) => m.isPrimary)?.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="rounded-full bg-white/20 p-1 backdrop-blur-sm">
                      <div className="rounded-full bg-secondary-700 p-3">
                        <Play className="h-8 w-8 text-white" fill="white" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Engagement Details */}
              <div className="p-6">
                <h3 className="font-playfair text-xl font-bold text-white">{engagement.title}</h3>
                <p className="mt-2 text-lg font-medium text-secondary-400">{engagement.event}</p>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <Calendar className="h-4 w-4 text-secondary-400" />
                    <span>
                      {new Date(engagement.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <MapPin className="h-4 w-4 text-secondary-400" />
                    <span>{engagement.location}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link href={`/speaking/${engagement.slug}`} className="flex items-center justify-center gap-2">
                      <span>View Details</span>
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Hover effect */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-secondary-700 to-primary-700 transition-all duration-300 group-hover:w-full" />
            </motion.div>
          ))}
        </div>

        {/* View More/Less Button */}
        <div className="text-center">
          <Button
            asChild
            variant="outline"
            className="group border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/speaking" className="flex items-center gap-2">
              View All Speaking Engagements
              <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
