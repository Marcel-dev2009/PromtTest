"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Briefcase, Cloud, Code, Film, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

const skillCategories = [
  {
    id: "technical",
    title: "Technical Skills",
    description: "Next.js, React, TypeScript, Tailwind CSS, and more",
    icon: <Code className="h-8 w-8" />,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description: "AWS, Google Cloud, Azure, Vercel, Cloudflare, Supabase",
    icon: <Cloud className="h-8 w-8" />,
    color: "from-indigo-500 to-purple-500",
  },
  {
    id: "media",
    title: "Media Production",
    description: "Video editing, photography, cinematography, live streaming",
    icon: <Film className="h-8 w-8" />,
    color: "from-orange-500 to-red-500",
  },
  {
    id: "leadership",
    title: "Leadership",
    description: "Team leadership, project management, strategic planning",
    icon: <Briefcase className="h-8 w-8" />,
    color: "from-emerald-500 to-green-500",
  },
  {
    id: "soft",
    title: "Soft Skills",
    description: "Negotiation, public speaking, human relationships",
    icon: <MessageSquare className="h-8 w-8" />,
    color: "from-pink-500 to-rose-500",
  },
]

export default function SkillsHighlight() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <span className="relative">
              <span className="relative z-10">Diverse Skill Set</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-500/30"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Owoh Rejoice brings a comprehensive range of skills across multiple domains
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800 p-6 shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <div
                className={`absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br ${category.color} opacity-20 blur-3xl transition-all duration-500 group-hover:opacity-30`}
              />

              <div className="relative z-10">
                <div
                  className={`mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-r ${category.color} text-white shadow-lg`}
                >
                  {category.icon}
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">{category.title}</h3>
                <p className="mb-6 text-slate-300">{category.description}</p>
                <Link href="/about#skills" className="inline-block">
                  <Button
                    variant="ghost"
                    className="group/btn border border-slate-600 text-slate-200 hover:bg-slate-700 hover:text-white"
                  >
                    <span>Explore Skills</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
