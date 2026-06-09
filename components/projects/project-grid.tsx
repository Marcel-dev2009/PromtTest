/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useState, useEffect, useMemo } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Clock, Filter, Search, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "@/components/ui/external-link"

type DBProject = {
  id: string
  slug: string
  title: string
  description: string
  category: string
  type: string
  status: string
  image_url?: string
  link?: string
  external_link?: string
  github_link?: string
  code_link?: string
  tags?: string[]
}

function applyFilter(dataset: DBProject[], search: string, category: string, type: string, status: string) {
  const s = search.trim().toLowerCase()
  return dataset.filter(p => {
    if (category !== "All Categories" && p.category !== category) return false
    if (type !== "All Types" && p.type !== type) return false
    if (status !== "All Statuses" && p.status !== status) return false
    if (s) {
      const hay = `${p.title} ${p.description} ${(p.tags||[]).join(" ")}`.toLowerCase()
      if (!hay.includes(s)) return false
    }
    return true
  })
}

export default function ProjectGrid({ initialProjects }: { initialProjects: DBProject[] }) {
  const searchParams = useSearchParams()
  const router = useRouter()

  // Get initial filter values from URL parameters
  const initialSearch = searchParams.get("search") || ""
  const initialCategory = searchParams.get("category") || "All Categories"
  const initialType = searchParams.get("type") || "All Types"
  const initialStatus = searchParams.get("status") || "All Statuses"

  // State for filters
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [category, setCategory] = useState(initialCategory)
  const [type, setType] = useState(initialType)
  const [status, setStatus] = useState(initialStatus)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filteredProjects, setFilteredProjects] = useState<DBProject[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const filterOptions = useMemo(() => {
    const categories = Array.from(new Set(initialProjects.map(p => p.category)))
    const types = Array.from(new Set(initialProjects.map(p => p.type)))
    const statuses = Array.from(new Set(initialProjects.map(p => p.status)))
    return {
      categories: ["All Categories", ...categories],
      types: ["All Types", ...types],
      statuses: ["All Statuses", ...statuses],
    }
  }, [initialProjects])

  // Apply filters when component mounts or URL parameters change
  useEffect(() => {
    setIsLoading(true)

    // Short delay to show loading state
    setTimeout(() => {
      setSearchQuery(initialSearch)
      setCategory(initialCategory)
      setType(initialType)
      setStatus(initialStatus)

      // Filter projects based on URL parameters
      const filtered = applyFilter(initialProjects, initialSearch, initialCategory, initialType, initialStatus)
      setFilteredProjects(filtered)
      setIsLoading(false)
    }, 300)
  }, [initialSearch, initialCategory, initialType, initialStatus, initialProjects])

  // Apply filters and update URL
  const applyFilters = () => {
    setIsLoading(true)

    // Create new URLSearchParams
    const params = new URLSearchParams()

    // Add non-empty filters to URL
    if (searchQuery) params.set("search", searchQuery)
    if (category !== "All Categories") params.set("category", category)
    if (type !== "All Types") params.set("type", type)
    if (status !== "All Statuses") params.set("status", status)

    // Update URL
    router.push(`/projects?${params.toString()}#project-grid`)

    // Filter projects
    setTimeout(() => {
      const filtered = applyFilter(initialProjects, searchQuery, category, type, status)
      setFilteredProjects(filtered)
      setIsLoading(false)

      // Close filter panel on mobile
      setIsFilterOpen(false)
    }, 300)
  }

  // Reset filters
  const resetFilters = () => {
    setIsLoading(true)

    setSearchQuery("")
    setCategory("All Categories")
    setType("All Types")
    setStatus("All Statuses")

    // Update URL and filtered projects
    router.push("/projects#project-grid")

    setTimeout(() => {
      const filtered = applyFilter(initialProjects, "", "All Categories", "All Types", "All Statuses")
      setFilteredProjects(filtered)
      setIsLoading(false)

      // Close filter panel on mobile
      setIsFilterOpen(false)
    }, 300)
  }

  return (
    <section id="project-grid" className="bg-white py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">All Projects</h2>
            <p className="mt-2 text-slate-600">Browse through all projects or use filters to find specific ones</p>
          </div>

          <div className="flex w-full flex-wrap gap-3 md:w-auto">
            {/* Search input */}
            <div className="relative flex-1 md:w-64 md:flex-none">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 pl-10 text-slate-900 placeholder-slate-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              <div className="pointer-events-none absolute left-3 top-2.5 text-slate-400">
                <Search className="h-4 w-4" />
              </div>
            </div>

            {/* Filter toggle button (mobile) */}
            <Button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              variant="outline"
              className="flex items-center gap-2 md:hidden"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </Button>

            {/* Desktop filters */}
            <div className="hidden items-center gap-3 md:flex">
              {/* Category filter */}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                {filterOptions.categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              {/* Type filter */}
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                {filterOptions.types.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>

              {/* Status filter */}
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                {filterOptions.statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              {/* Apply filters button */}
              <Button onClick={applyFilters} className="bg-primary-600 hover:bg-primary-700">
                Apply Filters
              </Button>

              {/* Reset filters button */}
              {(searchQuery || category !== "All Categories" || type !== "All Types" || status !== "All Statuses") && (
                <Button onClick={resetFilters} variant="ghost" className="text-slate-400 hover:text-slate-900">
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile filters panel */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 md:hidden"
            >
              <div className="p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-medium text-slate-900">Filters</h3>
                  <Button
                    onClick={() => setIsFilterOpen(false)}
                    variant="ghost"
                    size="sm"
                    className="text-slate-400 hover:text-slate-900"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <div className="space-y-4">
                  {/* Category filter */}
                  <div>
                    <label htmlFor="category-mobile" className="mb-1 block text-sm text-slate-500">
                      Category
                    </label>
                    <select
                      id="category-mobile"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                    >
                      {filterOptions.categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Type filter */}
                  <div>
                    <label htmlFor="type-mobile" className="mb-1 block text-sm text-slate-500">
                      Type
                    </label>
                    <select
                      id="type-mobile"
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                    >
                      {filterOptions.types.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Status filter */}
                  <div>
                    <label htmlFor="status-mobile" className="mb-1 block text-sm text-slate-500">
                      Status
                    </label>
                    <select
                      id="status-mobile"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                    >
                      {filterOptions.statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={applyFilters} className="flex-1 bg-primary-600 hover:bg-primary-700">
                      Apply Filters
                    </Button>
                    <Button
                      onClick={resetFilters}
                      variant="outline"
                      className="border-slate-300 text-slate-700 hover:bg-slate-100"
                    >
                      Reset
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results count */}
        <div className="mb-6 text-slate-600">
          Showing {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
        </div>

        {/* Loading state */}
        <AnimatePresence>
          {isLoading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-60 items-center justify-center"
            >
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600"></div>
            </motion.div>
          ) : (
            /* Project grid */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {filteredProjects.length > 0 ? (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
                    >
                      {/* Project Image */}
                      <div className="relative aspect-video overflow-hidden">
                        <Image
                          src={project.image_url || "/placeholder.svg"}
                          alt={project.title}
                          width={500}
                          height={300}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />

                        {/* Category Badge */}
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-secondary-700/80 text-white backdrop-blur-sm">{project.category}</Badge>
                        </div>

                        {/* Status Badge */}
                        <div className="absolute top-3 left-3">
                          <Badge
                            className={`flex items-center gap-1 backdrop-blur-sm ${
                              project.status === "Completed"
                                ? "bg-green-700/80 text-white"
                                : project.status === "Ongoing"
                                  ? "bg-blue-700/80 text-white"
                                  : "bg-amber-700/80 text-white"
                            }`}
                          >
                            <Clock className="h-3 w-3" />
                            <span>{project.status}</span>
                          </Badge>
                        </div>
                      </div>

                      {/* Project Details */}
                      <div className="p-6">
                        <div className="mb-2 flex items-center gap-2">
                          <Badge variant="outline" className="border-primary-200 bg-primary-50 text-primary-700">
                            {project.type}
                          </Badge>
                        </div>

                        <h3 className="mb-2 font-playfair text-xl font-bold text-slate-900">{project.title}</h3>
                        <p className="mb-4 text-slate-600 line-clamp-2">{project.description}</p>

                        <div className="mb-4 flex flex-wrap gap-1">
                          {(project.tags||[]).slice(0, 3).map((tag, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="border-slate-200 bg-slate-50 text-slate-700 text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                          {(project.tags?.length||0) > 3 && (
                            <Badge variant="outline" className="border-slate-200 bg-slate-50 text-slate-700 text-xs">
                              +{(project.tags?.length||0) - 3} more
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <Link
                            href={project.link || (project.slug ? `/projects/${project.slug}` : "#")}
                            className="flex items-center gap-1 text-sm font-medium text-primary-700 transition-colors hover:text-primary-900"
                          >
                            View Details
                            <ArrowRight className="h-3 w-3" />
                          </Link>

                          {project.external_link && (
                            <ExternalLink
                              href={project.external_link}
                              className="text-sm font-medium text-slate-600 hover:text-slate-900"
                            >
                              Visit Project
                            </ExternalLink>
                          )}
                        </div>
                      </div>

                      {/* Hover effect */}
                      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-secondary-700 to-primary-700 transition-all duration-300 group-hover:w-full" />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                    <Search className="h-8 w-8 text-slate-400" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-slate-900">No projects found</h3>
                  <p className="mb-6 text-slate-600">Try adjusting your search or filter criteria</p>
                  <Button onClick={resetFilters} className="bg-primary-600 hover:bg-primary-700">
                    Reset Filters
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
