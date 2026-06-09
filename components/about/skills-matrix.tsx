"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Code, Database, FileText, Globe, Layout, LineChart, MessageSquare, Mic, PenTool, Users } from "lucide-react"

// Skills data
const skillsCategories = [
  {
    name: "Technical Skills",
    icon: <Code className="h-6 w-6" />,
    skills: [
      { name: "Frontend Development", level: 95, icon: <Layout className="h-4 w-4" /> },
      { name: "React & Next.js", level: 90, icon: <Code className="h-4 w-4" /> },
      { name: "TypeScript", level: 85, icon: <FileText className="h-4 w-4" /> },
      { name: "Backend Development", level: 80, icon: <Database className="h-4 w-4" /> },
      { name: "UI/UX Design", level: 85, icon: <PenTool className="h-4 w-4" /> },
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Leadership",
    icon: <Users className="h-6 w-6" />,
    skills: [
      { name: "Team Management", level: 90, icon: <Users className="h-4 w-4" /> },
      { name: "Strategic Planning", level: 95, icon: <LineChart className="h-4 w-4" /> },
      { name: "Public Speaking", level: 90, icon: <Mic className="h-4 w-4" /> },
      { name: "Mentorship", level: 95, icon: <Users className="h-4 w-4" /> },
      { name: "Crisis Management", level: 85, icon: <LineChart className="h-4 w-4" /> },
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Communication",
    icon: <MessageSquare className="h-6 w-6" />,
    skills: [
      { name: "Content Creation", level: 90, icon: <FileText className="h-4 w-4" /> },
      { name: "Storytelling", level: 95, icon: <MessageSquare className="h-4 w-4" /> },
      { name: "Cross-cultural Communication", level: 85, icon: <Globe className="h-4 w-4" /> },
      { name: "Technical Writing", level: 80, icon: <FileText className="h-4 w-4" /> },
      { name: "Media Relations", level: 85, icon: <Mic className="h-4 w-4" /> },
    ],
    color: "from-green-500 to-teal-500",
  },
]

export default function SkillsMatrix() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-slate-50 py-24 dark:bg-slate-950">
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
              <span className="relative z-10">Skills Matrix</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-200 dark:bg-primary-900/40"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Expertise across technology, leadership, and communication
          </p>
        </motion.div>

        <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {skillsCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="mb-6 flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${category.color} text-white`}
                >
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{category.name}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.6, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 dark:text-slate-400">{skill.icon}</span>
                        <span className="font-medium text-slate-700 dark:text-slate-200">{skill.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3 }}
                        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
