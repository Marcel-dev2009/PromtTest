"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ArrowRight, Mic } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SpeakingCTA() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.6 })

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-slate-950 py-24 md:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />

        {/* Animated shapes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.2 } : { opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-primary-800/10 blur-[100px]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.2 } : { opacity: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-secondary-700/10 blur-[100px]"
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm md:p-12"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-secondary-600/20 to-primary-600/20 backdrop-blur-sm">
            <Mic className="h-8 w-8 text-white" />
          </div>

          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl">Book for Your Next Event</h2>

          <p className="mt-6 text-lg text-slate-300">
            Looking for a speaker who can inspire and educate your audience on technology, leadership, and innovation?
            Let&apos;s discuss how I can contribute to your next event.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              className="w-full bg-gradient-to-r from-secondary-600 to-primary-600 text-white hover:shadow-lg hover:shadow-primary-900/20 sm:w-auto"
            >
              <Link href="/contact" className="flex items-center gap-2">
                <span>Book for Speaking</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              <Link href="/speaking-topics" className="flex items-center gap-2">
                <span>View Speaking Topics</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
