"use client"

import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { ExternalLink, Calendar, MapPin, Mic } from "lucide-react"
import { Button } from "@/components/ui/button"
export interface SpeakingItem {
  id: string
  slug: string
  title: string
  event: string
  date?: string
  location?: string
  description: string
  media?: { url?: string; thumbnail?: string; is_primary?: boolean; type?: string }[]
}

export default function SpeakingEngagements({ items }: { items: SpeakingItem[] }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <span className="relative inline-block">
              <span className="relative z-10">Speaking Engagements</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-500/30"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Sharing insights and expertise at conferences and events worldwide
          </p>
        </motion.div>

        {/* Featured Engagements */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((engagement, index) => (
            <motion.div
              key={engagement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800 shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                {engagement.media?.find((m) => m.is_primary)?.thumbnail ||
                (engagement.media?.find((m) => m.is_primary)?.type === "image" &&
                  engagement.media?.find((m) => m.is_primary)?.url) ? (
                  <Image
                    src={
                      engagement.media?.find((m) => m.is_primary)?.thumbnail ||
                      engagement.media?.find((m) => m.is_primary)?.url ||
                      "/placeholder.svg"
                    }
                    alt={engagement.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-700">
                    <Mic className="h-12 w-12 text-slate-500" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60" />
              </div>

              <div className="p-6">
                <div className="mb-4 flex flex-col space-y-2">
                  <div className="flex items-center text-slate-400">
                    <Calendar className="mr-2 h-4 w-4" />
                    <span className="text-sm">
                      {engagement.date ? new Date(engagement.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }) : 'Date TBA'}
                    </span>
                  </div>
                  <div className="flex items-center text-slate-400">
                    <MapPin className="mr-2 h-4 w-4" />
                    <span className="text-sm">{engagement.location}</span>
                  </div>
                  <div className="flex items-center text-primary-400">
                    <Mic className="mr-2 h-4 w-4" />
                    <span className="text-sm font-medium">{engagement.event}</span>
                  </div>
                </div>

                <h3 className="mb-3 text-xl font-bold text-white group-hover:text-primary-400">{engagement.title}</h3>
                <p className="mb-6 text-slate-300">{engagement.description}</p>

                <Link href={`/speaking/${engagement.slug}`} className="inline-block">
                  <Button
                    variant="ghost"
                    className="group/btn border border-slate-600 text-slate-200 hover:bg-slate-700 hover:text-white"
                  >
                    <span>View Details</span>
                    <ExternalLink className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </div>

              {/* Bottom Accent */}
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
          <Button asChild className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white">
            <Link href="/speaking">
              View All Speaking Engagements <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
