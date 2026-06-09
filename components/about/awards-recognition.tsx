"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { Search, Filter, ChevronDown, ChevronUp, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

// Award data
const awards = [
  {
    id: "forbes-under-30",
    title: "Forbes Under 30",
    category: "Technology & Innovation",
    year: "2022",
    image: "/forbes-under-30-trophy.png",
    description:
      "Recognized in the prestigious Forbes Under 30 list for contributions to technology and social impact.",
  },
  {
    id: "global-changemaker",
    title: "Global Changemaker Award",
    category: "Youth Leadership",
    year: "2021",
    image: "/golden-trophy.png",
    description: "Honored for exceptional leadership in driving technological solutions for global challenges.",
  },
  {
    id: "tech-innovation",
    title: "Tech Innovation Prize",
    category: "Digital Transformation",
    year: "2020",
    image: "/placeholder.svg?key=od75j",
    description: "Awarded for pioneering digital transformation initiatives with measurable social impact.",
  },
  {
    id: "women-in-tech",
    title: "Women in Tech Trailblazer",
    category: "Leadership",
    year: "2021",
    image: "/women-in-tech-award.png",
    description: "Recognized for outstanding contributions to advancing women's representation in technology.",
  },
  {
    id: "digital-impact",
    title: "Digital Impact Award",
    category: "Social Innovation",
    year: "2019",
    image: "/digital-impact-award.png",
    description: "Honored for creating technology solutions that address critical social challenges.",
  },
  {
    id: "young-entrepreneur",
    title: "Young Entrepreneur of the Year",
    category: "Business",
    year: "2018",
    image: "/placeholder.svg?key=cz63p",
    description: "Recognized for exceptional business acumen and entrepreneurial achievements.",
  },
]

export default function AwardsRecognition() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  // Filter awards based on search term and category
  const filteredAwards = awards.filter((award) => {
    const matchesSearch =
      award.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      award.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      award.category.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory ? award.category === selectedCategory : true

    return matchesSearch && matchesCategory
  })

  // Get unique categories for filter
  const categories = Array.from(new Set(awards.map((award) => award.category)))

  // Display limited awards unless showAll is true
  const displayedAwards = showAll ? filteredAwards : filteredAwards.slice(0, 3)

  // Stats for the awards
  const stats = [
    { label: "Total Awards", value: awards.length },
    { label: "Categories", value: categories.length },
    { label: "Years Active", value: "2018-2023" },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-slate-900 py-24"
      id="awards"
      aria-labelledby="awards-heading"
    >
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
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl" id="awards-heading">
            <span className="relative inline-block">
              <span className="relative z-10">Awards & Recognition</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-500/30"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Celebrating achievements and contributions to technology and innovation
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-12 max-w-4xl"
        >
          <div className="grid grid-cols-3 gap-4 rounded-xl bg-slate-800/50 p-6 shadow-lg">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-primary-400">{stat.value}</div>
                <div className="text-sm text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-12 max-w-4xl"
        >
          <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <div className="relative flex-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full rounded-lg border border-slate-600 bg-slate-800 py-2 pl-10 pr-3 text-white placeholder-slate-400 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Search awards..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Filter className="h-5 w-5 text-slate-400" />
              </div>
              <select
                className="block w-full rounded-lg border border-slate-600 bg-slate-800 py-2 pl-10 pr-10 text-white shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                value={selectedCategory || ""}
                onChange={(e) => setSelectedCategory(e.target.value || null)}
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Awards Grid */}
        <div className="mx-auto mt-12 max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {displayedAwards.map((award, index) => (
                <motion.div
                  key={award.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800 shadow-md transition-all duration-300 hover:shadow-lg hover:shadow-primary-900/20"
                >
                  <div className="relative flex h-48 items-center justify-center overflow-hidden bg-slate-700 p-6">
                    <Image
                      src={award.image || "/placeholder.svg"}
                      alt={award.title}
                      width={120}
                      height={120}
                      className="h-auto max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="rounded-full bg-primary-900/50 px-3 py-1 text-xs font-medium text-primary-300">
                        {award.category}
                      </span>
                      <span className="text-sm font-medium text-slate-400">{award.year}</span>
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-white">{award.title}</h3>
                    <p className="mb-4 text-slate-300">{award.description}</p>
                    <Link href={`/recognitions/${award.id}`} className="inline-block">
                      <Button
                        variant="outline"
                        className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none"
                      >
                        <span>View Details</span>
                        <ExternalLink className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Show More/Less Button */}
          {filteredAwards.length > 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 text-center"
            >
              <Button
                onClick={() => setShowAll(!showAll)}
                variant="outline"
                className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600"
              >
                {showAll ? (
                  <>
                    Show Less <ChevronUp className="ml-2 h-4 w-4" />
                  </>
                ) : (
                  <>
                    Show More <ChevronDown className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
