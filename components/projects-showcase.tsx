"use client"
import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, AnimatePresence, PanInfo } from "framer-motion"
import { ArrowRight, ExternalLink, Code, ChevronRight, ChevronLeft, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
export interface ShowcaseProject {
  id: string
  title: string
  description: string
  category: string
  status: string
  image_url?: string
  image?: string
  tags: string[]
  link?: string
  code_link?: string
  showcase_featured: boolean
}

interface Props {
  projects: ShowcaseProject[]
}

export default function ProjectsShowcase({ projects }: Props) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isMounted, setIsMounted] = useState(false)  // ← add
  const containerRef = useRef<HTMLDivElement>(null)
  const autoPlayRef = useRef<NodeJS.Timeout | undefined>(undefined)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true)  // ← add
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const yReverse = useTransform(scrollYProgress, [0, 1], [-100, 100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  const featuredProjects = projects.filter((project) => project.showcase_featured)
  const activeProject = featuredProjects[activeIndex]

  // ... all your useEffects and handlers stay exactly the same ...

  // ← Move early return AFTER all hooks, guard with isMounted
  if (!featuredProjects.length) {
    return (
      <section className="relative overflow-hidden bg-slate-950 py-24 md:py-32">
        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl text-center">
            Featured Projects
          </h2>
          <p className="mt-6 text-lg text-slate-300 text-center">
            No showcase projects marked yet.
          </p>
        </div>
      </section>
    )
  }

  // ← Don't render scroll-dependent animations until mounted
  if (!isMounted) {
    return (
      <section ref={containerRef} className="relative overflow-hidden bg-slate-950 py-24 md:py-32">
        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl text-center">
            Featured Projects
          </h2>
        </div>
      </section>
    )
  }

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-slate-950 py-24 md:py-32">
      {/* rest of your JSX unchanged */}
    </section>
  )
}