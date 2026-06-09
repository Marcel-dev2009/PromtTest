"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ChevronDown, ChevronUp, ExternalLink, Newspaper, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

// Press coverage data
const pressItems = [
  {
    id: "tech-innovator-feature",
    title: "Tech Innovator Changing the Digital Landscape",
    publication: "Tech Today Magazine",
    category: "Feature Article",
    date: "2023-05-15",
    image: "/tech-magazine-cover.png",
    description:
      "An in-depth feature on Owoh Rejoice's contributions to digital transformation and technology innovation.",
    link: "https://example.com/tech-today/tech-innovator",
    excerpt: [
      '"Owoh Rejoice represents a new generation of technology leaders who understand that innovation must serve a greater purpose," writes Tech Today\'s editor-in-chief. "Her approach combines technical excellence with a deep commitment to solving real-world problems."',
    ],
  },
  {
    id: "women-in-tech-interview",
    title: "Breaking Barriers: Women Leading in Technology",
    publication: "Global Tech Review",
    category: "Interview",
    date: "2022-11-08",
    image: "/women-in-tech-magazine.png",
    description: "An exclusive interview discussing challenges and opportunities for women in the technology sector.",
    link: "https://example.com/global-tech/women-in-tech",
    excerpt: [
      "When asked about the biggest challenges facing women in tech, Rejoice emphasized the importance of representation: \"You can't be what you can't see. That's why I'm passionate about visibility and mentorship. We need to show young women that there's a place for them in this industry.\"",
    ],
  },
  {
    id: "digital-transformation-case-study",
    title: "Case Study: Digital Transformation in Emerging Markets",
    publication: "Business Innovation Journal",
    category: "Case Study",
    date: "2022-07-22",
    image: "/business-journal-cover.png",
    description: "A detailed case study examining successful digital transformation projects led by Owoh Rejoice.",
    link: "https://example.com/business-innovation/case-study",
    excerpt: [
      '"The key to successful digital transformation isn\'t just about implementing new technologies," Rejoice explains in the case study. "It\'s about understanding the unique cultural, economic, and infrastructural contexts of each market, then designing solutions that address specific needs while building local capacity."',
    ],
  },
  {
    id: "future-of-tech-panel",
    title: "Experts Weigh In: The Future of Technology in Africa",
    publication: "African Tech Digest",
    category: "Panel Discussion",
    date: "2022-03-14",
    image: "/placeholder.svg?height=600&width=800&query=african tech magazine",
    description: "A roundtable discussion featuring insights on technology trends and opportunities in Africa.",
    link: "https://example.com/african-tech/future-panel",
    excerpt: [
      'During the panel, Rejoice highlighted the importance of homegrown solutions: "Africa doesn\'t need to follow the same technological evolution as the West. We have the opportunity to leapfrog certain stages and develop solutions that are specifically designed for our unique challenges and opportunities."',
    ],
  },
  {
    id: "youth-leadership-profile",
    title: "30 Under 30: Youth Leaders Shaping Tomorrow",
    publication: "Global Impact",
    category: "Profile",
    date: "2021-12-01",
    image: "/placeholder.svg?height=600&width=800&query=youth leadership magazine",
    description: "A profile featuring Owoh Rejoice among 30 young leaders making significant global impact.",
    link: "https://example.com/global-impact/30-under-30",
    excerpt: [
      '"What sets Rejoice apart is her ability to bridge technical expertise with humanitarian vision," notes the profile. "Her projects don\'t just solve technical problems—they address fundamental human needs and create opportunities for communities that have been historically underserved by technology."',
    ],
  },
]

// Categories for filtering
const categories = [...new Set(pressItems.map((item) => item.category))]

export default function PressSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [expandedItem, setExpandedItem] = useState<string | null>(null)

  // Filter press items based on search term and category
  const filteredPressItems = pressItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.publication.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory ? item.category === selectedCategory : true

    return matchesSearch && matchesCategory
  })

  // Determine which press items to display based on showAll state
  const displayedPressItems = showAll ? filteredPressItems : filteredPressItems.slice(0, 3)

  // Toggle expanded press item
  const toggleExpandItem = (id: string) => {
    if (expandedItem === id) {
      setExpandedItem(null)
    } else {
      setExpandedItem(id)
    }
  }

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-white to-slate-100" />
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Decorative elements */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary-100 blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary-100 blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            <span className="relative inline-block">
              <span className="relative z-10">Press & Media Coverage</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-secondary-200"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-600">Featured articles, interviews, and media mentions</p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              type="text"
              placeholder="Search press coverage..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedCategory === null ? "default" : "outline"}
              className={`cursor-pointer text-primary-500 ${selectedCategory === null ? "bg-primary-500 text-white hover:bg-primary-600" : "hover:bg-slate-100"
                }`}
              onClick={() => setSelectedCategory(null)}
            >
              All
            </Badge>
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`cursor-pointer text-primary-500 ${selectedCategory === category ? "bg-primary-500 hover:bg-primary-600 text-white" : "hover:bg-slate-100"
                  }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Press Items */}
        <div className="mt-12 space-y-8">
          {displayedPressItems.length > 0 ? (
            displayedPressItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Press Image */}
                  <div className="relative aspect-video w-full md:w-1/3">
                    <Image src={item.image || "/placeholder.svg"} alt={item.title} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="rounded-full bg-white/90 px-2 py-1 text-xs font-bold text-slate-900 backdrop-blur-sm">
                        {new Date(item.date).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                      </div>
                    </div>
                  </div>

                  {/* Press Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-2 flex items-center gap-2">
                      <Newspaper className="h-5 w-5 text-secondary-500" />
                      <span className="text-sm font-medium text-secondary-600">{item.publication}</span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-slate-900">{item.title}</h3>

                    <p className="mb-4 text-slate-600">{item.description}</p>

                    {expandedItem === item.id && item.excerpt && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mb-4 overflow-hidden rounded-lg bg-slate-50 p-4"
                      >
                        <blockquote className="border-l-4 border-secondary-200 pl-4 italic text-slate-700">
                          {item.excerpt.map((paragraph, idx) => (
                            <p key={idx}>{paragraph.trim()}</p>
                          ))}
                        </blockquote>
                      </motion.div>
                    )}

                    <div className="mt-auto flex flex-wrap items-center gap-3">
                      {item.excerpt && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleExpandItem(item.id)}
                          className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none"
                        >
                          {expandedItem === item.id ? (
                            <>
                              Hide Excerpt <ChevronUp className="ml-1 h-4 w-4" />
                            </>
                          ) : (
                            <>
                              Show Excerpt <ChevronDown className="ml-1 h-4 w-4" />
                            </>
                          )}
                        </Button>
                      )}

                      {item.link && (
                        <Button
                          asChild
                          variant="ghost"
                          size="sm"
                          className="text-primary-600 hover:bg-primary-50 hover:text-primary-700"
                        >
                          <Link href={item.link}>
                            Read Full Article <ExternalLink className="ml-1 h-3 w-3" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="py-12 text-center">
              <Newspaper className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="mt-4 text-lg font-medium text-slate-900">No press coverage found</h3>
              <p className="mt-2 text-slate-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>

        {/* Show More/Less Button */}
        {filteredPressItems.length > 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 text-center"
          >
            <Button
              variant="outline"
              onClick={() => setShowAll(!showAll)}
              className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600"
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
