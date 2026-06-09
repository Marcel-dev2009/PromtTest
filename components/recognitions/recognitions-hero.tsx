"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Award, FileCheck, Newspaper, Star } from "lucide-react"

export default function RecognitionsHero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-slate-900 py-24 md:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800/90" />

        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-1/4 -left-20 h-[400px] w-[400px] rounded-full bg-primary-800/20 blur-[100px]"
          animate={{
            x: [0, 40, 0],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-1/4 -right-20 h-[400px] w-[400px] rounded-full bg-secondary-700/20 blur-[100px]"
          animate={{
            x: [0, -40, 0],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              <span className="block">Awards & Recognitions</span>
            </h1>
            <p className="mt-6 text-xl text-slate-300">
              A showcase of professional achievements, certifications, and press coverage
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4"
          >
            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary-900/50 text-primary-400">
                <Award className="h-6 w-6" />
              </div>
              <div className="text-2xl font-bold text-white">12+</div>
              <div className="text-sm text-slate-400">Awards</div>
            </div>

            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-secondary-900/50 text-secondary-400">
                <FileCheck className="h-6 w-6" />
              </div>
              <div className="text-2xl font-bold text-white">20+</div>
              <div className="text-sm text-slate-400">Certifications</div>
            </div>

            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-amber-900/50 text-amber-400">
                <Newspaper className="h-6 w-6" />
              </div>
              <div className="text-2xl font-bold text-white">15+</div>
              <div className="text-sm text-slate-400">Press Features</div>
            </div>

            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-900/50 text-emerald-400">
                <Star className="h-6 w-6" />
              </div>
              <div className="text-2xl font-bold text-white">8+</div>
              <div className="text-sm text-slate-400">Years</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
    </section>
  )
}
