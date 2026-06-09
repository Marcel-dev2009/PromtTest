"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import ReactMarkdown from "react-markdown"
import { ArrowLeft, ExternalLink, Github, Calendar, Clock, Users, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
// import type { Project } from "@/components/data/projects-data"
import type { Project } from "@/data/projects-data"
import remarkBreaks from "remark-breaks"

interface ProjectDetailProps {
  project: Project
  relatedProjects: Project[]
}

export default function ProjectDetail({ project, relatedProjects }: ProjectDetailProps) {
  const [activeImage, setActiveImage] = useState(project.image)

  return (
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Back button */}
      <div className="mb-8">
        <Button variant="ghost" asChild className="group flex items-center gap-2 text-slate-300 hover:text-white">
          <Link href="/projects">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Projects</span>
          </Link>
        </Button>
      </div>

      <div className="grid gap-12 lg:grid-cols-3">
        {/* Project content */}
        <div className="lg:col-span-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="mb-6 text-4xl font-bold text-white">{project.title}</h1>

            {/* Main image */}
            <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
              <Image
                src={activeImage || "/placeholder.svg"}
                alt={project.title}
                width={1200}
                height={675}
                className="h-auto w-full object-cover"
              />
            </div>

            {/* Image gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="mb-8 flex gap-4 overflow-x-auto pb-2">
                <button
                  onClick={() => setActiveImage(project.image)}
                  className={`flex-shrink-0 overflow-hidden rounded-lg border-2 ${
                    activeImage === project.image ? "border-secondary-500" : "border-white/10"
                  }`}
                >
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={150}
                    height={100}
                    className="h-20 w-32 object-cover"
                  />
                </button>
                {project.gallery.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(img)}
                    className={`flex-shrink-0 overflow-hidden rounded-lg border-2 ${
                      activeImage === img ? "border-secondary-500" : "border-white/10"
                    }`}
                  >
                    <Image
                      src={img || "/placeholder.svg"}
                      alt={`${project.title} gallery image ${index + 1}`}
                      width={150}
                      height={100}
                      className="h-20 w-32 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Project description */}
            <div className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-slate-300 prose-ul:text-slate-300 prose-li:text-slate-300">
              <ReactMarkdown remarkPlugins={[remarkBreaks]}>
                {project.fullDescription || project.description}
              </ReactMarkdown>
            </div>

            {/* Tags */}
            <div className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-slate-800 text-secondary-400">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* External links */}
            <div className="mt-8 flex flex-wrap gap-4">
              {project.externalLink && (
                <Button asChild className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white">
                  <a
                    href={project.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <span>View Live Project</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {project.githubLink && (
                <Button asChild variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Source Code</span>
                  </a>
                </Button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Project details sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-8"
        >
          {/* Project info card */}
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-sm">
            <h2 className="mb-4 text-xl font-bold text-white">Project Details</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-secondary-400">
                  <Tag className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Category</p>
                  <p className="font-medium text-white">{project.category}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-secondary-400">
                  <Calendar className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Status</p>
                  <p className="font-medium text-white">{project.status}</p>
                </div>
              </div>

              {project.year && (
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-secondary-400">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Year</p>
                    <p className="font-medium text-white">{project.year}</p>
                  </div>
                </div>
              )}

              {project.duration && (
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-secondary-400">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Duration</p>
                    <p className="font-medium text-white">{project.duration}</p>
                  </div>
                </div>
              )}

              {project.client && (
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-secondary-400">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Client</p>
                    <p className="font-medium text-white">{project.client}</p>
                  </div>
                </div>
              )}

              {project.team && project.team.length > 0 && (
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-secondary-400">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Team</p>
                    <ul className="mt-1 list-inside list-disc space-y-1 text-sm text-white">
                      {project.team.map((member, index) => (
                        <li key={index}>{member}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Related projects */}
          {relatedProjects.length > 0 && (
            <div className="rounded-xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-sm">
              <h2 className="mb-4 text-xl font-bold text-white">Related Projects</h2>
              <div className="space-y-4">
                {relatedProjects.map((relatedProject) => (
                  <Link
                    key={relatedProject.id}
                    href={relatedProject.link || `/projects/${relatedProject.id}`}
                    className="group flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-white/5"
                  >
                    <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={relatedProject.image || "/placeholder.svg"}
                        alt={relatedProject.title}
                        width={64}
                        height={64}
                        className="h-full w-full object-cover transition-transform group-hover:scale-110"
                      />
                    </div>
                    <div>
                      <h3 className="font-medium text-white group-hover:text-secondary-400">{relatedProject.title}</h3>
                      <p className="text-xs text-slate-400">{relatedProject.category}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
