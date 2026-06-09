"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"

// Testimonial data
const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Marketing Director, TechGlobal",
    image: "/professional-woman-portrait.png",
    content:
      "Owoh's response time is incredible. I reached out about a potential speaking engagement, and she got back to me within hours with thoughtful questions and suggestions. Her professionalism and attention to detail made the entire process seamless.",
    rating: 5,
    responseTime: "Within 2 hours",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CEO, InnovateX",
    image: "/professional-asian-man-portrait.png",
    content:
      "I was impressed by how Owoh took the time to understand our needs before our first meeting. Her pre-call questionnaire helped us make the most of our time together, and her follow-up was prompt and thorough. A true professional in every sense.",
    rating: 5,
    responseTime: "Same day",
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Program Director, Future Leaders Initiative",
    image: "/professional-latina-woman-portrait.png",
    content:
      "Communication with Owoh has always been clear, prompt, and productive. Even with her busy schedule, she makes you feel like your project is a priority. Her ability to respond thoughtfully while managing multiple commitments is remarkable.",
    rating: 5,
    responseTime: "Within 24 hours",
  },
]

export default function ContactTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  // Handle next testimonial
  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  // Handle previous testimonial
  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  // Autoplay functionality
  useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(() => {
      nextTestimonial()
    }, 5000)

    return () => clearInterval(interval)
  }, [autoplay, currentIndex])

  // Pause autoplay on hover
  const handleMouseEnter = () => setAutoplay(false)
  const handleMouseLeave = () => setAutoplay(true)

  return (
    <section className="relative overflow-hidden bg-slate-950 py-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-primary-700/20 to-transparent" />
        <div className="absolute left-0 bottom-1/4 h-px w-full bg-gradient-to-r from-transparent via-secondary-700/20 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"></div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <Badge className="mb-4 inline-flex items-center gap-1 rounded-full border-0 bg-gradient-to-r from-secondary-700/20 to-primary-700/20 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            <Quote className="h-3.5 w-3.5 text-secondary-400" />
            <span>Client Experiences</span>
          </Badge>

          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl">Responsive Communication</h2>

          <p className="mt-4 text-lg text-slate-300">
            Don&apos;t just take my word for it. Here&apos;s what others say about my communication and response time.
          </p>

          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </div>

        <div className="relative mx-auto max-w-4xl" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="relative p-8 md:p-10">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{
                    opacity: currentIndex === index ? 1 : 0,
                    x: currentIndex === index ? 0 : 100,
                    position: currentIndex === index ? "relative" : "absolute",
                    zIndex: currentIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.5 }}
                  className="w-full"
                >
                  {currentIndex === index && (
                    <div className="flex flex-col md:flex-row md:items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-white/20">
                          <Image
                            src={testimonial.image || "/placeholder.svg"}
                            alt={testimonial.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="mb-4 flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-5 w-5 ${
                                i < testimonial.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "fill-slate-600 text-slate-600"
                              }`}
                            />
                          ))}
                          <Badge className="ml-3 bg-green-900/30 text-green-400 border-green-800/50">
                            Response: {testimonial.responseTime}
                          </Badge>
                        </div>

                        <blockquote className="mb-6 text-xl italic text-white">`${testimonial.content}`</blockquote>

                        <div>
                          <p className="font-semibold text-white">{testimonial.name}</p>
                          <p className="text-sm text-slate-400">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-300">
                <span className="font-medium">{currentIndex + 1}</span> of{" "}
                <span className="font-medium">{testimonials.length}</span> testimonials
              </p>

              <div className="flex space-x-2">
                <Button
                  onClick={prevTestimonial}
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full border-white/10 bg-white/5 p-0 text-white hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  onClick={nextTestimonial}
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full border-white/10 bg-white/5 p-0 text-white hover:bg-white/10"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
