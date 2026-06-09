"use client"

import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Code, Users, Lightbulb, Globe, Clock, LayoutGrid, ArrowRight } from "lucide-react"
// import { projectCategories } from "@/components/data/projects-data"
import { projectCategories } from "@/data/projects-data"

export default function ProjectCategories() {
  const router = useRouter()

  // Function to get the appropriate icon component
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Code":
        return <Code className="h-6 w-6 text-primary-600" />
      case "Users":
        return <Users className="h-6 w-6 text-primary-600" />
      case "Lightbulb":
        return <Lightbulb className="h-6 w-6 text-primary-600" />
      case "Globe":
        return <Globe className="h-6 w-6 text-primary-600" />
      case "Clock":
        return <Clock className="h-6 w-6 text-primary-600" />
      case "LayoutGrid":
      default:
        return <LayoutGrid className="h-6 w-6 text-primary-600" />
    }
  }

  // Handle category click
  const handleCategoryClick = (categoryId: string) => {
    if (categoryId === "all") {
      router.push("/projects#project-grid")
    } else if (categoryId === "upcoming") {
      router.push("/projects?status=Upcoming#project-grid")
    } else {
      router.push(`/projects?type=${categoryId}#project-grid`)
    }
  }

  return (
    <section className="bg-white py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-playfair text-3xl font-bold text-slate-900 md:text-4xl">Browse by Category</h2>
          <p className="mt-4 text-lg text-slate-600">
            Explore projects across different categories, from technical implementations to leadership initiatives.
          </p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </div>

        {/* Categories Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md"
              onClick={() => handleCategoryClick(category.id)}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 transition-colors group-hover:bg-primary-100">
                {getIconComponent(category.icon)}
              </div>
              <h3 className="mb-2 font-playfair text-xl font-bold text-slate-900 group-hover:text-primary-700">
                {category.name}
              </h3>
              <p className="mb-4 text-slate-600">{category.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">{category.count} Projects</span>
                <span className="flex items-center text-sm font-medium text-primary-700 transition-all group-hover:translate-x-1">
                  Browse Category
                  <ArrowRight className="ml-1 h-4 w-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* NDA Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 mx-auto max-w-2xl text-center"
        >
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm text-slate-600">
              <span className="font-medium text-slate-900">Portfolio Note:</span> The project counts shown above reflect only the{" "}
              <span className="font-medium text-primary-700">disclosable portion</span> of my work. Many additional projects are protected by{" "}
              <span className="font-medium text-primary-700">NDA agreements</span> and cannot be publicly showcased.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
