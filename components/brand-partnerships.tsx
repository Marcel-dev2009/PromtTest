"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"

// Brand data
const brands = [
  {
    id: "unicef",
    name: "UNICEF",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/UNICEF_Logo.svg/320px-UNICEF_Logo.svg.png",
    category: "Global Organization",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/320px-Microsoft_logo.svg.png",
    category: "Technology",
  },
  {
    id: "google",
    name: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/320px-Google_2015_logo.svg.png",
    category: "Technology",
  },
  {
    id: "un",
    name: "United Nations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/UN_emblem_blue.svg/240px-UN_emblem_blue.svg.png",
    category: "Global Organization",
  },
  {
    id: "forbes",
    name: "Forbes",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Forbes_logo.svg/320px-Forbes_logo.svg.png",
    category: "Media",
  },
  {
    id: "tedx",
    name: "TEDx",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/TEDx_logo.svg/320px-TEDx_logo.svg.png",
    category: "Conference",
  },
  {
    id: "ibm",
    name: "IBM",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/320px-IBM_logo.svg.png",
    category: "Technology",
  },
  {
    id: "amazon",
    name: "Amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/320px-Amazon_logo.svg.png",
    category: "Technology",
  },
  {
    id: "meta",
    name: "Meta",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/320px-Meta_Platforms_Inc._logo.svg.png",
    category: "Technology",
  },
  {
    id: "world-bank",
    name: "World Bank",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/World_Bank_logo.svg/320px-World_Bank_logo.svg.png",
    category: "Global Organization",
  },
]

export default function BrandPartnerships() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  // Split brands into two rows for the marquee effect
  const row1 = brands.slice(0, 5)
  const row2 = brands.slice(5)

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
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">Brand Partnerships</h2>
          <p className="mt-6 text-lg text-slate-300">
            Collaborating with leading organizations to drive innovation and impact.
          </p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </motion.div>

        {/* Logo Gallery */}
        <div className="relative mx-auto max-w-6xl overflow-hidden">
          {/* First row - left to right */}
          <div className="mb-12 relative">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex space-x-8 py-4"
            >
              <motion.div
                animate={{ x: [0, -50, 0] }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 30,
                  ease: "linear",
                }}
                className="flex space-x-8 min-w-full"
              >
                {row1.map((brand) => (
                  <div key={brand.id} className="group flex-shrink-0">
                    <motion.div
                      whileHover={{ y: -5, scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                      className="relative h-24 w-48 overflow-hidden rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:shadow-lg"
                    >
                      <div className="absolute inset-0 flex items-center justify-center p-4">
                        <Image
                          src={brand.logo || "/placeholder.svg"}
                          alt={brand.name}
                          width={160}
                          height={80}
                          className="max-h-full w-auto object-contain filter grayscale transition-all duration-300 group-hover:filter-none"
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 w-0 bg-gradient-to-r from-secondary-700 to-primary-700 transition-all duration-300 group-hover:w-full" />
                    </motion.div>
                    <p className="mt-2 text-center text-sm text-slate-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {brand.name}
                    </p>
                  </div>
                ))}
                {/* Duplicate for seamless loop */}
                {row1.map((brand) => (
                  <div key={`${brand.id}-dup`} className="group flex-shrink-0">
                    <motion.div
                      whileHover={{ y: -5, scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                      className="relative h-24 w-48 overflow-hidden rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:shadow-lg"
                    >
                      <div className="absolute inset-0 flex items-center justify-center p-4">
                        <Image
                          src={brand.logo || "/placeholder.svg"}
                          alt={brand.name}
                          width={160}
                          height={80}
                          className="max-h-full w-auto object-contain filter grayscale transition-all duration-300 group-hover:filter-none"
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 w-0 bg-gradient-to-r from-secondary-700 to-primary-700 transition-all duration-300 group-hover:w-full" />
                    </motion.div>
                    <p className="mt-2 text-center text-sm text-slate-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {brand.name}
                    </p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
            {/* Gradient overlays for seamless effect */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-950 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-950 to-transparent z-10" />
          </div>

          {/* Second row - right to left */}
          <div className="relative">
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex space-x-8 py-4"
            >
              <motion.div
                animate={{ x: [0, 50, 0] }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 25,
                  ease: "linear",
                }}
                className="flex space-x-8 min-w-full"
              >
                {row2.map((brand) => (
                  <div key={brand.id} className="group flex-shrink-0">
                    <motion.div
                      whileHover={{ y: -5, scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                      className="relative h-24 w-48 overflow-hidden rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:shadow-lg"
                    >
                      <div className="absolute inset-0 flex items-center justify-center p-4">
                        <Image
                          src={brand.logo || "/placeholder.svg"}
                          alt={brand.name}
                          width={160}
                          height={80}
                          className="max-h-full w-auto object-contain filter grayscale transition-all duration-300 group-hover:filter-none"
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 w-0 bg-gradient-to-r from-secondary-700 to-primary-700 transition-all duration-300 group-hover:w-full" />
                    </motion.div>
                    <p className="mt-2 text-center text-sm text-slate-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {brand.name}
                    </p>
                  </div>
                ))}
                {/* Duplicate for seamless loop */}
                {row2.map((brand) => (
                  <div key={`${brand.id}-dup`} className="group flex-shrink-0">
                    <motion.div
                      whileHover={{ y: -5, scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                      className="relative h-24 w-48 overflow-hidden rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:shadow-lg"
                    >
                      <div className="absolute inset-0 flex items-center justify-center p-4">
                        <Image
                          src={brand.logo || "/placeholder.svg"}
                          alt={brand.name}
                          width={160}
                          height={80}
                          className="max-h-full w-auto object-contain filter grayscale transition-all duration-300 group-hover:filter-none"
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 w-0 bg-gradient-to-r from-secondary-700 to-primary-700 transition-all duration-300 group-hover:w-full" />
                    </motion.div>
                    <p className="mt-2 text-center text-sm text-slate-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {brand.name}
                    </p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
            {/* Gradient overlays for seamless effect */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-950 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-950 to-transparent z-10" />
          </div>
        </div>

        {/* Testimonial/Quote */}
        <motion.div
          className="mx-auto mt-20 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <blockquote className="font-playfair text-xl italic text-white md:text-2xl">
            &quot;Collaborating with global brands to create meaningful impact has been one of the most rewarding aspects of
            my journey.&quot;
          </blockquote>
          <div className="mt-4 text-lg font-medium text-secondary-400">— Owoh Rejoice</div>
        </motion.div>
      </div>
    </section>
  )
}
