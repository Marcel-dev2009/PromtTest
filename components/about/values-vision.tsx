"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { Award, Heart, Lightbulb, Scale, Shield, Star, Users } from "lucide-react"

// Core values data
const coreValues = [
  {
    name: "Excellence",
    description: "Striving for the highest standards in every project and initiative.",
    icon: <Star className="h-6 w-6" />,
    color: "bg-yellow-500",
  },
  {
    name: "Integrity",
    description: "Maintaining honesty, transparency, and ethical standards in all endeavors.",
    icon: <Shield className="h-6 w-6" />,
    color: "bg-blue-500",
  },
  {
    name: "Impact",
    description: "Creating meaningful change that positively affects communities and individuals.",
    icon: <Award className="h-6 w-6" />,
    color: "bg-purple-500",
  },
  {
    name: "Innovation",
    description: "Embracing creative solutions and forward-thinking approaches to challenges.",
    icon: <Lightbulb className="h-6 w-6" />,
    color: "bg-cyan-500",
  },
  {
    name: "Faith",
    description: "Grounding work and purpose in spiritual values and beliefs.",
    icon: <Heart className="h-6 w-6" />,
    color: "bg-red-500",
  },
  {
    name: "Equity & Inclusion",
    description: "Ensuring diverse voices are heard and represented in all initiatives.",
    icon: <Scale className="h-6 w-6" />,
    color: "bg-green-500",
  },
]

export default function ValuesVision() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
    },
  }

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white py-24 dark:bg-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            <span className="relative">
              <span className="relative z-10">Values & Vision</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-secondary-200 dark:bg-secondary-900/40"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            The principles that guide Owoh Rejoice&apos;s work and future aspirations
          </p>
        </motion.div>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          {/* Core Values */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8 text-center text-2xl font-bold text-slate-900 dark:text-white lg:text-left"
            >
              Core Values
            </motion.h3>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="grid gap-6 sm:grid-cols-2"
            >
              {coreValues.map((value, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-6 transition-all hover:shadow-md dark:border-slate-700 dark:bg-slate-800/50 dark:hover:bg-slate-800"
                >
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: value.color.split("-")[1] }}
                  >
                    {value.icon}
                  </div>
                  <h4 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">{value.name}</h4>
                  <p className="text-slate-600 dark:text-slate-300">{value.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Vision */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8 text-center text-2xl font-bold text-slate-900 dark:text-white lg:text-left"
            >
              Future Vision
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative overflow-hidden rounded-xl"
            >
              <div className="aspect-video overflow-hidden rounded-xl">
                <Image
                  src="/placeholder.svg?height=600&width=800&query=futuristic tech conference with diverse audience, high quality"
                  alt="Vision for the future"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h4 className="mb-3 text-2xl font-bold">Global Digital Flag</h4>
                <p className="mb-4">
                  Rejoice envisions her platform and brand becoming a global digital flag, driving conversations,
                  solutions, and collaborations that influence tech, policy, and purpose-driven change across
                  continents.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary-500/30">
                      <Users className="h-4 w-4 text-primary-300" />
                    </div>
                    <p className="text-sm text-slate-200">
                      Building a world-class community of young leaders and innovators connected through technology and
                      shared purpose.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-secondary-500/30">
                      <Lightbulb className="h-4 w-4 text-secondary-300" />
                    </div>
                    <p className="text-sm text-slate-200">
                      Pioneering technological solutions that address critical global challenges in education, renewable
                      energy, and digital inclusion.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-purple-500/30">
                      <Award className="h-4 w-4 text-purple-300" />
                    </div>
                    <p className="text-sm text-slate-200">
                      Establishing a global standard for ethical technology leadership that prioritizes human impact
                      alongside innovation.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
