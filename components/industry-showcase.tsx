/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform, AnimatePresence, PanInfo } from "framer-motion"
import { 
  ChevronRight, 
  ChevronLeft, 
  ExternalLink,
  Cpu,
  Sun,
  Users,
  GraduationCap,
  BookOpen,
  Crown,
  Pause,
  Play
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ExternalLinkModal } from "@/components/ui/external-link-modal"

// TypeScript interface for Industry
interface Industry {
  id: string
  name: string
  description: string
  image: string
  color: string
  icon: React.ComponentType<{ className?: string }>
  externalLink?: string
  achievements: string[]
}

// Industry data
// To customize external links, replace the externalLink URLs below with your actual Medium article URLs
const industries: Industry[] = [
  {
    id: "technology",
    name: "Technology",
    description:
      "Creating scalable digital products, Web3 solutions, and platforms that transform industries and drive global impact.",
    image: "https://res.cloudinary.com/dmkibpczg/image/upload/f_auto,q_auto,dpr_auto,w_auto,c_limit/u6dj6swcsglduxzxttb3_rny8oo",
    color: "from-primary-800 to-primary-700",
    icon: Cpu,
    externalLink: "https://medium.com/@owohrejoice/it-started-after-a-football-field-6cae5370b17c", // Add your Medium link here
    achievements: [
      "30+ Projects Delivered",
      "Web3 & API Solutions",
      "SaaS & Full-Stack Systems",
    ],
  },
  {
    id: "renewable-energy",
    name: "Renewable Energy",
    description:
      "Designing sustainable solar solutions that power communities and promote a future rooted in green innovation.",
    image: "https://res.cloudinary.com/dmkibpczg/image/upload/f_auto,q_auto,dpr_auto,w_auto,c_limit/vkang7hgbgprczc4xlcx_fcai2p",
    color: "from-secondary-700 to-secondary-600",
    icon: Sun,
    externalLink: "https://medium.com/@owohrejoice/-07a72ecdd85b", // Add your Medium link here
    achievements: [
      "Clean Energy Advocacy",
      "Residential & SME Projects",
      "Smart Load Calculators",
    ],
  },
  {
    id: "leadership",
    name: "Leadership & Governance",
    description:
      "Training changemakers and catalyzing leadership systems that birth influence, order, and intergenerational vision.",
    image: "https://res.cloudinary.com/dmkibpczg/image/upload/f_auto,q_auto,dpr_auto,w_auto,c_limit/63809_bw6xzg",
    color: "from-primary-800 to-primary-700",
    icon: Users,
    // externalLink: "https://medium.com/@rejoicecorporations/leadership-governance", // Add your Medium link here
    achievements: [
      "Global Mentorship Programs",
      "Leadership Intensives",
      "Institutional Consulting",
    ],
  },
  {
    id: "next-gen",
    name: "Next-Gen Empowerment",
    description:
      "Raising a generation of equipped, godly, and digitally-literate youth through programs, platforms, and mentorship.",
    image: "https://res.cloudinary.com/dmkibpczg/image/upload/f_auto,q_auto,dpr_auto,w_auto,c_limit/IMG_4731_yhyykb",
    color: "from-secondary-700 to-secondary-600",
    icon: GraduationCap,
    externalLink: "https://medium.com/@owohrejoice/the-unlikely-tech-guru-how-faith-fueled-my-tech-revolution-1ba4c05e3a69", // Add your Medium link here
    achievements: [
      "Teens Impact Summits",
      "Digital Skills Bootcamps",
      "Mentorship Frameworks",
    ],
  },
  {
    id: "kingdom",
    name: "Kingdom Strategy",
    description:
      "Building platforms, events, and movements rooted in divine intelligence — reforming culture through faith-driven innovation.",
    image: "https://res.cloudinary.com/dmkibpczg/image/upload/f_auto,q_auto,dpr_auto,w_auto,c_limit/v9eswohnizjmvkoh9bmd_forjy1",
    color: "from-secondary-700 to-secondary-600",
    icon: Crown,
    // externalLink: "https://medium.com/@owohrejoice/kingdom-strategy", 
    achievements: [
      "Faith-Based Movements",
      "National Events & Crusades",
      "Strategic Kingdom Alliances",
    ],
  },
];



export default function IndustryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const autoPlayRef = useRef<NodeJS.Timeout | undefined>(undefined)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  const activeIndustry = industries[activeIndex]

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying && isPlaying && !isModalOpen) {
      autoPlayRef.current = setInterval(() => {
        setDirection(1)
        setActiveIndex((prev) => (prev === industries.length - 1 ? 0 : prev + 1))
      }, 6000) // 6 seconds per slide
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current)
      }
    }
  }, [isAutoPlaying, isPlaying, isModalOpen, industries.length])

  // Pause auto-play when component is not visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsAutoPlaying(false)
      } else {
        setIsAutoPlaying(true)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  const handleNext = () => {
    setDirection(1)
    setActiveIndex((prev) => (prev === industries.length - 1 ? 0 : prev + 1))
  }

  const handlePrev = () => {
    setDirection(-1)
    setActiveIndex((prev) => (prev === 0 ? industries.length - 1 : prev - 1))
  }

  const handleDotClick = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1)
    setActiveIndex(index)
  }

  const handleOpenModal = () => {
    if (activeIndustry.externalLink) {
      setIsModalOpen(true)
      setIsPlaying(false) // Pause slideshow when modal opens
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setIsPlaying(true) // Resume slideshow when modal closes
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleSwipe = (event: any, info: PanInfo) => {
    const swipeThreshold = 50
    if (info.offset.x > swipeThreshold) {
      handlePrev()
    } else if (info.offset.x < -swipeThreshold) {
      handleNext()
    }
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  }

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-slate-950 py-24 md:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />

        {/* Animated shapes */}
        <motion.div
          style={{ y, opacity }}
          className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-primary-800/10 blur-[100px]"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]), opacity }}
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
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">Industries I Dominate</h2>
          <p className="mt-6 text-lg text-slate-300">
            Transforming sectors through innovation, leadership, and strategic vision.
          </p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </motion.div>

        {/* Industry Showcase */}
        <div className="relative mx-auto max-w-6xl">
          {/* Main Content Area */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.1}
            onDragEnd={handleSwipe}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm h-[400px] md:h-[500px] lg:h-[600px]"
          >
            {/* Image Slider */}
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "tween", duration: 0.5 }}
                className="absolute inset-0"
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={activeIndustry.image || "/placeholder.svg"}
                    alt={activeIndustry.name}
                    fill
                    className="object-cover"
                    priority
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "/placeholder.svg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-4 md:p-10 lg:p-16">
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-8">
                    {/* Left Content */}
                    <div className="max-w-2xl space-y-3 md:space-y-4">
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className="relative flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-xl bg-white/10">
                          <activeIndustry.icon className="h-6 w-6 md:h-8 md:w-8 text-white" />
                        </div>
                        <h3 className="font-playfair text-2xl md:text-3xl lg:text-4xl font-bold text-white line-clamp-2">
                          {activeIndustry.name}
                        </h3>
                      </div>
                      <p className="text-base md:text-lg lg:text-xl text-slate-300 line-clamp-3 leading-relaxed">{activeIndustry.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {activeIndustry.achievements.map((achievement: string, index: number) => (
                          <span
                            key={index}
                            className="rounded-full bg-white/10 px-3 py-1 text-xs md:text-sm font-medium text-white backdrop-blur-sm"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Content - CTA */}
                    <div className="flex-shrink-0">
                      {activeIndustry.externalLink && (
                      <Button
                          onClick={handleOpenModal}
                          size="sm"
                          className={`bg-gradient-to-r ${activeIndustry.color} text-white hover:shadow-lg hover:shadow-primary-900/20 text-sm`}
                      >
                          <span className="flex items-center gap-2">
                            <span>Read {activeIndustry.name} Article</span>
                            <ExternalLink className="h-3 w-3" />
                          </span>
                      </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="absolute left-0 right-0 top-1/2 z-20 flex -translate-y-1/2 justify-between px-2 md:px-8">
              <button
                onClick={handlePrev}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white/20"
                aria-label="Previous industry"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={handleNext}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-white/20"
                aria-label="Next industry"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </motion.div>

          {/* Play/Pause Controls & Progress Bar (below the card) */}
          <div className="flex justify-end items-center gap-3 mt-4">
            <Button
              onClick={togglePlayPause}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10 slideshow-control"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <div className="text-sm text-slate-400">
              {activeIndex + 1} / {industries.length}
            </div>
            {isPlaying && (
              <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-secondary-700 to-primary-700 slideshow-progress"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 6, ease: "linear" }}
                  key={activeIndex}
                />
              </div>
            )}
          </div>

          {/* Industry Thumbnails - Responsive with smooth animations */}
          <div className="mt-8">
            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-5 gap-4">
              {industries.map((industry: Industry, index: number) => (
                <motion.button
                  key={industry.id}
                  onClick={() => handleDotClick(index)}
                  className={`group relative overflow-hidden rounded-xl border transition-all ${
                    index === activeIndex
                      ? "border-white/20 ring-2 ring-primary-700/50"
                      : "border-white/10 hover:border-white/20"
                  }`}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={industry.image || "/placeholder.svg"}
                      alt={industry.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "/placeholder.svg";
                      }}
                    />
                    <div className="absolute inset-0 bg-slate-950/60 transition-opacity duration-300 group-hover:opacity-50" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-center text-sm font-bold text-white">{industry.name}</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Mobile Carousel */}
            <div className="md:hidden">
              {/* Enhanced Carousel Container */}
              <div className="relative">
                {/* Main Carousel Track */}
                <div className="relative h-24 overflow-hidden">
                  <div className="flex gap-3 justify-center items-center h-full px-4">
                    {industries.map((industry: Industry, index: number) => (
                      <motion.button
                        key={industry.id}
                        onClick={() => handleDotClick(index)}
                        className={`group relative flex-shrink-0 overflow-hidden rounded-xl border transition-all duration-500 ${
                          index === activeIndex
                            ? "w-28 h-20 border-secondary-500/60 ring-2 ring-secondary-500/40 z-20"
                            : "w-16 h-12 border-white/20 hover:border-white/40 z-10"
                        }`}
                        whileHover={{ 
                          y: index === activeIndex ? -2 : -1,
                          scale: index === activeIndex ? 1.02 : 1.05
                        }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        style={{
                          transform: index === activeIndex 
                            ? 'translateY(0) scale(1)' 
                            : `translateY(${Math.abs(index - activeIndex) * 2}px) scale(${1 - Math.abs(index - activeIndex) * 0.1})`
                        }}
                      >
                        <div className="relative w-full h-full overflow-hidden">
                          <Image
                            src={industry.image || "/placeholder.svg"}
                            alt={industry.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = "/placeholder.svg";
                            }}
                          />
                          
                          {/* Dynamic Overlay */}
                          <div className={`absolute inset-0 transition-all duration-500 ${
                            index === activeIndex 
                              ? "bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent" 
                              : "bg-slate-950/80 group-hover:bg-slate-950/60"
                          }`} />
                          
                          {/* Active Glow Effect */}
                          {index === activeIndex && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="absolute inset-0 rounded-xl bg-gradient-to-r from-secondary-500/30 to-primary-500/30 blur-xl -z-10"
                            />
                          )}
                          
                          {/* Industry Icon */}
                          <div className="absolute top-1 left-1">
                            <div className={`p-1 rounded-md transition-all duration-300 ${
                              index === activeIndex 
                                ? "bg-white/20 backdrop-blur-sm" 
                                : "bg-black/40"
                            }`}>
                              <industry.icon className={`transition-all duration-300 ${
                                index === activeIndex 
                                  ? "h-3 w-3 text-white" 
                                  : "h-2 w-2 text-white/70"
                              }`} />
                            </div>
                          </div>
                          
                          {/* Active Indicator */}
                          {index === activeIndex && (
                            <motion.div
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              className="absolute top-1 right-1 w-2 h-2 bg-secondary-500 rounded-full shadow-lg"
                            />
                          )}
                          
                          {/* Industry Name */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center px-1">
                              {index === activeIndex ? (
                                // Full name for active item only
                                <span className="text-white text-xs leading-tight drop-shadow-lg font-bold">
                                  {industry.name}
                                </span>
                              ) : (
                                // Icon only for inactive items
                                <industry.icon className="h-4 w-4 text-white/80" />
                              )}
                            </div>
                          </div>
                          
                          {/* Hover Effect Lines */}
                          {index === activeIndex && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="absolute inset-0"
                            >
                              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-secondary-500 to-transparent" />
                              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary-500 to-transparent" />
                            </motion.div>
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
                
                {/* Enhanced Progress Indicator */}
                <div className="flex justify-center gap-1.5 mt-4">
                  {industries.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleDotClick(index)}
                      className={`relative transition-all duration-300 ${
                        index === activeIndex
                          ? "w-8 h-2 bg-gradient-to-r from-secondary-500 to-primary-500 rounded-full"
                          : "w-2 h-2 bg-white/30 rounded-full hover:bg-white/50"
                      }`}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {index === activeIndex && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute inset-0 bg-white/20 rounded-full blur-sm"
                        />
                      )}
                    </motion.button>
                  ))}
                </div>
                
                {/* Floating Navigation Hints */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                >
                  <div className="flex items-center gap-2 text-white/40 text-xs">
                    <ChevronLeft className="h-3 w-3" />
                    <span>Swipe to explore</span>
                    <ChevronRight className="h-3 w-3" />
                  </div>
                </motion.div>
                
                {/* Pulse Effect for Active Item */}
                {industries.map((_, index) => (
                  index === activeIndex && (
                    <motion.div
                      key={`pulse-${index}`}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1.2, opacity: 0 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-20 rounded-xl border border-secondary-500/30 pointer-events-none"
                    />
                  )
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* External Link Modal */}
      <ExternalLinkModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        url={activeIndustry.externalLink || ""}
        title={`${activeIndustry.name} - Medium Article`}
      />
    </section>
  )
}
