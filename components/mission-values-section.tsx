"use client"

import { useRef, useState } from "react"
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion"
import { Star, Shield, Zap, Lightbulb, Heart, Users, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function MissionValuesSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.2 })
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  // State for showing more values
  const [showAllValues, setShowAllValues] = useState(false)

  // Mission statement with highlighted words
  const missionStatement = {
    before: "To ",
    highlighted: "inspire, build, empower, and ignite",
    after: " global transformation through solution-driven innovation, visionary leadership, transformative technology, and accessible education.",

  }

  // Core values with icons and descriptions
  const coreValues = [
    {
      name: "Excellence",
      icon: <Star className="h-6 w-6" />,
      description: "Striving for the highest standards in every endeavor",
      color: "from-secondary-700 to-secondary-600",
    },
    {
      name: "Integrity",
      icon: <Shield className="h-6 w-6" />,
      description: "Maintaining unwavering ethical principles and transparency",
      color: "from-primary-800 to-primary-700",
    },
    {
      name: "Impact",
      icon: <Zap className="h-6 w-6" />,
      description: "Creating meaningful change that transcends moments and multiplies across generations",
      color: "from-secondary-700 to-secondary-600",
    },
    {
      name: "Innovation",
      icon: <Lightbulb className="h-6 w-6" />,
      description: "Inventing tomorrow's solutions with divine intelligence and creative courage",
      color: "from-primary-800 to-primary-700",
    },
    {
      name: "Faith",
      icon: <Heart className="h-6 w-6" />,
      description: "Rooted in the life, death, resurrection, and ascension of Jesus Christ — the foundation of all purpose and power",
      color: "from-secondary-700 to-secondary-600",
    },
    {
      name: "Equity & Inclusion",
      icon: <Users className="h-6 w-6" />,
      description: "Championing diversity and equal opportunities for all",
      color: "from-primary-800 to-primary-700",
    },
  ]

  // Initial values to show (first 3)
  const initialValues = coreValues.slice(0, 3)
  const remainingValues = coreValues.slice(3)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
    },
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
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">Mission & Values</h2>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          className="relative mx-auto mb-24 max-w-4xl rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm md:p-10 lg:p-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-secondary-700 to-primary-700 px-6 py-2 text-sm font-medium text-white">
            My Mission
          </div>

          <p className="mt-4 text-center text-xl text-white md:text-2xl lg:text-3xl font-playfair leading-relaxed">
            {missionStatement.before}
            <span className="relative inline-block">
              <span className="relative z-10 font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary-400 to-primary-400">
                {missionStatement.highlighted}
              </span>
              <span className="absolute bottom-1 left-0 z-0 h-3 w-full bg-gradient-to-r from-secondary-700/20 to-primary-700/20" />
            </span>
            {missionStatement.after}
          </p>

          {/* Decorative elements */}
          <div className="absolute -left-4 -top-4 h-16 w-16 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm" />
          <div className="absolute -right-4 -bottom-4 h-16 w-16 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm" />
        </motion.div>

        {/* Core Values */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-24"
        >
          <motion.h3 variants={itemVariants} className="mb-12 text-center text-2xl font-bold text-white md:text-3xl">
            Core Values
          </motion.h3>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Initial values (always shown) */}
            {initialValues.map((value, index) => (
              <motion.div
                key={value.name}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${value.color} text-white`}
                  >
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white">{value.name}</h4>
                </div>
                <p className="text-slate-300">{value.description}</p>

                {/* Hover effect */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-secondary-700 to-primary-700 transition-all duration-300 group-hover:w-full" />
              </motion.div>
            ))}
          </div>

          {/* Remaining values (shown when expanded) */}
          <AnimatePresence>
            {showAllValues && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-6 grid gap-6 md:grid-cols-3"
              >
                {remainingValues.map((value, index) => (
                  <motion.div
                    key={value.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
                  >
                    <div className="mb-4 flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${value.color} text-white`}
                      >
                        {value.icon}
                      </div>
                      <h4 className="text-xl font-bold text-white">{value.name}</h4>
                    </div>
                    <p className="text-slate-300">{value.description}</p>

                    {/* Hover effect */}
                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-secondary-700 to-primary-700 transition-all duration-300 group-hover:w-full" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* View More/Less Button */}
          <motion.div variants={itemVariants} className="mt-8 flex justify-center">
            <Button
              onClick={() => setShowAllValues(!showAllValues)}
              variant="outline"
              className="group border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              {showAllValues ? (
                <>
                  View Less <ChevronUp className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-1" />
                </>
              ) : (
                <>
                  View More <ChevronDown className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
                </>
              )}
            </Button>
          </motion.div>
        </motion.div>

        {/* Quote/Call to action */}
        <motion.div
          className="mx-auto mt-24 max-w-3xl text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <blockquote className="font-playfair text-2xl italic text-white md:text-3xl">
            I don&apos;t just dream of change—I breathe solutions into existence.
          </blockquote>
          
          <div className="mt-4 text-lg font-medium text-secondary-400">— Owoh Rejoice</div>
        </motion.div>
      </div>

      {/* Bottom decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
    </section>
  )
}
