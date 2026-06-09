"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { ArrowRight, Globe, Sparkles, Code, Users, Award, Lightbulb, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useMobile } from "@/hooks/use-mobile"

interface HeroSectionProps {
  headline?: string
  subheadline?: string
  ctaText?: string
  ctaLink?: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
  profileImage?: string
  underlinedWordIndex?: number
  achievements?: Array<{
    count: string
    label: string
    icon: React.ReactNode
  }>
  roles?: string[]
}

const calculateAge = (birthDate: Date): number => {
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return age
}
// How to Use
// subheadline = `With ${calculateAge(new Date('2002-07-27'))} years behind me and a vision ahead, I live daily with the goal to create transformation that cuts across borders, industries and generations.`,

export default function HeroSection({
  headline = "I am Owoh Rejoice! I Build What Nations Stand On",
  subheadline = `I don’t just solve problems — I architect platforms that shape industries, empower generations, and carry the weight of divine intention`,
  ctaText = "Visit My Vault",
  ctaLink = "/my-vault",
  secondaryCtaText = "Check Out My Projects",
  secondaryCtaLink = "/projects",
  profileImage = "https://res.cloudinary.com/dmkibpczg/image/upload/v1764706219/SAVE_20251128_062354_2_kymcqz.jpg",
  underlinedWordIndex = 7,
  achievements = [
    { count: "10+", label: "Ventures Launched", icon: <Globe className="h-5 w-5" /> },
    { count: "5000+", label: "Lives Reached", icon: <Users className="h-5 w-5" /> },
    { count: "7+", label: "Countries Touched", icon: <Code className="h-5 w-5" /> },
  ],
  roles = ["Tech Expert", "CEO / Founder", "Youth Leader", "Speaker", "Creative Strategist", "Global Changemaker", "Kingdom Strategist", "Global Thought Leader"],
}: HeroSectionProps) {
  const isMobile = useMobile()
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [isHoveredSecondary, setIsHoveredSecondary] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [roles.length])

  // Split headline into words for animation
  const headlineWords = headline.split(" ")

  return (
    <section ref={containerRef} className="relative w-full overflow-hidden bg-slate-950 py-28">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Main gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/40 to-slate-950" />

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

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Diagonal lines */}
        <div className="absolute inset-0 overflow-hidden">
          <svg
            className="absolute top-0 left-0 w-full h-full opacity-5"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <motion.line
              x1="0"
              y1="0"
              x2="100"
              y2="100"
              stroke="white"
              strokeWidth="0.1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <motion.line
              x1="100"
              y1="0"
              x2="0"
              y2="100"
              stroke="white"
              strokeWidth="0.1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
            />
          </svg>
        </div>
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Mobile layout - Image first, then content */}
        <div className="md:hidden">
          {/* Image Section for Mobile */}
          <motion.div
            className="relative mb-10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative mx-auto max-w-xs">
              {/* Main image container with decorative elements */}
              <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border-2 border-white/10 bg-slate-900/50 shadow-2xl">
                {/* Decorative elements */}
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-secondary-700/30 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-primary-700/30 blur-3xl" />

                {/* Animated gradient border */}
                <div className="absolute inset-0 rounded-2xl p-[2px] before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-secondary-700 before:via-primary-700 before:to-secondary-700 before:animate-[spin_8s_linear_infinite]" />

                {/* Profile Image */}
                <div className="absolute inset-0 z-10 p-1">
                  <div className="h-full w-full overflow-hidden rounded-xl">
                    <Image
                      src={profileImage.startsWith('http') ? profileImage : `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/q_auto:best,f_auto,dpr_auto,c_limit,w_auto,e_sharpen:100/${profileImage.replace(/^(https:\/\/res\.cloudinary\.com\/[^\/]+\/image\/upload\/)/, '').replace(/^\//, '')}`}
                      alt="Owoh Rejoice - Tech Leader & Global Changemaker"
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 768px) 90vw, 40vw"
                      quality={100}
                      loading="eager"
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                    />
                  </div>
                </div>

                {/* Image overlay with info */}
                <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-4">
                  <div className="flex items-center space-x-2">
                    <Globe className="h-4 w-4 text-secondary-400" />
                    <span className="text-white text-sm font-medium">Global Impact</span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge
                      variant="outline"
                      className="border-primary-800/50 bg-slate-900/80 text-white text-xs backdrop-blur-sm"
                    >
                      <Code className="mr-1 h-3 w-3 text-secondary-400" />
                      Tech
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border-primary-800/50 bg-slate-900/80 text-white text-xs backdrop-blur-sm"
                    >
                      <Users className="mr-1 h-3 w-3 text-secondary-400" />
                      Leadership
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Floating elements around the image */}
              <div className="absolute -top-4 -right-4 z-30 rounded-full bg-gradient-to-r from-secondary-700 to-primary-700 p-1 shadow-lg">
                <div className="rounded-full bg-slate-950 p-1">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-secondary-700 to-primary-700"
                  >
                    <span className="text-center text-xs font-bold text-white leading-tight">I BREATHE SOLUTIONS</span>
                  </motion.div>
                </div>
              </div>

              <motion.div
                className="absolute -left-4 top-1/4 z-30"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-1 rounded-full bg-primary-800 px-3 py-1.5 text-xs font-medium text-white shadow-lg">
                  <Award className="h-3 w-3 text-secondary-400" />
                  <span>Award Winner</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Section for Mobile */}
          <motion.div
            className="flex flex-col space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex"
            >
              <Badge className="inline-flex items-center gap-1 rounded-full border-0 bg-gradient-to-r from-secondary-700/20 to-primary-700/20 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-secondary-400" />
                <span>Visionary Leader</span>
              </Badge>
            </motion.div>

            {/* Headline with word-by-word animation */}
            <div className="space-y-2">
              <h1 className="font-playfair text-3xl font-bold leading-tight text-white">
                {headlineWords.map((word, index) => (
                  <motion.span
                    key={index}
                    className="inline-block mr-[0.25em] relative"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.5 + index * 0.1,
                      ease: "easeOut",
                    }}
                  >
                    {word}
                    {index === headlineWords.length - 1 ? null : " "}
                    {index === underlinedWordIndex && (
                      <motion.span
                        className="absolute -bottom-1 left-0 h-1 w-full bg-gradient-to-r from-secondary-700 to-primary-700"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
                      />
                    )}
                  </motion.span>
                ))}
              </h1>

              {/* Animated role switcher */}
              <div className="h-10 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRoleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-2"
                  >
                    <div className="h-5 w-5 overflow-hidden rounded-full ring-1 ring-white/20">
                      <Image
                        src="/brand/avatar-square.png"
                        alt="Owoh Rejoice"
                        width={20}
                        height={20}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="text-lg font-medium text-secondary-400">{roles[currentRoleIndex]}</span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Subheadline */}
              <motion.p
                className="mt-4 text-base text-slate-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                {subheadline}
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <Button
                asChild
                size="lg"
                className="relative overflow-hidden bg-gradient-to-r from-secondary-700 to-primary-700 px-6 py-5 text-sm font-semibold text-white shadow-lg shadow-secondary-900/20 transition-all hover:shadow-xl hover:shadow-secondary-900/30"
              >
                <Link href={ctaLink} className="flex items-center gap-2">
                  <span>{ctaText}</span>
                  <ArrowRight className="h-4 w-4" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-r from-secondary-800 to-primary-800 opacity-0 transition-opacity duration-300 hover:opacity-100" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className={`group relative overflow-hidden border-2 hover:border-none border-white/10 bg-white/5 px-6 py-5 text-sm font-semibold backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10 ${isHoveredSecondary ? "ring-2 ring-secondary-500/50" : ""}`}
                onMouseEnter={() => setIsHoveredSecondary(true)}
                onMouseLeave={() => setIsHoveredSecondary(false)}
              >
                <Link href={secondaryCtaLink} className="flex items-center gap-2">
                  <span className={isHoveredSecondary ? "text-white" : "text-slate-300"}>{secondaryCtaText}</span>
                  <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  <motion.span
                    className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-secondary-500 to-primary-500"
                    animate={{ width: isHoveredSecondary ? "100%" : "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </Button>
            </motion.div>

            {/* Achievement Stats - Mobile */}
            <motion.div
              className="grid grid-cols-3 gap-2 rounded-xl border border-white/5 bg-white/5 p-3 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              {achievements.map((achievement, index) => (
                <div key={index} className="text-center">
                  <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-secondary-700/20 to-primary-700/20 text-secondary-400">
                    {achievement.icon}
                  </div>
                  <div className="text-lg font-bold text-white">{achievement.count}</div>
                  <div className="text-xs text-slate-400">{achievement.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Desktop layout - Side by side */}
        <div className="hidden md:flex md:flex-row md:items-center md:gap-12">
          {/* Left Column - Content */}
          <motion.div
            className="flex flex-1 flex-col space-y-8 pt-10 lg:pt-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex"
            >
              <Badge className="inline-flex items-center gap-1 rounded-full border-0 bg-gradient-to-r from-secondary-700/20 to-primary-700/20 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-secondary-400" />
                <span>Visionary Leader</span>
              </Badge>
            </motion.div>

            {/* Headline with word-by-word animation */}
            <div className="space-y-2">
              <h1 className="font-playfair text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                {headlineWords.map((word, index) => (
                  <motion.span
                    key={index}
                    className="inline-block mr-[0.25em] relative"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.3 + index * 0.1,
                      ease: "easeOut",
                    }}
                  >
                    {word}
                    {index === headlineWords.length - 1 ? null : " "}
                    {index === underlinedWordIndex && (
                      <motion.span
                        className="absolute -bottom-1 left-0 h-1 w-full bg-gradient-to-r from-secondary-700 to-primary-700"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
                      />
                    )}
                  </motion.span>
                ))}
              </h1>

              {/* Animated role switcher */}
              <div className="h-12 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRoleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-2"
                  >
                    <div className="h-6 w-6 overflow-hidden rounded-full ring-1 ring-white/20">
                      <Image
                        src="/brand/avatar-square.png"
                        alt="Owoh Rejoice"
                        width={24}
                        height={24}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="text-xl font-medium text-secondary-400 md:text-2xl">
                      {roles[currentRoleIndex]}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Subheadline */}
              <motion.p
                className="mt-6 max-w-2xl text-lg text-slate-300 md:text-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                {subheadline}
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col gap-4 sm:flex-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Button
                asChild
                size="lg"
                className="relative overflow-hidden bg-gradient-to-r from-secondary-700 to-primary-700 px-8 py-6 text-base font-semibold text-white shadow-lg shadow-secondary-900/20 transition-all hover:shadow-xl hover:shadow-secondary-900/30"
              >
                <Link href={ctaLink} className="flex items-center gap-2">
                  <span>{ctaText}</span>
                  <ArrowRight className="h-5 w-5" />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-r from-secondary-800 to-primary-800 opacity-0 transition-opacity duration-300 hover:opacity-100" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className={`group relative overflow-hidden border-2 border-white/10 bg-white/5 px-8 py-6 text-base font-semibold backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10 ${isHoveredSecondary ? "ring-2 ring-secondary-500/50" : ""}`}
                onMouseEnter={() => setIsHoveredSecondary(true)}
                onMouseLeave={() => setIsHoveredSecondary(false)}
              >
                <Link href={secondaryCtaLink} className="flex items-center gap-2">
                  <span className={isHoveredSecondary ? "text-white" : "text-slate-300"}>{secondaryCtaText}</span>
                  <ExternalLink className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  <motion.span
                    className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-secondary-500 to-primary-500"
                    animate={{ width: isHoveredSecondary ? "100%" : "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </Button>
            </motion.div>

            {/* Achievement Stats - Desktop Only */}
            <motion.div
              className="absolute right-5 top-1/3 hidden w-48 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm lg:block z-[100]"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              {achievements.map((achievement, index) => (
                <div key={index} className="mb-4 last:mb-0">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-secondary-700/20 to-primary-700/20 text-secondary-400">
                      {achievement.icon}
                    </div>
                    <div>
                      <div className="text-xl font-bold text-white">{achievement.count}</div>
                      <div className="text-xs text-slate-400">{achievement.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Visual Elements */}
          <motion.div
            className="relative mt-12 flex-1 lg:mt-0"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative mx-auto max-w-md lg:mx-0">
              {/* Main image container with decorative elements */}
              <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border-2 border-white/10 bg-slate-900/50 shadow-2xl">
                {/* Decorative elements */}
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-secondary-700/30 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-primary-700/30 blur-3xl" />

                {/* Animated gradient border */}
                <div className="absolute inset-0 rounded-2xl p-[2px] before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-secondary-700 before:via-primary-700 before:to-secondary-700 before:animate-[spin_8s_linear_infinite]" />

                {/* Profile Image */}
                <div className="absolute inset-0 z-10 p-1">
                  <div className="h-full w-full overflow-hidden rounded-xl">
                    <Image
                      src={profileImage.startsWith('http') ? profileImage : `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/q_auto:best,f_auto,dpr_auto,c_limit,w_auto,e_sharpen:100/${profileImage.replace(/^(https:\/\/res\.cloudinary\.com\/[^\/]+\/image\/upload\/)/, '').replace(/^\//, '')}`}
                      alt="Owoh Rejoice - Tech Leader & Global Changemaker"
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 768px) 90vw, 40vw"
                      quality={100}
                      loading="eager"
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                    />
                  </div>
                </div>

                {/* Image overlay with info */}
                <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6">
                  <div className="flex items-center space-x-2">
                    <Globe className="h-5 w-5 text-secondary-400" />
                    <span className="text-white font-medium">Global Impact</span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge
                      variant="outline"
                      className="border-primary-800/50 bg-slate-900/80 text-white backdrop-blur-sm"
                    >
                      <Code className="mr-1 h-3.5 w-3.5 text-secondary-400" />
                      Tech
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border-primary-800/50 bg-slate-900/80 text-white backdrop-blur-sm"
                    >
                      <Users className="mr-1 h-3.5 w-3.5 text-secondary-400" />
                      Leadership
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border-primary-800/50 bg-slate-900/80 text-white backdrop-blur-sm"
                    >
                      <Lightbulb className="mr-1 h-3.5 w-3.5 text-secondary-400" />
                      Innovation
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Floating elements around the image */}
              <div className="absolute -top-4 -right-4 z-30 rounded-full bg-gradient-to-r from-secondary-700 to-primary-700 p-1 shadow-lg">
                <div className="rounded-full bg-slate-950 p-1">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-secondary-700 to-primary-700"
                  >
                    <span className="text-center text-xs font-bold text-white leading-tight">I BREATHE SOLUTIONS</span>
                  </motion.div>
                </div>
              </div>

              <motion.div
                className="absolute -left-4 top-1/4 z-30"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-1 rounded-full bg-primary-800 px-3 py-1.5 text-sm font-medium text-white shadow-lg">
                  <Award className="h-4 w-4 text-secondary-400" />
                  <span>Award Winner</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-2 -left-10 z-30"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-1 rounded-full bg-secondary-700 px-3 py-1.5 text-sm font-medium text-white shadow-lg">
                  <Globe className="h-4 w-4" />
                  <span>Global Leader</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
    </section>
  )
}
