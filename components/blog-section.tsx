"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, BookOpen, Calendar, Clock, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Sample blog posts (these would ideally be fetched from Medium API)
const blogPosts = [
  {
    id: "africa-the-world-is-moving",
    title: "𝗔𝗳𝗿𝗶𝗰𝗮, 𝗧𝗵𝗲 𝗪𝗼𝗿𝗹𝗱 𝗜𝘀 𝗠𝗼𝘃𝗶𝗻𝗴—𝗔𝗿𝗲 𝗪𝗲?",
    excerpt:
      "They didn’t ask, How do we make electric cars better? They asked, How do we remove the need for charging altogether?",
    coverImage: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*nvvdmPRV2IVu_teVMUY5xA.jpeg",
    publishedAt: "April 2, 2025",
    readTime: "3 min read",
    categories: ["Technology", "Africa", "Digital Transformation"],
    url: "https://medium.com/@owohrejoice/-07a72ecdd85b",
  },
  {
    id: "founder-taste-loss",
    title: "When the Founder Loses the Taste of Food",
    excerpt:
      "You have a lot on your plate—literally and figuratively—but food just feels like fuel. It doesn’t matter if it’s hot or cold, from a five-star restaurant ...",
    coverImage: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*rRwChrs3hNMJMoDbrhlezw.jpeg",
    publishedAt: "March 4, 2025",
    readTime: "3 min read",
    categories: ["Leadership", "Youth Empowerment", "Technology"],
    url: "https://medium.com/@owohrejoice/when-the-founder-loses-the-taste-of-food-677b620eda7a",
  },
  {
    id: "future-wife",
    title: "Dear Future Wife 🥰",
    excerpt:
      "If this was a video, you would have seen my excitement speaking to the most special woman in the universe.",
    coverImage: "https://miro.medium.com/v2/resize:fit:720/format:webp/1*D4CeCAKduFQYTIQyNwlo5Q.jpeg",
    publishedAt: "April 8, 2024",
    readTime: "3 min read",
    categories: ["Personal", "Relationships", "Thoughts"],
    url: "https://medium.com/@owohrejoice/dear-future-wife-4d7b571d9a10",
  },
]

export default function BlogSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-slate-950 py-24 md:py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />

        {/* Animated shapes */}
        <motion.div
          style={{ y, opacity }}
          className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-primary-800/10 blur-[100px]"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]), opacity }}
          className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-secondary-700/10 blur-[100px]"
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-primary-700/20 to-transparent" />
        <div className="absolute left-0 bottom-1/4 h-px w-full bg-gradient-to-r from-transparent via-secondary-700/20 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="mx-auto mb-20 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">Insights & Thoughts</h2>
          <p className="mt-6 text-lg text-slate-300">
            Exploring ideas at the intersection of technology, leadership, and global impact.
          </p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </motion.div>

        {/* Medium Blog Preview */}
        <div className="relative mx-auto mb-16 max-w-6xl">
          <div className="grid gap-8 md:grid-cols-3">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
              >
                {/* Blog Post Image */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={post.coverImage || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />

                  {/* Post metadata overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-white">
                      <Calendar className="h-3 w-3 text-secondary-400" />
                      <span>{post.publishedAt}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white">
                      <Clock className="h-3 w-3 text-secondary-400" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>

                {/* Blog Post Content */}
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-bold text-white line-clamp-2">{post.title}</h3>
                  <p className="mt-3 text-sm text-slate-300 line-clamp-3">{post.excerpt}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.categories.map((category) => (
                      <Badge
                        key={category}
                        variant="outline"
                        className="border-primary-800/30 bg-slate-900/30 text-white text-xs backdrop-blur-sm"
                      >
                        {category}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Link
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-sm font-medium text-secondary-400 transition-colors hover:text-white"
                    >
                      Read on Medium
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                {/* Hover effect */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-secondary-700 to-primary-700 transition-all duration-300 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Medium Profile CTA */}
        <motion.div
          className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm md:p-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="mb-6 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-secondary-700 to-primary-700 text-white">
              <BookOpen className="h-8 w-8" />
            </div>
          </div>
          <h3 className="font-playfair text-2xl font-bold text-white md:text-3xl">Discover More on Medium</h3>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            Explore my complete collection of articles, stories, and insights on technology, leadership, innovation, and
            global impact.
          </p>
          <div className="mt-8">
            <Button
              asChild
              className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white hover:shadow-lg hover:shadow-primary-900/20"
            >
              <Link
                href="https://medium.com/@owohrejoice"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <span>Visit My Medium Profile</span>
                <ExternalLink className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
