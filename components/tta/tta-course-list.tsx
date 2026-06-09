/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useEffect, useState } from "react"
import { Search, Filter, BookOpen, Clock, Star, ExternalLink, DollarSign, Gift, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Course {
  id: string
  title: string
  description: string | null
  category: string | null
  level: string | null
  age_min: number
  age_max: number
  free_url?: string | null
  paid_url?: string | null
  thumbnail?: string | null
  provider?: string | null
}

const sampleCourses: Course[] = []

const categories = ["All", "Programming", "Web Development", "Design", "Robotics", "Game Development"]
const ageGroups = ["All Ages", "7-10", "11-14", "15-18", "19-24", "25-30", "30+"]
const difficulties = ["All Levels", "Beginner", "Intermediate", "Advanced"]

// Helper function to extract YouTube video ID from URL
function extractYouTubeId(url: string): string | null {
  if (!url) return null
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/shorts\/([^&\n?#]+)/,
  ]
  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }
  return null
}

// Get YouTube thumbnail URL
function getYouTubeThumbnail(url: string): string | null {
  const videoId = extractYouTubeId(url)
  if (!videoId) return null
  // Use maxresdefault for best quality, fall back to hqdefault if needed
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
}

// Get thumbnail for any course URL (YouTube or custom)
function getCourseThumbnail(course: Course): string {
  // If custom thumbnail exists, use it
  if (course.thumbnail) return course.thumbnail
  
  // Try to extract YouTube thumbnail from free or paid URL
  const url = course.free_url || course.paid_url
  if (url) {
    const ytThumb = getYouTubeThumbnail(url)
    if (ytThumb) return ytThumb
  }
  
  // Fallback placeholder
  return "/placeholder.svg"
}

export default function TTACourseList({ reveal = true, stageMode = false }: { reveal?: boolean; stageMode?: boolean }) {
  const [courses, setCourses] = useState<Course[]>(sampleCourses)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedAge, setSelectedAge] = useState("All Ages")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All Levels")
  const [showFilters, setShowFilters] = useState(false)
  const [priceFilter, setPriceFilter] = useState<"all" | "free" | "paid">("all")

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch("/api/tta/courses", { cache: "no-store" })
        if (res.ok) {
          const json = await res.json()
          setCourses(json.data || [])
        }
      } catch {
        // ignore
      }
    })()
  }, [])

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (course.description || "").toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory
    const ageGroup = `${course.age_min}-${course.age_max}`
    const matchesAge = selectedAge === "All Ages" || ageGroup === selectedAge
    const matchesDifficulty = selectedDifficulty === "All Levels" || (course.level || "") === selectedDifficulty
    const matchesPrice =
      (priceFilter === "all" ||
      (priceFilter === "free" && course.free_url) ||
      (priceFilter === "paid" && course.paid_url && !course.free_url))

    return matchesSearch && matchesCategory && matchesAge && matchesDifficulty && matchesPrice
  })

  return (
    <div id="tta-courses" className="pt-28 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Explore Tech Courses</h1>
          <p className="text-purple-200 text-lg max-w-2xl mx-auto">
            Discover amazing free and paid courses to start your tech journey. All courses are carefully selected and curated.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 p-6 mb-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
            <Input
              placeholder="Search for courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400 rounded-xl text-lg"
            />
          </div>

          {/* Filter Toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="mb-4 border-purple-500/50 text-purple-200 hover:bg-purple-500/20"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
            <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showFilters ? "rotate-180" : ""}`} />
          </Button>

          {/* Filter Options */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-purple-500/20">
              {/* Category Filter */}
              <div>
                <label className="text-purple-300 text-sm font-medium mb-2 block">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                        selectedCategory === cat
                          ? "bg-purple-500 text-white"
                          : "bg-purple-800/50 text-purple-300 hover:bg-purple-700/50"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Age Filter */}
              <div>
                <label className="text-purple-300 text-sm font-medium mb-2 block">Age Group</label>
                <div className="flex flex-wrap gap-2">
                  {ageGroups.map((age) => (
                    <button
                      key={age}
                      onClick={() => setSelectedAge(age)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                        selectedAge === age
                          ? "bg-cyan-500 text-white"
                          : "bg-purple-800/50 text-purple-300 hover:bg-purple-700/50"
                      }`}
                    >
                      {age}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty Filter */}
              <div>
                <label className="text-purple-300 text-sm font-medium mb-2 block">Difficulty</label>
                <div className="flex flex-wrap gap-2">
                  {difficulties.map((diff) => (
                    <button
                      key={diff}
                      onClick={() => setSelectedDifficulty(diff)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                        selectedDifficulty === diff
                          ? "bg-green-500 text-white"
                          : "bg-purple-800/50 text-purple-300 hover:bg-purple-700/50"
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <label className="text-purple-300 text-sm font-medium mb-2 block">Price</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setPriceFilter("all")}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      priceFilter === "all"
                        ? "bg-purple-500 text-white"
                        : "bg-purple-800/50 text-purple-300 hover:bg-purple-700/50"
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setPriceFilter("free")}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all flex items-center gap-1 ${
                      priceFilter === "free"
                        ? "bg-green-500 text-white"
                        : "bg-purple-800/50 text-purple-300 hover:bg-purple-700/50"
                    }`}
                  >
                    <Gift className="w-3 h-3" /> Free
                  </button>
                  <button
                    onClick={() => setPriceFilter("paid")}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all flex items-center gap-1 ${
                      priceFilter === "paid"
                        ? "bg-orange-500 text-white"
                        : "bg-purple-800/50 text-purple-300 hover:bg-purple-700/50"
                    }`}
                  >
                    <DollarSign className="w-3 h-3" /> Paid
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-purple-300">
            Showing <span className="text-white font-bold">{filteredCourses.length}</span> courses
          </p>
        </div>

        {/* Course Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${stageMode ? 'perspective-[1200px]' : ''}`}>
          {filteredCourses.map((course, idx) => (
            <div
              key={course.id}
              className={`bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 overflow-hidden group transition-all duration-700 ${reveal ? 'opacity-100 translate-y-0 rotate-y-0' : 'opacity-0 translate-y-8 rotate-y-12'} ${stageMode ? 'will-change-transform [transform-style:preserve-3d]' : ''}`}
              style={stageMode ? { transitionDelay: reveal ? `${Math.min(idx * 60, 600)}ms` : '0ms' } : undefined}
            >
              {/* Thumbnail */}
              <div className="relative h-48 overflow-hidden bg-purple-800/30">
                <img
                  src={getCourseThumbnail(course)}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback if maxresdefault doesn't exist for YouTube
                    const target = e.target as HTMLImageElement
                    if (target.src.includes('maxresdefault')) {
                      const videoId = extractYouTubeId(course.free_url || course.paid_url || '')
                      if (videoId) {
                        target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                      }
                    } else {
                      target.src = "/placeholder.svg"
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900 to-transparent" />

                {/* Price Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {course.free_url && (
                    <Badge className="bg-green-500 text-white border-0">
                      <Gift className="w-3 h-3 mr-1" /> Free
                    </Badge>
                  )}
                  {course.paid_url && (
                    <Badge className="bg-orange-500 text-white border-0">
                      <DollarSign className="w-3 h-3 mr-1" /> Paid
                    </Badge>
                  )}
                </div>

                {/* Provider */}
                <div className="absolute bottom-4 left-4">
                  <span className="text-white/80 text-sm">{(course as any).provider || ""}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="border-purple-500/50 text-purple-300">
                    {course.category || "General"}
                  </Badge>
                  <Badge variant="outline" className="border-cyan-500/50 text-cyan-300">
                    {course.age_min}-{course.age_max} years
                  </Badge>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                  {course.title}
                </h3>
                <p className="text-purple-300 text-sm mb-4 line-clamp-2">{course.description}</p>

                {/* Meta Info */}
                <div className="flex items-center gap-4 mb-4 text-sm text-purple-400">
                  {(course as any).duration && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {(course as any).duration}
                    </span>
                  )}
                  <Badge
                    className={`
                    ${course.level === "Beginner" ? "bg-green-500/20 text-green-300" : ""}
                    ${course.level === "Intermediate" ? "bg-yellow-500/20 text-yellow-300" : ""}
                    ${course.level === "Advanced" ? "bg-red-500/20 text-red-300" : ""}
                  `}
                  >
                    {course.level || "Beginner"}
                  </Badge>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {course.free_url && (
                    <a href={course.free_url} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl">
                        <Gift className="w-4 h-4 mr-2" />
                        Free Access
                      </Button>
                    </a>
                  )}
                  {course.paid_url && (
                    <a
                      href={course.paid_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={course.free_url ? "" : "flex-1"}
                    >
                      <Button
                        variant={course.free_url ? "outline" : "default"}
                        className={`${course.free_url ? "border-purple-500/50 bg-transparent text-purple-200 hover:bg-purple-500/20" : "w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white"} rounded-xl`}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        {course.free_url ? "Paid" : "Access Course"}
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 bg-purple-800/50 rounded-full flex items-center justify-center">
              <BookOpen className="w-10 h-10 text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No courses found</h3>
            <p className="text-purple-300">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  )
}
