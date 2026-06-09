"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { speakingEngagements } from "@/components/data/speaking-engagements"
import SpeakingCard from "@/components/speaking/speaking-card"

// Define categories based on event types
const categories = [
  { id: "all", label: "All Types" },
  { id: "keynote", label: "Keynotes" },
  { id: "panel", label: "Panels" },
  { id: "workshop", label: "Workshops" },
  { id: "webinar", label: "Webinars" },
]

export default function SpeakingCategories() {
  const [activeCategory, setActiveCategory] = useState("all")
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  // Filter past engagements by category
  const filteredEngagements = speakingEngagements
    .filter((engagement) => engagement.status === "past")
    .filter((engagement) => activeCategory === "all" || engagement.eventType === activeCategory)
    .slice(0, 6) // Limit to 6 items

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-16 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-playfair text-3xl font-bold text-slate-900 md:text-4xl lg:text-5xl">
            Browse by Category
          </h2>
          <p className="mt-6 text-lg text-slate-600">Explore my speaking engagements by type</p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-500 to-primary-500 mx-auto rounded-full" />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <Tabs defaultValue="all" onValueChange={setActiveCategory} className="w-full">
            <div className="flex justify-center">
              <TabsList className="bg-slate-100">
                {categories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="data-[state=active]:bg-white data-[state=active]:text-primary-600"
                  >
                    {category.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <TabsContent value={activeCategory} className="mt-8">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {filteredEngagements.map((engagement, index) => (
                  <motion.div
                    key={engagement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <SpeakingCard engagement={engagement} />
                  </motion.div>
                ))}
              </div>

              {filteredEngagements.length === 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-md">
                  <h3 className="text-xl font-bold text-slate-900">No engagements found</h3>
                  <p className="mt-2 text-slate-600">Try selecting a different category.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  )
}
