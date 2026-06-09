"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "How do I access my digital products after purchase?",
    answer:
      "After completing your purchase, you'll receive an email with access instructions. For courses and digital products, you'll get immediate access through a secure download link or login credentials to our learning platform.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, debit cards, and mobile money payments through our secure payment processor, Squadco. All transactions are encrypted and secure.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Yes, we offer a 30-day satisfaction guarantee for most digital products. If you're not satisfied, contact our support team within 30 days of purchase for a full refund. Physical products have different return policies detailed on their specific product pages.",
  },
  {
    question: "How long do I have access to the courses?",
    answer:
      "Once purchased, you have lifetime access to our courses, including all future updates to the course content. You can learn at your own pace without worrying about time limits.",
  },
  {
    question: "Do you ship physical products internationally?",
    answer:
      "Yes, we ship our physical products worldwide. Shipping costs and delivery times vary by location. You can see the shipping details during checkout before completing your purchase.",
  },
  {
    question: "Can I get personalized support if I have questions?",
    answer:
      "All our products come with support. For courses, you can ask questions in the course discussion area. For other products, you can reach our support team via email, and we typically respond within 24-48 hours.",
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="bg-slate-50 py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Find answers to common questions about our products and services.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-4"
            >
              <button
                onClick={() => toggleFaq(index)}
                className={`flex w-full items-center justify-between rounded-lg p-5 text-left font-medium transition-all duration-200 ${
                  openIndex === index ? "bg-purple-600 text-white" : "bg-white text-slate-900 hover:bg-slate-100"
                }`}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-b-lg bg-white p-5 text-slate-700 shadow-sm"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
