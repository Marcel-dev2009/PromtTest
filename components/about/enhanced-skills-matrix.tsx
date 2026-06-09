/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import {
  Aperture,
  AudioLines,
  Blocks,
  Briefcase,
  Cloud,
  Code,
  Cog,
  Database,
  Film,
  Fingerprint,
  Globe,
  Headphones,
  ImageIcon,
  Layout,
  LineChart,
  MessageSquare,
  Mic,
  PenTool,
  Play,
  Search,
  Server,
  Settings,
  Smartphone,
  Users,
  Video,
  Wand2,
  ArrowRight,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

// Comprehensive skills data
const skillsCategories = [
  {
    id: "technical",
    name: "Technical Skills",
    icon: <Code className="h-6 w-6" />,
    description: "Programming languages, frameworks, and development tools",
    skills: [
      { name: "Next.js", level: 95, icon: <Blocks className="h-4 w-4" /> },
      { name: "React", level: 92, icon: <Layout className="h-4 w-4" /> },
      { name: "TypeScript", level: 90, icon: <Code className="h-4 w-4" /> },
      { name: "Tailwind CSS", level: 95, icon: <PenTool className="h-4 w-4" /> },
      { name: "Motoko", level: 85, icon: <Fingerprint className="h-4 w-4" /> },
      { name: "Backend Development", level: 88, icon: <Server className="h-4 w-4" /> },
      { name: "Responsive Design", level: 95, icon: <Smartphone className="h-4 w-4" /> },
      { name: "API Integration", level: 90, icon: <Settings className="h-4 w-4" /> },
      { name: "Database Design", level: 85, icon: <Database className="h-4 w-4" /> },
    ],
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-950/40",
    textColor: "text-blue-300",
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    icon: <Cloud className="h-6 w-6" />,
    description: "Cloud platforms, deployment, and infrastructure management",
    skills: [
      { name: "AWS", level: 88, icon: <Cloud className="h-4 w-4" /> },
      { name: "Google Cloud", level: 85, icon: <Cloud className="h-4 w-4" /> },
      { name: "Azure", level: 82, icon: <Cloud className="h-4 w-4" /> },
      { name: "Vercel", level: 95, icon: <Server className="h-4 w-4" /> },
      { name: "Cloudflare", level: 90, icon: <Globe className="h-4 w-4" /> },
      { name: "Supabase", level: 92, icon: <Database className="h-4 w-4" /> },
      { name: "CI/CD Pipelines", level: 85, icon: <Cog className="h-4 w-4" /> },
      { name: "Docker", level: 80, icon: <Blocks className="h-4 w-4" /> },
      { name: "Serverless Architecture", level: 88, icon: <Server className="h-4 w-4" /> },
    ],
    color: "from-indigo-500 to-purple-500",
    bgColor: "bg-indigo-950/40",
    textColor: "text-indigo-300",
  },
  {
    id: "media",
    name: "Media Production",
    icon: <Film className="h-6 w-6" />,
    description: "Video, audio, and visual content creation",
    skills: [
      { name: "Video Editing", level: 90, icon: <Video className="h-4 w-4" /> },
      { name: "Audio Editing", level: 85, icon: <AudioLines className="h-4 w-4" /> },
      { name: "Photography", level: 88, icon: <ImageIcon className="h-4 w-4" /> },
      { name: "Videography", level: 90, icon: <Film className="h-4 w-4" /> },
      { name: "Cinematography", level: 85, icon: <Aperture className="h-4 w-4" /> },
      { name: "Live Streaming", level: 92, icon: <Play className="h-4 w-4" /> },
      { name: "Graphic Design", level: 88, icon: <PenTool className="h-4 w-4" /> },
      { name: "Motion Graphics", level: 85, icon: <Wand2 className="h-4 w-4" /> },
      { name: "Sound Design", level: 82, icon: <Headphones className="h-4 w-4" /> },
    ],
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-950/40",
    textColor: "text-orange-300",
  },
  {
    id: "leadership",
    name: "Leadership & Management",
    icon: <Briefcase className="h-6 w-6" />,
    description: "Team leadership, project management, and strategic planning",
    skills: [
      { name: "Team Leadership", level: 95, icon: <Users className="h-4 w-4" /> },
      { name: "Strategic Planning", level: 92, icon: <LineChart className="h-4 w-4" /> },
      { name: "Project Management", level: 90, icon: <Briefcase className="h-4 w-4" /> },
      { name: "Mentorship", level: 95, icon: <Users className="h-4 w-4" /> },
      { name: "Crisis Management", level: 88, icon: <LineChart className="h-4 w-4" /> },
      { name: "Decision Making", level: 92, icon: <Briefcase className="h-4 w-4" /> },
      { name: "Resource Allocation", level: 85, icon: <LineChart className="h-4 w-4" /> },
      { name: "Stakeholder Management", level: 90, icon: <Users className="h-4 w-4" /> },
    ],
    color: "from-emerald-500 to-green-500",
    bgColor: "bg-emerald-950/40",
    textColor: "text-emerald-300",
  },
  {
    id: "soft",
    name: "Soft Skills",
    icon: <MessageSquare className="h-6 w-6" />,
    description: "Communication, interpersonal, and emotional intelligence",
    skills: [
      { name: "Negotiation", level: 92, icon: <MessageSquare className="h-4 w-4" /> },
      { name: "Public Speaking", level: 95, icon: <Mic className="h-4 w-4" /> },
      { name: "Human Relationships", level: 95, icon: <Users className="h-4 w-4" /> },
      { name: "Emotional Intelligence", level: 90, icon: <Users className="h-4 w-4" /> },
      { name: "Conflict Resolution", level: 88, icon: <MessageSquare className="h-4 w-4" /> },
      { name: "Cross-cultural Communication", level: 90, icon: <Globe className="h-4 w-4" /> },
      { name: "Adaptability", level: 95, icon: <Settings className="h-4 w-4" /> },
      { name: "Critical Thinking", level: 92, icon: <Briefcase className="h-4 w-4" /> },
      { name: "Time Management", level: 88, icon: <LineChart className="h-4 w-4" /> },
    ],
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-950/40",
    textColor: "text-pink-300",
  },
]

// All skills flattened for search
const allSkills = skillsCategories.flatMap((category) =>
  category.skills.map((skill) => ({
    ...skill,
    category: category.id,
    categoryName: category.name,
    categoryColor: category.color,
  })),
)

// Custom Tab Button Component
const CustomTabButton = ({
  category,
  isActive,
  onClick,
}: {
  category: (typeof skillsCategories)[0]
  isActive: boolean
  onClick: () => void
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-all",
        isActive
          ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
          : "bg-slate-800 text-slate-300 hover:bg-slate-700",
      )}
    >
      {category.icon}
      <span className="hidden sm:inline">{category.name}</span>
    </button>
  )
}

// Skill Level Indicator Component
const SkillLevelIndicator = ({
  level,
  color,
  isInView,
  delay = 0,
}: {
  level: number
  color: string
  isInView: boolean
  delay?: number
}) => {
  // Determine level category
  let levelCategory = "Beginner"
  let levelColor = "text-slate-400"

  if (level >= 90) {
    levelCategory = "Expert"
    levelColor = "text-green-400"
  } else if (level >= 80) {
    levelCategory = "Advanced"
    levelColor = "text-blue-400"
  } else if (level >= 70) {
    levelCategory = "Proficient"
    levelColor = "text-yellow-400"
  } else if (level >= 60) {
    levelCategory = "Intermediate"
    levelColor = "text-orange-400"
  }

  return (
    <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-700">
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1, delay }}
        className={`h-full rounded-full bg-gradient-to-r ${color}`}
      />
      <div className="absolute -top-6 right-0 flex items-center gap-2">
        <span className={`text-xs font-medium ${levelColor}`}>{levelCategory}</span>
        <span className="text-xs font-bold text-white">{level}%</span>
      </div>
    </div>
  )
}

// Skill Card Component
const SkillCard = ({
  skill,
  category,
  isInView,
  index,
}: {
  skill: (typeof skillsCategories)[0]["skills"][0]
  category: (typeof skillsCategories)[0]
  isInView: boolean
  index: number
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={cn(
        "group relative overflow-hidden rounded-lg border border-slate-700 bg-slate-800 p-4 shadow-md transition-all duration-300 hover:shadow-lg",
        skill.level >= 90 && "border-green-800 shadow-green-900/20",
      )}
    >
      <div
        className={`absolute -right-10 -top-10 h-20 w-20 rounded-full bg-gradient-to-br ${category.color} opacity-10 blur-2xl transition-all duration-300 group-hover:opacity-20`}
      />

      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-r ${category.color} text-white shadow-md`}
            >
              {skill.icon}
            </div>
            <span className="font-medium text-white">{skill.name}</span>
          </div>
        </div>

        <div className="mt-4">
          <SkillLevelIndicator level={skill.level} color={category.color} isInView={isInView} delay={index * 0.05} />
        </div>
      </div>
    </motion.div>
  )
}

// Skill Chart Component
const SkillChart = ({
  skill,
  category,
  isInView,
  index,
}: {
  skill: (typeof skillsCategories)[0]["skills"][0]
  category: (typeof skillsCategories)[0]
  isInView: boolean
  index: number
}) => {
  // Calculate the height based on the skill level (50px to 150px)
  const height = 50 + (skill.level / 100) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="flex flex-col items-center"
    >
      <div className="relative mb-2 flex w-full flex-col items-center">
        <motion.div
          initial={{ height: 0 }}
          animate={isInView ? { height } : { height: 0 }}
          transition={{ duration: 0.8, delay: index * 0.05 }}
          className={`w-16 rounded-t-lg bg-gradient-to-t ${category.color}`}
        />
        <div
          className={`absolute -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r ${category.color} text-white shadow-lg`}
        >
          {skill.icon}
        </div>
      </div>
      <div className="mt-2 text-center">
        <p className="font-medium text-white">{skill.name}</p>
        <p className="text-sm font-bold text-white">{skill.level}%</p>
      </div>
    </motion.div>
  )
}

// Radar Chart Component
const RadarChart = ({ skills, category, isInView }: { skills: any[]; category: any; isInView: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [size, setSize] = useState(300)
  const [visibleSkills, setVisibleSkills] = useState(skills.slice(0, 8))
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    setVisibleSkills(showAll ? skills : skills.slice(0, 8))
  }, [skills, showAll])

  useEffect(() => {
    const updateSize = () => {
      const container = canvasRef.current?.parentElement
      if (container) {
        const newSize = Math.min(container.clientWidth, 500)
        setSize(newSize)
      }
    }

    updateSize()
    window.addEventListener("resize", updateSize)
    return () => window.removeEventListener("resize", updateSize)
  }, [])

  useEffect(() => {
    if (!canvasRef.current || !isInView) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = Math.min(centerX, centerY) - 30

    // Draw background
    ctx.fillStyle = "#1e293b" // slate-800
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.fill()

    // Draw radar levels
    const levels = 5
    ctx.strokeStyle = "#334155" // slate-700
    ctx.lineWidth = 1

    for (let i = 1; i <= levels; i++) {
      const levelRadius = (radius * i) / levels
      ctx.beginPath()
      ctx.arc(centerX, centerY, levelRadius, 0, Math.PI * 2)
      ctx.stroke()
    }

    // Draw axes
    const numSkills = visibleSkills.length
    const angleStep = (Math.PI * 2) / numSkills

    ctx.strokeStyle = "#475569" // slate-600
    ctx.lineWidth = 1

    visibleSkills.forEach((_, i) => {
      const angle = i * angleStep - Math.PI / 2 // Start from top
      const x = centerX + radius * Math.cos(angle)
      const y = centerY + radius * Math.sin(angle)

      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(x, y)
      ctx.stroke()
    })

    // Draw skill labels
    ctx.fillStyle = "#f8fafc" // slate-50
    ctx.font = "12px sans-serif"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"

    visibleSkills.forEach((skill, i) => {
      const angle = i * angleStep - Math.PI / 2 // Start from top
      const labelRadius = radius + 20
      const x = centerX + labelRadius * Math.cos(angle)
      const y = centerY + labelRadius * Math.sin(angle)

      ctx.fillText(skill.name, x, y)
    })

    // Draw skill data
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--primary-500") || "#3b82f6"
    ctx.globalAlpha = 0.2
    ctx.beginPath()

    visibleSkills.forEach((skill, i) => {
      const angle = i * angleStep - Math.PI / 2 // Start from top
      const skillRadius = (radius * skill.level) / 100
      const x = centerX + skillRadius * Math.cos(angle)
      const y = centerY + skillRadius * Math.sin(angle)

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })

    ctx.closePath()
    ctx.fill()

    // Draw skill points and connecting lines
    ctx.globalAlpha = 1
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--primary-500") || "#3b82f6"
    ctx.lineWidth = 2
    ctx.beginPath()

    visibleSkills.forEach((skill, i) => {
      const angle = i * angleStep - Math.PI / 2 // Start from top
      const skillRadius = (radius * skill.level) / 100
      const x = centerX + skillRadius * Math.cos(angle)
      const y = centerY + skillRadius * Math.sin(angle)

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })

    ctx.closePath()
    ctx.stroke()

    // Draw skill points
    ctx.fillStyle = "#f8fafc" // slate-50
    visibleSkills.forEach((skill, i) => {
      const angle = i * angleStep - Math.PI / 2 // Start from top
      const skillRadius = (radius * skill.level) / 100
      const x = centerX + skillRadius * Math.cos(angle)
      const y = centerY + skillRadius * Math.sin(angle)

      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fill()
    })
  }, [isInView, visibleSkills, size])

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center justify-center p-4">
        <canvas ref={canvasRef} width={size} height={size} className="max-w-full" />
      </div>

      {skills.length > 8 && (
        <div className="mt-4 flex justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAll(!showAll)}
            className="border-slate-600 text-primary hover:text-white hover:bg-slate-700"
          >
            {showAll ? "Show Less" : `Show All (${skills.length})`}
          </Button>
        </div>
      )}
    </div>
  )
}

// Skill Comparison Component
const SkillComparison = ({
  skills,
  category,
  isInView,
}: {
  skills: (typeof skillsCategories)[0]["skills"]
  category: (typeof skillsCategories)[0]
  isInView: boolean
}) => {
  const [visibleSkills, setVisibleSkills] = useState(skills.slice(0, 6))
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    setVisibleSkills(showAll ? skills : skills.slice(0, 6))
  }, [skills, showAll])

  return (
    <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-800 p-6">
      <h3 className="mb-6 text-center text-xl font-bold text-white">Skills Comparison</h3>
      <div className="relative h-[400px]">
        {visibleSkills.map((skill, index) => {
          // Calculate height percentage based on skill level (max height is 300px)
          const heightPx = (skill.level / 100) * 300
          const delay = index * 0.1

          return (
            <motion.div
              key={skill.name}
              className="group absolute bottom-10 flex w-full cursor-pointer flex-col items-center transition-all duration-300 hover:z-10"
              style={{
                left: `${(index / (visibleSkills.length - 1 || 1)) * 100}%`,
                transform: "translateX(-50%)",
              }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative mb-2 flex flex-col items-center">
                <motion.div
                  initial={{ height: 0 }}
                  animate={isInView ? { height: heightPx } : { height: 0 }}
                  transition={{ duration: 0.8, delay }}
                  className={`w-8 rounded-t-md bg-gradient-to-t ${category.color} transition-all duration-300 group-hover:w-10`}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, delay: delay + 0.3 }}
                  className={`absolute -top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r ${category.color} text-white shadow-lg transition-all duration-300 group-hover:scale-110`}
                >
                  {skill.icon}
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.5, delay: delay + 0.2 }}
                className="mt-2 text-center"
              >
                <p className="text-xs font-medium text-white sm:text-sm">{skill.name}</p>
                <p className="text-xs font-bold text-white">{skill.level}%</p>
              </motion.div>
            </motion.div>
          )
        })}
        {/* Background grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between">
          {[0, 25, 50, 75, 100].map((level) => (
            <div key={level} className="relative h-0 w-full">
              <div className="absolute left-0 right-0 h-px w-full bg-slate-700" style={{ bottom: `${level * 3}px` }} />
              <span
                className="absolute -left-7 text-xs text-slate-400"
                style={{ bottom: `calc(${level * 3}px - 6px)` }}
              >
                {level}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {skills.length > 6 && (
        <div className="mt-4 flex justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAll(!showAll)}
            className="border-slate-600 text-primary hover:text-white hover:bg-slate-700"
          >
            {showAll ? "Show Less" : `Show All (${skills.length})`}
          </Button>
        </div>
      )}
    </div>
  )
}

export default function EnhancedSkillsMatrix() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const [activeCategory, setActiveCategory] = useState("technical")
  const [viewMode, setViewMode] = useState<"grid" | "chart" | "radar" | "compare">("compare")
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showAllSkills, setShowAllSkills] = useState(false)

  // Find the active category object
  const activeCategoryObj = skillsCategories.find((cat) => cat.id === activeCategory) || skillsCategories[0]

  // Handle search
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setIsSearching(false)
      setSearchResults([])
      return
    }

    setIsSearching(true)
    const query = searchQuery.toLowerCase()
    const results = allSkills.filter((skill) => skill.name.toLowerCase().includes(query))
    setSearchResults(results)
  }, [searchQuery])

  return (
    <section id="skills" ref={sectionRef} className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800/90" />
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
              <span className="relative z-10">Expertise & Skills</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-500/30"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            A comprehensive overview of Owoh Rejoice&apos;s diverse skill set across multiple domains
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8"
        >
          <div className="relative mb-6 flex items-center">
            <Search className="absolute left-3 h-5 w-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search for a skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border-slate-700 bg-slate-800 pl-10 text-white placeholder:text-slate-400 focus:border-primary-500 focus:ring-primary-500"
            />
          </div>

          <AnimatePresence mode="wait">
            {isSearching ? (
              <motion.div
                key="search-results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mb-8 rounded-lg border border-slate-700 bg-slate-800 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-medium text-white">
                    Search Results: <span className="font-bold text-primary-400">{searchResults.length}</span> skills
                    found
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery("")
                      setIsSearching(false)
                    }}
                    className="text-slate-300 hover:bg-slate-700 hover:text-white"
                  >
                    Clear Search
                  </Button>
                </div>

                {searchResults.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {searchResults.map((skill, index) => (
                      <motion.div
                        key={`${skill.category}-${skill.name}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="group relative overflow-hidden rounded-lg border border-slate-700 bg-slate-800 p-4 shadow-md transition-all duration-300 hover:shadow-lg"
                      >
                        <div
                          className={`absolute -right-10 -top-10 h-20 w-20 rounded-full bg-gradient-to-br ${skill.categoryColor} opacity-10 blur-2xl transition-all duration-300 group-hover:opacity-20`}
                        />

                        <div className="relative z-10">
                          <div className="mb-2 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div
                                className={`flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-r ${skill.categoryColor} text-white shadow-md`}
                              >
                                {skill.icon}
                              </div>
                              <span className="font-medium text-white">{skill.name}</span>
                            </div>
                            <Badge
                              className={`bg-slate-700 text-xs text-white hover:bg-slate-600`}
                              onClick={() => {
                                setSearchQuery("")
                                setIsSearching(false)
                                setActiveCategory(skill.category)
                              }}
                            >
                              {skill.categoryName}
                            </Badge>
                          </div>

                          <div className="mt-4">
                            <SkillLevelIndicator
                              level={skill.level}
                              color={skill.categoryColor}
                              isInView={isInView}
                              delay={index * 0.05}
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-lg bg-slate-800 py-8 text-center">
                    <Search className="mb-2 h-10 w-10 text-slate-500" />
                    <p className="text-lg font-medium text-white">No skills found matching &quote;`${searchQuery}`&quote;</p>
                    <p className="text-slate-400">Try a different search term or browse by category</p>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="category-tabs"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mb-8"
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {skillsCategories.map((category) => (
                      <CustomTabButton
                        key={category.id}
                        category={category}
                        isActive={activeCategory === category.id}
                        onClick={() => setActiveCategory(category.id)}
                      />
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant={viewMode === "grid" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                      className={`flex items-center gap-2 ${viewMode === "grid"
                          ? "bg-primary-500 text-white"
                          : "border-slate-600 bg-slate-700 text-white hover:bg-slate-600"
                        }`}
                    >
                      <Layout className="h-4 w-4" />
                      <span className="hidden sm:inline">Grid</span>
                    </Button>
                    <Button
                      variant={viewMode === "chart" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("chart")}
                      className={`flex items-center gap-2 ${viewMode === "chart"
                          ? "bg-primary-500 text-white"
                          : "border-slate-600 bg-slate-700 text-white hover:bg-slate-600"
                        }`}
                    >
                      <LineChart className="h-4 w-4" />
                      <span className="hidden sm:inline">Chart</span>
                    </Button>
                    <Button
                      variant={viewMode === "radar" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("radar")}
                      className={`flex items-center gap-2 ${viewMode === "radar"
                          ? "bg-primary-500 text-white"
                          : "border-slate-600 bg-slate-700 text-white hover:bg-slate-600"
                        }`}
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full border border-current">
                        <span className="h-2 w-2 rounded-full bg-current"></span>
                      </span>
                      <span className="hidden sm:inline">Radar</span>
                    </Button>
                    <Button
                      variant={viewMode === "compare" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("compare")}
                      className={`flex items-center gap-2 ${viewMode === "compare"
                          ? "bg-primary-500 text-white"
                          : "border-slate-600 bg-slate-700 text-white hover:bg-slate-600"
                        }`}
                    >
                      <Blocks className="h-4 w-4" />
                      <span className="hidden sm:inline">Compare</span>
                    </Button>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-700 bg-slate-800 p-6 shadow-lg">
                  <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r ${activeCategoryObj.color} text-white shadow-lg`}
                      >
                        {activeCategoryObj.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{activeCategoryObj.name}</h3>
                        <p className="text-sm text-slate-300">{activeCategoryObj.description}</p>
                      </div>
                    </div>
                    <Badge className="w-fit bg-slate-700 text-white">{activeCategoryObj.skills.length} skills</Badge>
                  </div>

                  <AnimatePresence mode="wait">
                    {viewMode === "grid" && (
                      <motion.div
                        key="grid-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                          {(showAllSkills ? activeCategoryObj.skills : activeCategoryObj.skills.slice(0, 6)).map(
                            (skill, index) => (
                              <SkillCard
                                key={skill.name}
                                skill={skill}
                                category={activeCategoryObj}
                                isInView={isInView}
                                index={index}
                              />
                            ),
                          )}
                        </div>

                        {activeCategoryObj.skills.length > 6 && (
                          <div className="mt-6 flex justify-center">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setShowAllSkills(!showAllSkills)}
                              className="border-slate-600 text-primary hover:text-white hover:bg-slate-700"
                            >
                              {showAllSkills ? "Show Less" : `Show All Skills (${activeCategoryObj.skills.length})`}
                            </Button>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {viewMode === "chart" && (
                      <motion.div
                        key="chart-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
                          {(showAllSkills ? activeCategoryObj.skills : activeCategoryObj.skills.slice(0, 6)).map(
                            (skill, index) => (
                              <SkillChart
                                key={skill.name}
                                skill={skill}
                                category={activeCategoryObj}
                                isInView={isInView}
                                index={index}
                              />
                            ),
                          )}
                        </div>

                        {activeCategoryObj.skills.length > 6 && (
                          <div className="mt-6 flex justify-center">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setShowAllSkills(!showAllSkills)}
                              className="border-slate-600 text-primary hover:text-white hover:bg-slate-700"
                            >
                              {showAllSkills ? "Show Less" : `Show All Skills (${activeCategoryObj.skills.length})`}
                            </Button>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {viewMode === "radar" && (
                      <motion.div
                        key="radar-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex justify-center"
                      >
                        <RadarChart
                          skills={activeCategoryObj.skills}
                          category={activeCategoryObj}
                          isInView={isInView}
                        />
                      </motion.div>
                    )}

                    {viewMode === "compare" && (
                      <motion.div
                        key="compare-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <SkillComparison
                          skills={activeCategoryObj.skills}
                          category={activeCategoryObj}
                          isInView={isInView}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="mb-4 text-lg text-slate-300">Looking for a specific expertise or collaboration opportunity?</p>
          <Button asChild size="lg" className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none"
          >
            <a href="/contact" className="flex items-center gap-2">
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
