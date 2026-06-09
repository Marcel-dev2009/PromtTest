"use client"

import { motion } from "framer-motion"
import { HelpCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

// FAQ data
const faqs = [
  {
    question: "What is your typical response time?",
    answer:
      "I aim to respond to all inquiries within 24-48 hours during business days. For urgent matters, please indicate this in your subject line, and I'll prioritize accordingly.",
  },
  {
    question: "How can I book you for a speaking engagement?",
    answer:
      "You can use the Speaking tab in the contact form to submit all the necessary details about your event. Please include the date, venue, audience size, and topic you'd like me to address. I recommend reaching out at least 2-3 months in advance for proper planning.",
  },
  {
    question: "Do you offer virtual consultations?",
    answer:
      "Yes, I offer virtual consultations via Zoom, Microsoft Teams, or Google Meet. These can be scheduled through the contact form, and I'll follow up with available time slots based on your time zone.",
  },
  {
    question: "What information should I include in my collaboration proposal?",
    answer:
      "For collaboration proposals, please include your project's objectives, timeline, budget range, expected deliverables, and how you envision my role. The more specific you can be, the better I can assess if it's a good fit for both of us.",
  },
  {
    question: "How do I request mentorship?",
    answer:
      "Use the Mentorship tab in the contact form to share your background, goals, and areas where you'd like guidance. I offer both one-time consultations and ongoing mentorship relationships, depending on mutual availability and alignment.",
  },
  {
    question: "What are your speaking fees?",
    answer:
      "Speaking fees vary based on the event type, duration, preparation required, and whether it's in-person or virtual. Please provide details about your event in your inquiry, and I'll share my fee structure accordingly.",
  },
  {
    question: "Can I send you a private or confidential message?",
    answer:
      "Yes, all communications through this contact form are treated as confidential. If your message contains sensitive information, please indicate this, and I'll ensure appropriate handling.",
  },
  {
    question: "How can I follow up if I don't hear back?",
    answer:
      "If you haven't received a response within 3 business days, please feel free to send a follow-up email to contact@owohrejoice.com with 'Follow-up:' in the subject line, referencing your original inquiry date.",
  },
]

export default function ContactFAQ() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/15 to-slate-950" />
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute left-0 top-16 h-px w-full bg-gradient-to-r from-transparent via-primary-700/25 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <Badge className="mb-4 inline-flex items-center gap-1 rounded-full border-0 bg-gradient-to-r from-secondary-700/20 to-primary-700/20 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            <HelpCircle className="h-3.5 w-3.5 text-secondary-400" />
            <span>FAQ</span>
          </Badge>

          <h2 className="text-3xl font-bold text-white md:text-4xl font-playfair">Frequently Asked Questions</h2>

          <p className="mt-4 text-lg text-slate-300">
            Find answers to common questions about contacting me and what to expect.
          </p>

          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-secondary-500 to-primary-500 mx-auto rounded-full" />
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <AccordionItem value={`item-${index}`} className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] backdrop-blur-sm">
                  <AccordionTrigger className="px-6 py-4 text-left font-medium text-white hover:bg-white/[0.05]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4 pt-2 text-slate-300">{faq.answer}</AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>

          <div className="mt-10 text-center">
            <p className="mb-4 text-slate-300">Still have questions? Feel free to reach out directly.</p>
            <a
              href="#contact-form"
              className="inline-flex items-center font-medium text-primary-300 hover:text-primary-200"
            >
              Contact me
              <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
