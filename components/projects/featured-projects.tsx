/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"
// Dynamic data passed in from server (preferred). Fallback removed static import.
interface ProjectItem {
  id: string
  slug?: string
  title: string
  description: string
  image_url?: string
  image?: string
  link?: string
  category: string
  tags?: string[]
}

export default function FeaturedProjects({ items }: { items?: ProjectItem[] }) {
  const router = useRouter()
  const [projects, setProjects] = useState<ProjectItem[]>(items || [])

  useEffect(() => {
    if (!items || items.length === 0) {
      // Client-side fallback fetch (optional). Keeps SSR main path primary.
      ;(async () => {
        try {
          const res = await fetch("/api/projects?limit=6")
          const json = await res.json()
          const mapped = (json.data || []).map((p: any) => ({
            id: p.id,
            slug: p.slug,
            title: p.title,
            description: p.description,
            image_url: p.image_url,
            category: p.category,
            link: p.link || (p.slug ? `/projects/${p.slug}` : undefined),
            tags: p.tags || [],
          }))
          setProjects(mapped)
        } catch (e) {
          console.error("Failed to load featured projects", e)
        }
      })()
    }
  }, [items])

  const featuredProjects = projects.map(p => ({
    ...p,
    image_url: p.image_url || p.image || "/placeholder.svg",
    tags: p.tags || [],
  }))

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/10 to-slate-950" />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-primary-700/20 to-transparent" />
        <div className="absolute left-0 bottom-1/4 h-px w-full bg-gradient-to-r from-transparent via-secondary-700/20 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Badge className="mb-4 bg-secondary-700/80 px-4 py-1 text-sm text-white backdrop-blur-sm">
            Highlighted Work
          </Badge>
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl">Featured Projects</h2>
          <p className="mt-4 text-lg text-slate-300">
            Explore some of my most impactful and innovative projects across different domains.
          </p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </div>

        {/* Featured Projects */}
        <div className="grid gap-8 md:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-secondary-500/50 hover:shadow-lg hover:shadow-secondary-500/10"
            >
              <Link href={project.link || `/projects/${project.slug || project.id}` || "#"} className="block">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image_url || project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={500}
                    height={300}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge
                      variant="outline"
                      className="border-white/20 bg-slate-900/80 text-xs text-secondary-400 backdrop-blur-sm"
                    >
                      {project.category}
                    </Badge>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="mb-2 text-xl font-bold text-white group-hover:text-secondary-400">{project.title}</h3>
                  <p className="mb-4 text-sm text-slate-400">{project.description.substring(0, 120)}...</p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {(project.tags || []).slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-slate-800 text-secondary-400">
                          {tag}
                        </Badge>
                      ))}
                      {project.tags && project.tags.length > 2 && (
                        <Badge variant="secondary" className="bg-slate-800 text-secondary-400">
                          +{project.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                    <span className="flex items-center text-sm font-medium text-secondary-400 transition-all group-hover:translate-x-1">
                      View Project
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button
            onClick={() => router.push("/projects#project-grid")}
            variant="outline"
            className="border-white/10 bg-white/5 text-white hover:bg-white/10"
          >
            View All Projects
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
