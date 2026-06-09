"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { Send, Loader2, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"

// Contact reasons with more personality
const contactReasons = [
  { id: "collaboration", label: "Let's Collaborate", description: "Partner on a project or initiative" },
  { id: "speaking", label: "Book Me to Speak", description: "Inspire your audience with my insights" },
  { id: "mentorship", label: "Seeking Mentorship", description: "Guidance for your journey" },
  { id: "other", label: "Something Else", description: "Whatever's on your mind" },
]

export default function QuickMessageForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [selectedReason, setSelectedReason] = useState("collaboration")
  const [step, setStep] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Get form data
      const formData = new FormData(e.currentTarget)
      formData.append("contact_reason", selectedReason)

      // Submit to FormSubmit API endpoint
      const response = await fetch("https://formsubmit.co/contact@owohrejoice.com", {
        method: "POST",
        body: formData,
      })

      // Check if submission was successful
      if (response.ok || response.status === 302) {
        setIsSubmitted(true)
        // Reset form
        e.currentTarget.reset()
        setStep(1)
      } else {
        setErrorMessage("Something went wrong. Please try again.")
      }
    } catch (error) {
      setErrorMessage("Failed to submit form. Please try again later.")
      console.error("Form submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextStep = () => {
    setStep(2)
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
          <Badge className="mb-4 inline-flex items-center gap-1 rounded-full border-0 bg-gradient-to-r from-secondary-700/20 to-primary-700/20 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-secondary-400" />
            <span>Let&apos;s Connect</span>
          </Badge>
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            Ready to Breathe Solutions Together?
          </h2>
          <p className="mt-6 text-lg text-slate-300">
            Whether you&apos;re looking to collaborate, innovate, or simply connect, I&apos;m here to turn ideas into impact.
          </p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </motion.div>

        <div className="mx-auto max-w-4xl">
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-sm md:p-16"
            >
              {/* Success animation */}
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-green-500/10 blur-[100px]" />
              <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-secondary-700/10 blur-[100px]" />

              <div className="relative">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
                  className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-green-500/20 to-green-400/20"
                >
                  <CheckCircle2 className="h-12 w-12 text-green-400" />
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="font-playfair text-3xl font-bold text-white"
                >
                  Message Received!
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="mx-auto mt-4 max-w-lg text-lg text-slate-300"
                >
                  Thank you for reaching out. I&apos;m excited to connect and will get back to you within 24-48 hours.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="mt-8"
                >
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              {/* Decorative elements */}
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-secondary-700/10 blur-[100px]" />
              <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-primary-700/10 blur-[100px]" />

              <div className="relative p-8 md:p-10">
                {/* Step indicator */}
                <div className="mb-8 flex justify-center">
                  <div className="flex items-center space-x-2">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${
                        step >= 1
                          ? "bg-gradient-to-r from-secondary-700 to-primary-700 text-white"
                          : "bg-white/10 text-slate-400"
                      }`}
                    >
                      1
                    </div>
                    <div
                      className={`h-1 w-10 ${
                        step >= 2 ? "bg-gradient-to-r from-secondary-700 to-primary-700" : "bg-white/10"
                      }`}
                    ></div>
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${
                        step >= 2
                          ? "bg-gradient-to-r from-secondary-700 to-primary-700 text-white"
                          : "bg-white/10 text-slate-400"
                      }`}
                    >
                      2
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* FormSubmit required hidden fields */}
                  <input type="hidden" name="_subject" value="New Message from Portfolio Website" />
                  <input type="text" name="_honey" style={{ display: "none" }} />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />

                  {/* Error message display */}
                  {errorMessage && (
                    <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-red-400" role="alert">
                      <p>{errorMessage}</p>
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    {step === 1 ? (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-8"
                      >
                        <div className="text-center">
                          <h3 className="font-playfair text-2xl font-bold text-white">What brings us together?</h3>
                          <p className="mt-2 text-slate-300">I&apos;m excited to learn how I can help you.</p>
                        </div>

                        <RadioGroup
                          value={selectedReason}
                          onValueChange={setSelectedReason}
                          className="grid gap-4 md:grid-cols-2"
                        >
                          {contactReasons.map((reason) => (
                            <Label
                              key={reason.id}
                              htmlFor={reason.id}
                              className="group cursor-pointer rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:border-white/20 hover:bg-white/10"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value={reason.id} id={reason.id} />
                                <div>
                                  <p className="font-medium text-white">{reason.label}</p>
                                  <p className="text-sm text-slate-400">{reason.description}</p>
                                </div>
                              </div>
                            </Label>
                          ))}
                        </RadioGroup>

                        <div className="flex justify-center">
                          <Button
                            type="button"
                            onClick={nextStep}
                            className="group bg-gradient-to-r from-secondary-700 to-primary-700 text-white"
                          >
                            Continue
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="text-center">
                          <h3 className="font-playfair text-2xl font-bold text-white">Let&apos;s make it happen</h3>
                          <p className="mt-2 text-slate-300">Share your details and I&apos;ll be in touch soon.</p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                          <div>
                            <Label htmlFor="name" className="text-sm font-medium text-slate-300">
                              Name <span className="text-red-400">*</span>
                            </Label>
                            <Input
                              type="text"
                              id="name"
                              name="name"
                              required
                              className="mt-1 border-white/10 bg-white/5 text-white"
                              placeholder="Your name"
                            />
                          </div>

                          <div>
                            <Label htmlFor="email" className="text-sm font-medium text-slate-300">
                              Email <span className="text-red-400">*</span>
                            </Label>
                            <Input
                              type="email"
                              id="email"
                              name="email"
                              required
                              className="mt-1 border-white/10 bg-white/5 text-white"
                              placeholder="your@email.com"
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="subject" className="text-sm font-medium text-slate-300">
                            Subject
                          </Label>
                          <Input
                            type="text"
                            id="subject"
                            name="subject"
                            className="mt-1 border-white/10 bg-white/5 text-white"
                            placeholder="What's this about?"
                          />
                        </div>

                        <div>
                          <Label htmlFor="message" className="text-sm font-medium text-slate-300">
                            Message <span className="text-red-400">*</span>
                          </Label>
                          <Textarea
                            id="message"
                            name="message"
                            required
                            rows={5}
                            className="mt-1 border-white/10 bg-white/5 text-white"
                            placeholder="I'm all ears! Share your thoughts, ideas, or questions..."
                          />
                        </div>

                        <div className="flex items-start space-x-2">
                          <Checkbox id="newsletter" name="newsletter" className="mt-1" />
                          <div>
                            <Label htmlFor="newsletter" className="text-sm text-slate-300">
                              Subscribe to newsletter
                            </Label>
                            <p className="text-xs text-slate-400">Receive updates on projects, events, and insights.</p>
                          </div>
                        </div>

                        <div className="flex flex-col space-y-4 sm:flex-row sm:justify-between sm:space-x-4 sm:space-y-0">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setStep(1)}
                            className="border-white/10 bg-white/5 text-white hover:bg-white/10"
                          >
                            Back
                          </Button>
                          <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Sending...
                              </>
                            ) : (
                              <>
                                Send Message
                                <Send className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>

              {/* Inspirational quote */}
              <div className="border-t border-white/10 bg-white/5 p-6 text-center">
                <p className="font-playfair text-lg italic text-white">
                  I don&apos;t just dream of change—I breathe solutions into existence.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
