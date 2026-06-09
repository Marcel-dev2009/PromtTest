"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { ChevronDown, ArrowRight, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

// FAQ data
const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "I offer a range of services including digital transformation consulting, technology leadership, speaking engagements, youth empowerment programs, and renewable energy solutions. Each service is tailored to meet the specific needs of organizations and communities looking to innovate and create sustainable impact.",
  },
  {
    question: "How can I book you for a speaking engagement?",
    answer:
      "You can book me for speaking engagements by visiting the Speaking page on this website and filling out the booking form. I speak on topics related to technology, leadership, innovation, youth empowerment, and global impact. Please provide details about your event, date, location, and topic of interest.",
  },
  {
    question: "Do you offer mentorship programs?",
    answer:
      "Yes, I offer mentorship programs for young leaders and aspiring tech professionals. These programs are designed to provide guidance, resources, and opportunities for growth. Mentorship can be one-on-one or in group settings, depending on specific needs and goals.",
  },
  {
    question: "How can organizations collaborate with you?",
    answer:
      "Organizations can collaborate with me on various initiatives related to digital transformation, leadership development, renewable energy, and global impact. Please reach out through the contact form with details about your organization and proposed collaboration, and I'll get back to you to discuss potential partnerships.",
  },
  {
    question: "What areas of technology do you specialize in?",
    answer:
      "I specialize in web and mobile application development, digital transformation strategies, IoT solutions, renewable energy technology, and educational technology. My approach integrates cutting-edge technology with human-centered design to create solutions that address real-world challenges.",
  },
  {
    question: "Do you work internationally?",
    answer:
      "Yes, I work with clients and organizations globally. My experience spans across continents, and I'm passionate about creating solutions that have global impact while respecting local contexts and needs.",
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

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
          className="mx-auto mb-16 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-secondary-700/20 to-primary-700/20">
            <HelpCircle className="h-8 w-8 text-secondary-400" />
          </div>
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-6 text-lg text-slate-300">
            Find answers to common questions about my services, collaborations, and expertise.
          </p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </motion.div>

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-3xl">
          <div className="space-y-4">
            {faqs.slice(0, 3).map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <h3 className="text-lg font-medium text-white">{faq.question}</h3>
                  <ChevronDown
                    className={`h-5 w-5 text-secondary-400 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="border-t border-white/10 px-6 pb-6 pt-4">
                        <p className="text-slate-300">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* View All FAQs Button */}
          <div className="mt-10 text-center">
            <Button
              asChild
              variant="outline"
              className="group border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/faq" className="flex items-center gap-2">
                <span>View All FAQs</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
