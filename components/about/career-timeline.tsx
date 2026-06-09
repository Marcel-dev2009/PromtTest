"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Award, Briefcase, GraduationCap, Lightbulb, Mic, Rocket, Users } from "lucide-react"

// Timeline data
const timelineEvents = [
  {
    year: "2023",
    title: "Global Tech Leadership Summit",
    description:
      "Keynote speaker on digital transformation and youth empowerment at the Global Tech Leadership Summit in Singapore.",
    icon: <Mic className="h-6 w-6" />,
    category: "Speaking",
  },
  {
    year: "2022",
    title: "Forbes Under 30 Recognition",
    description:
      "Recognized in the prestigious Forbes Under 30 list for contributions to technology and social impact.",
    icon: <Award className="h-6 w-6" />,
    category: "Achievement",
  },
  {
    year: "2021",
    title: "Digital Transformation Initiative",
    description:
      "Led a major digital transformation initiative for a multinational organization, impacting over 50,000 users across 20 countries.",
    icon: <Rocket className="h-6 w-6" />,
    category: "Project",
  },
  {
    year: "2020",
    title: "Youth Tech Mentorship Program",
    description:
      "Founded a mentorship program connecting young tech enthusiasts with industry leaders, with over 500 successful mentorship matches.",
    icon: <Users className="h-6 w-6" />,
    category: "Leadership",
  },
  {
    year: "2018",
    title: "Advanced Technology Certification",
    description:
      "Completed advanced certification in emerging technologies, focusing on AI, blockchain, and sustainable tech solutions.",
    icon: <GraduationCap className="h-6 w-6" />,
    category: "Education",
  },
  {
    year: "2016",
    title: "First Major Tech Innovation",
    description:
      "Developed and launched first major tech innovation, a platform connecting renewable energy solutions with communities in need.",
    icon: <Lightbulb className="h-6 w-6" />,
    category: "Innovation",
  },
  {
    year: "2014",
    title: "Career Launch in Technology",
    description:
      "Began professional journey in technology sector, focusing on web development and digital strategy for impact-driven organizations.",
    icon: <Briefcase className="h-6 w-6" />,
    category: "Career",
  },
]

// Category colors
const categoryColors: Record<string, string> = {
  Speaking: "bg-purple-900/30 text-purple-300 border border-purple-700/30",
  Achievement: "bg-yellow-900/30 text-yellow-300 border border-yellow-700/30",
  Project: "bg-blue-900/30 text-blue-300 border border-blue-700/30",
  Leadership: "bg-green-900/30 text-green-300 border border-green-700/30",
  Education: "bg-red-900/30 text-red-300 border border-red-700/30",
  Innovation: "bg-cyan-900/30 text-cyan-300 border border-cyan-700/30",
  Career: "bg-orange-900/30 text-orange-300 border border-orange-700/30",
}

// Category gradient colors for icons
const categoryGradients: Record<string, string> = {
  Speaking: "from-purple-500 to-purple-600",
  Achievement: "from-yellow-500 to-yellow-600",
  Project: "from-blue-500 to-blue-600",
  Leadership: "from-green-500 to-green-600",
  Education: "from-red-500 to-red-600",
  Innovation: "from-cyan-500 to-cyan-600",
  Career: "from-orange-500 to-orange-600",
}

export default function CareerTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800/90" />

        {/* Vertical timeline line - hidden on mobile, visible on md and up */}
        <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-transparent via-slate-700 to-transparent md:block" />

        {/* Vertical timeline line for mobile - left aligned */}
        <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-transparent via-slate-700 to-transparent md:hidden" />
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
              <span className="relative z-10">Career Timeline</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-500/30"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">Key milestones in Owoh Rejoice&apos;s professional journey</p>
        </motion.div>

        <div className="relative mt-16">
          {/* Timeline Events */}
          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative mb-16"
            >
              {/* Desktop layout - hidden on mobile, visible on md and up */}
              <div
                className={`hidden md:flex ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                } items-center justify-center gap-8 md:gap-12 lg:gap-16`}
              >
                {/* Timeline content - left or right based on index */}
                <div className={`w-5/12 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-400">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs ${categoryColors[event.category]}`}>
                        {event.category}
                      </span>
                      {index % 2 === 0 ? <span className="ml-auto">{event.year}</span> : <span>{event.year}</span>}
                    </div>

                    <div className="group">
                      <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-primary-400">
                        {event.title}
                      </h3>

                      <p className="text-slate-300">{event.description}</p>
                    </div>
                  </div>
                </div>

                {/* Center icon for desktop */}
                <div className="absolute left-1/2 z-10 flex -translate-x-1/2 transform items-center justify-center">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full border-4 border-slate-800 bg-gradient-to-r ${categoryGradients[event.category]} text-white shadow-lg`}
                  >
                    {event.icon}
                  </div>
                </div>

                {/* Empty space for the other side */}
                <div className="w-5/12"></div>
              </div>

              {/* Mobile layout - visible on mobile, hidden on md and up */}
              <div className="flex md:hidden">
                {/* Left-aligned icon for mobile */}
                <div className="mr-4 flex-shrink-0 z-10">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-800 bg-gradient-to-r ${categoryGradients[event.category]} text-white shadow-lg`}
                  >
                    {event.icon}
                  </div>
                </div>

                {/* Content for mobile - always left-aligned */}
                <div className="flex-grow">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-sm font-semibold text-slate-400">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs ${categoryColors[event.category]}`}>
                        {event.category}
                      </span>
                      <span>{event.year}</span>
                    </div>

                    <div className="group">
                      <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-primary-400">
                        {event.title}
                      </h3>

                      <p className="text-slate-300">{event.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
