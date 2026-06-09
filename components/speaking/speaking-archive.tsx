"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronUp, Search, Calendar, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { speakingEngagements } from "@/components/data/speaking-engagements"
import SpeakingCard from "@/components/speaking/speaking-card"

// Get past engagements
const pastEngagements = speakingEngagements
  .filter((engagement) => engagement.status === "past")
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

// Extract unique years for filtering
const years = Array.from(
  new Set(pastEngagements.map((engagement) => new Date(engagement.date).getFullYear().toString())),
).sort((a, b) => Number.parseInt(b) - Number.parseInt(a))

// Extract unique event types for filtering
const eventTypes = Array.from(new Set(pastEngagements.map((engagement) => engagement.eventType))).sort()

export default function SpeakingArchive() {
  const [showAll, setShowAll] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedYear, setSelectedYear] = useState("all")
  const [selectedType, setSelectedType] = useState("all")

  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })

  // Filter engagements based on search and filters
  const filteredEngagements = pastEngagements.filter((engagement) => {
    // Search filter
    const matchesSearch =
      engagement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      engagement.event.toLowerCase().includes(searchQuery.toLowerCase()) ||
      engagement.description.toLowerCase().includes(searchQuery.toLowerCase())

    // Year filter
    const matchesYear = selectedYear === "all" || new Date(engagement.date).getFullYear().toString() === selectedYear

    // Type filter
    const matchesType = selectedType === "all" || engagement.eventType === selectedType

    return matchesSearch && matchesYear && matchesType
  })

  // Determine how many engagements to show
  const displayedEngagements = showAll ? filteredEngagements : filteredEngagements.slice(0, 9)

  return (
    <section
      id="archive"
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-24 md:py-32"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-10 bg-[url('/subtle-grid-pattern.png')] bg-repeat" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/3 h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

        {/* Accent glow */}
        <div className="absolute -left-20 bottom-1/4 h-72 w-72 rounded-full bg-primary-500/20 blur-3xl" />
        <div className="absolute -right-20 top-1/4 h-72 w-72 rounded-full bg-secondary-500/20 blur-3xl" />
      </div>
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-16 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">Speaking Archive</h2>
          <p className="mt-6 text-lg text-slate-300">Browse through my past speaking engagements and presentations</p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-500 to-primary-500 mx-auto rounded-full" />
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 grid gap-4 md:grid-cols-3"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              type="text"
              placeholder="Search engagements..."
              className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="relative">
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-full bg-slate-800/50 border-slate-700 text-white">
                <Calendar className="mr-2 h-4 w-4 text-slate-400" />
                <SelectValue placeholder="Filter by year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="relative">
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full bg-slate-800/50 border-slate-700 text-white">
                <Filter className="mr-2 h-4 w-4 text-slate-400" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {eventTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Engagements Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {displayedEngagements.map((engagement, index) => (
              <motion.div
                key={engagement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <SpeakingCard engagement={engagement} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* No Results Message */}
        {filteredEngagements.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 rounded-xl border border-slate-700 bg-slate-800/50 backdrop-blur-sm p-8 text-center shadow-md"
          >
            <h3 className="text-xl font-bold text-white">No engagements found</h3>
            <p className="mt-2 text-slate-300">Try adjusting your search or filters.</p>
          </motion.div>
        )}

        {/* Show More/Less Button */}
        {filteredEngagements.length > 9 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <Button
              onClick={() => setShowAll(!showAll)}
              variant="outline"
              className="group border border-slate-700 text-white hover:bg-slate-800 hover:border-slate-600"
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-1" />
                </>
              ) : (
                <>
                  Show More <ChevronDown className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
                </>
              )}
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
