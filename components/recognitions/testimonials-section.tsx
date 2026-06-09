"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { Quote } from "lucide-react"

// Testimonials data
const testimonials = [
  {
    id: "testimonial-1",
    quote:
      "Owoh Rejoice's technical expertise and leadership skills are truly exceptional. Her ability to bridge the gap between complex technology and practical business solutions has been invaluable to our organization.",
    author: "Sarah Johnson",
    title: "CTO, Global Tech Solutions",
    image: "/placeholder.svg?height=200&width=200&query=professional woman headshot",
  },
  {
    id: "testimonial-2",
    quote:
      "Working with Rejoice on our digital transformation initiative was a game-changer. Her strategic vision and technical knowledge helped us navigate complex challenges and achieve results beyond our expectations.",
    author: "Michael Chen",
    title: "Director of Innovation, Future Forward",
    image: "/placeholder.svg?height=200&width=200&query=professional man headshot",
  },
  {
    id: "testimonial-3",
    quote:
      "Rejoice's presentation at our conference was the highlight of the event. Her insights on technology trends and practical approach to implementation resonated deeply with our audience of industry leaders.",
    author: "Dr. Amina Patel",
    title: "Chair, International Tech Forum",
    image: "/placeholder.svg?height=200&width=200&query=professional woman headshot indian",
  },
  {
    id: "testimonial-4",
    quote:
      "As a mentor, Rejoice has been instrumental in helping me navigate my career in technology. Her guidance combines technical wisdom with genuine empathy, making her an exceptional leader and role model.",
    author: "David Okafor",
    title: "Software Engineer & Mentee",
    image: "/placeholder.svg?height=200&width=200&query=young professional man headshot african",
  },
]

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800/90" />

        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-1/4 -left-20 h-[400px] w-[400px] rounded-full bg-primary-800/20 blur-[100px]"
          animate={{
            x: [0, 40, 0],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-1/4 -right-20 h-[400px] w-[400px] rounded-full bg-secondary-700/20 blur-[100px]"
          animate={{
            x: [0, -40, 0],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <span className="relative inline-block">
              <span className="relative z-10">Testimonials</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-500/30"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">What colleagues and partners have to say</p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800 p-6 shadow-lg"
            >
              <div className="absolute -right-2 -top-2 text-secondary-500 opacity-20">
                <Quote className="h-20 w-20" />
              </div>

              <blockquote className="relative z-10 mb-6 text-lg text-slate-300">&quote;{testimonial.quote}&quote;</blockquote>

              <div className="flex items-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-medium text-white">{testimonial.author}</div>
                  <div className="text-sm text-slate-400">{testimonial.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
