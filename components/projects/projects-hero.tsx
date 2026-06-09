"use client"

import { useState, type SubmitEvent} from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Search, Filter, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
// import { projectStats, industryCategories } from "@/components/data/projects-data"
import { projectStats , industryCategories } from "@/data/projects-data";
export default function ProjectsHero() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries")

  // Handle search submission
  const handleSearch = (e: SubmitEvent) => {
    e.preventDefault()

    // Construct the query string
    const params = new URLSearchParams()

    if (searchQuery) {
      params.set("search", searchQuery)
    }

    if (selectedIndustry !== "All Industries") {
      params.set("category", selectedIndustry)
    }

    // Navigate to the project grid section with search parameters
    const queryString = params.toString()
    router.push(`/projects${queryString ? `?${queryString}` : ""}#project-grid`)
  }

  // Handle popular search clicks
  const handlePopularSearch = (category: string) => {
    router.push(`/projects?category=${encodeURIComponent(category)}#project-grid`)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24 md:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/10 to-slate-950" />

        {/* Animated shapes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
          className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-primary-800/10 blur-[100px]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse", delay: 0.5 }}
          className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-secondary-700/10 blur-[100px]"
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-primary-700/20 to-transparent" />
        <div className="absolute left-0 bottom-1/4 h-px w-full bg-gradient-to-r from-transparent via-secondary-700/20 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge className="mb-4 bg-secondary-700/80 px-4 py-1 text-sm text-white backdrop-blur-sm">
              Transforming Ideas into Reality
            </Badge>
            <h1 className="font-playfair text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Innovative Projects <br />
              <span className="bg-gradient-to-r from-secondary-400 to-primary-400 bg-clip-text text-transparent">
                Across Industries
              </span>
            </h1>
            <p className="mt-6 text-lg text-slate-300 md:text-xl">
              Explore my portfolio of impactful projects spanning digital transformation, youth empowerment, renewable
              energy, and global leadership initiatives.
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8"
          >
            <form onSubmit={handleSearch} className="flex flex-col gap-4 md:flex-row">
              <div className="relative flex-1">
                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Search className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-white placeholder-slate-400 backdrop-blur-sm focus:border-secondary-700 focus:outline-none focus:ring-2 focus:ring-secondary-700/50"
                />
              </div>
              <div className="relative">
                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <Filter className="h-5 w-5" />
                </div>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="h-full w-full appearance-none rounded-lg border border-white/10 bg-white/5 py-3 pl-10 pr-10 text-white backdrop-blur-sm focus:border-secondary-700 focus:outline-none focus:ring-2 focus:ring-secondary-700/50 md:w-48"
                >
                  {industryCategories.map((industry) => (
                    <option key={industry} value={industry} className="bg-slate-900 text-white">
                      {industry}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
              <Button
                type="submit"
                className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white hover:from-secondary-600 hover:to-primary-600"
              >
                Find Projects
              </Button>
            </form>
          </motion.div>

          {/* Popular searches */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-4 flex flex-wrap justify-center gap-2"
          >
            <span className="text-sm text-slate-400">Popular searches:</span>
            <button
              onClick={() => handlePopularSearch("Digital Transformation")}
              className="text-sm text-secondary-400 hover:text-white"
            >
              Digital Transformation
            </button>
            <span className="text-slate-600">•</span>
            <button
              onClick={() => handlePopularSearch("Youth Empowerment")}
              className="text-sm text-secondary-400 hover:text-white"
            >
              Youth Empowerment
            </button>
            <span className="text-slate-600">•</span>
            <button
              onClick={() => handlePopularSearch("Renewable Energy")}
              className="text-sm text-secondary-400 hover:text-white"
            >
              Renewable Energy
            </button>
          </motion.div>

          {/* Project Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4"
          >
            {projectStats.map((stat, index) => (
              <div key={index} className="rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="font-playfair text-3xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-12"
          >
            <Button
              asChild
              variant="outline"
              className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <a href="#project-grid">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </motion.div>

          {/* NDA Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-8"
          >
            <div className="rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <p className="text-sm text-slate-400 text-center">
                <span className="font-medium text-white">Note:</span> The projects showcased here represent only a portion of my work portfolio. Many other projects are protected by{" "}
                <span className="font-medium text-secondary-400">NDA agreements</span> and cannot be publicly disclosed.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
