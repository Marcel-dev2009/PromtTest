"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function AboutHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-slate-950 py-20"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/10 to-slate-950" />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Animated orbs */}
        <motion.div
          animate={{
            x: [0, 20, 0],
            y: [0, -20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute -bottom-20 right-20 h-60 w-60 rounded-full bg-primary-800/10 blur-[100px]"
        />
        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
          className="absolute -left-20 top-20 h-60 w-60 rounded-full bg-secondary-700/10 blur-[100px]"
        />
      </div>

      {/* Hero Content */}
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text Content */}
          <motion.div style={{ y, opacity, scale }} className="max-w-2xl text-center lg:text-left">
            <div className="mb-6 flex flex-wrap justify-center gap-2 lg:justify-start">
              <Badge className="bg-secondary-600 text-white">Tech Expert</Badge>
              <Badge className="bg-primary-600 text-white">Youth Leader</Badge>
              <Badge className="bg-purple-600 text-white">Global Changemaker</Badge>
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
              <span className="block">The Story Behind</span>
              <span className="mt-2 block bg-gradient-to-r from-secondary-400 to-primary-400 bg-clip-text text-transparent">
                Owoh Rejoice
              </span>
            </h1>

            <p className="mb-8 text-lg text-slate-300 sm:text-xl">
              A visionary youth leader, digital innovator, and changemaker recognized for bridging the gap between
              technology, leadership, education, and global impact.
            </p>

            <div className="flex flex-col items-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0 lg:justify-start">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="relative h-0.5 w-20 bg-gradient-to-r from-secondary-500 to-primary-500"
              >
                <motion.div
                  animate={{ x: [0, 100, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  className="absolute -top-1 h-3 w-3 rounded-full bg-secondary-500"
                />
              </motion.div>
              <p className="text-slate-400">
                Inspiring the next generation of leaders through technology and innovation
              </p>
            </div>
          </motion.div>

          {/* Profile Image with Animated Elements */}
          <motion.div
            style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]), opacity }}
            className="relative mx-auto flex justify-center lg:mx-0"
          >
            <div className="relative h-[450px] w-[350px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 shadow-2xl">
              <Image src="/placeholder.svg?key=ujoe1" alt="Owoh Rejoice" fill className="object-cover" priority />

              {/* Animated decorative elements */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute -right-6 -top-6 h-24 w-24 rounded-full border border-white/10 bg-gradient-to-br from-secondary-500/20 to-primary-500/20 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full border border-white/10 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 backdrop-blur-sm"
              />

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                className="absolute -left-10 top-1/4 rounded-lg border border-white/10 bg-slate-900/80 p-3 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-500/20">
                    <span className="text-xs font-bold text-secondary-400">10+</span>
                  </div>
                  <span className="text-sm text-white">Years Experience</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 }}
                className="absolute -right-10 top-2/3 rounded-lg border border-white/10 bg-slate-900/80 p-3 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500/20">
                    <span className="text-xs font-bold text-primary-400">20+</span>
                  </div>
                  <span className="text-sm text-white">Global Projects</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center"
        >
          <span className="mb-2 text-sm text-slate-400">Scroll to discover</span>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}>
            <ChevronDown className="h-6 w-6 text-slate-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
