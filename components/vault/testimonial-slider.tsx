"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Marketing Director",
    image: "/professional-woman-portrait.png",
    content:
      "The digital transformation guide completely changed how I approach marketing strategy. The insights are practical and immediately applicable. Worth every penny!",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Tech Entrepreneur",
    image: "/professional-asian-man-portrait.png",
    content:
      "Rejoice's web development course is exceptional. The content is comprehensive yet easy to follow. I've built three projects already using what I learned!",
    rating: 5,
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Project Manager",
    image: "/professional-latina-woman-portrait.png",
    content:
      "The leadership journal has become an essential part of my daily routine. The prompts are thought-provoking and have genuinely improved my leadership approach.",
    rating: 4,
  },
]

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0)

  // Auto-advance the slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const next = () => setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  const prev = () => setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))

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
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">What Our Customers Say</h2>
          <div className="mx-auto mb-6 h-1 w-20 rounded bg-primary-500/30"></div>
          <p className="mx-auto max-w-2xl text-lg text-slate-300">
            Hear from people who have experienced the value of our products.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 shadow-md"
            >
              <div className="flex flex-col items-center md:flex-row">
                <div className="mb-6 flex-shrink-0 md:mb-0 md:mr-8">
                  <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-slate-700 shadow-md">
                    <Image
                      src={testimonials[current].image || "/placeholder.svg"}
                      alt={testimonials[current].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-4 flex">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                    {[...Array(5 - testimonials[current].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-slate-600" />
                    ))}
                  </div>
                  <blockquote className="mb-4 text-lg italic text-slate-300">
                    &quote;{testimonials[current].content}&quote;
                  </blockquote>
                  <div>
                    <p className="font-bold text-white">{testimonials[current].name}</p>
                    <p className="text-sm text-slate-400">{testimonials[current].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute -left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-700 shadow-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-slate-900 md:-left-5"
          >
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>
          <button
            onClick={next}
            className="absolute -right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-700 shadow-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-slate-900 md:-right-5"
          >
            <ChevronRight className="h-6 w-6 text-white" />
          </button>

          <div className="mt-6 flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 w-2 rounded-full ${
                  current === index ? "bg-primary-400" : "bg-slate-600"
                } transition-colors duration-300`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
