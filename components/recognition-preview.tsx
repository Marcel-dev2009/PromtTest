"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ExternalLink, FileCheck, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"

// Featured recognitions for the landing page
const featuredRecognitions = [
  {
    id: "foya-under-30-award",
    type: "award",
    title: "Mediapreneur of the Year - Under 30",
    category: "Technology & Innovation",
    year: "2024",
    image: "https://res.cloudinary.com/dmkibpczg/image/upload/v1762405797/owohrejoice_gmail.comNomineeCert_1_ri9t8p.png",
    description:
      "Recognized as a Final Phase Nominee for outstanding contributions in media entrepreneurship and digital innovation. Honored among emerging leaders shaping the future of technology and media.",
  },
]

type RecognitionItem = {
  id: string
  type: "award" | "certification" | "press"
  title: string
  category: string
  year?: string
  image: string
  description: string
}

export default function RecognitionPreview({ items }: { items?: RecognitionItem[] }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const data = items && items.length > 0 ? items : featuredRecognitions

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />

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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <span className="relative inline-block">
              <span className="relative z-10">Awards & Certifications</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-500/30"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">Celebrating professional achievements and credentials</p>
        </motion.div>

        {/* Featured Recognitions */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800 shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-primary-700/30 to-secondary-700/30 opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-30" />

              <div className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-secondary-700/30 to-primary-700/30 text-white">
                    {item.type === "award" ? <Trophy className="h-6 w-6" /> : <FileCheck className="h-6 w-6" />}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-400">{item.category}</div>
                    <div className="text-sm font-medium text-white">{item.year}</div>
                  </div>
                </div>

                <h3 className="mb-3 text-xl font-bold text-white group-hover:text-primary-400">{item.title}</h3>
                <p className="mb-6 text-slate-300">{item.description}</p>

                <Link href={`/recognitions/${item.id}`} className="inline-block">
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
            <Link href="/recognitions">
              View All Recognitions <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
