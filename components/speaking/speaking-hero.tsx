"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Mic, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { speakingEngagements } from "@/components/data/speaking-engagements"

// Calculate statistics
const stats = {
  totalEvents: speakingEngagements.length,
  countries: new Set(speakingEngagements.map((e) => e.location.split(",").pop()?.trim())).size,
  totalAudience: speakingEngagements.reduce((sum, event) => {
    const audienceStr = event.audience || ""
    const match = audienceStr.match(/(\d+)[+]?/)
    return sum + (match ? Number.parseInt(match[1], 10) : 0)
  }, 0),
  upcomingEvents: speakingEngagements.filter((e) => e.status === "upcoming").length,
}

export default function SpeakingHero() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} className="relative overflow-hidden bg-slate-950 pt-40 pb-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />

        {/* Animated shapes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 1.5 }}
          className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-primary-800/10 blur-[100px]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-secondary-700/10 blur-[100px]"
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-primary-700/20 to-transparent" />
        <div className="absolute left-0 bottom-1/4 h-px w-full bg-gradient-to-r from-transparent via-secondary-700/20 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm font-medium text-white backdrop-blur-sm">
              <Mic className="mr-2 h-4 w-4 text-secondary-400" />
              <span>Speaking Engagements</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-playfair text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Inspiring Audiences <span className="text-secondary-400">Worldwide</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-slate-300 md:text-xl"
          >
            Sharing insights on technology, leadership, and innovation at conferences, workshops, and events around the
            globe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10"
          >
            <Button
              asChild
              className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white hover:shadow-lg hover:shadow-primary-900/20"
            >
              <Link href="#upcoming" className="flex items-center gap-2">
                <span>View Upcoming Events</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className="text-3xl font-bold text-white">{stats.totalEvents}+</div>
            <div className="mt-1 text-sm text-slate-400">Speaking Engagements</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className="text-3xl font-bold text-white">{stats.countries}+</div>
            <div className="mt-1 text-sm text-slate-400">Countries</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className="text-3xl font-bold text-white">{(stats.totalAudience / 1000).toFixed(0)}k+</div>
            <div className="mt-1 text-sm text-slate-400">Audience Members</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className="text-3xl font-bold text-white">{stats.upcomingEvents}</div>
            <div className="mt-1 text-sm text-slate-400">Upcoming Events</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
