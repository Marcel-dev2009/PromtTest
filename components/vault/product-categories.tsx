"use client"

import { motion } from "framer-motion"
import { GraduationCapIcon as Graduation, BookOpen, FileText, Package, Video, Users } from "lucide-react"
import Link from "next/link"
// import { categories } from "@/components/data/vault-data"
import { categories } from "@/data/vault-data"

// Map category icons to Lucide components
const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case "Graduation":
      return <Graduation className="h-6 w-6" />
    case "BookOpen":
      return <BookOpen className="h-6 w-6" />
    case "FileTemplate":
      return <FileText className="h-6 w-6" />
    case "Package":
      return <Package className="h-6 w-6" />
    case "Video":
      return <Video className="h-6 w-6" />
    case "Users":
      return <Users className="h-6 w-6" />
    default:
      return <FileText className="h-6 w-6" />
  }
}

export default function ProductCategories() {
  return (
    <section className="relative bg-slate-900 py-20">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" aria-hidden="true" />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-800/90"
        aria-hidden="true"
      />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">Product Categories</h2>
          <div className="mx-auto mb-6 h-1 w-20 rounded bg-primary-500/30"></div>
          <p className="mx-auto max-w-2xl text-lg text-slate-300">
            Explore our diverse range of products designed to meet your professional needs.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col items-center rounded-xl border border-slate-700 bg-slate-800/50 p-6 text-center shadow-sm transition-all duration-300 hover:border-slate-600 hover:bg-slate-800 hover:shadow-lg hover:shadow-primary-900/10"
            >
              <Link href="/my-vault/store" className="flex flex-col items-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-900/30 text-primary-400 transition-colors duration-300 group-hover:bg-primary-900/50 group-hover:text-primary-300">
                  {getCategoryIcon(category.icon)}
                </div>
                <h3 className="mb-2 text-xl font-bold text-white transition-colors group-hover:text-primary-400">
                  {category.name}
                </h3>
                <p className="text-sm text-slate-400">Explore our {category.name.toLowerCase()}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
