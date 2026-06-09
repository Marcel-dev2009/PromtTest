/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Send, Loader2, Upload, X, CheckCircle2, AlertCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import LinkedInProfileBadge from "@/components/linkedin-profile-badge"

// Contact reasons with more personality
const contactReasons = [
  { id: "general", label: "General Inquiry", description: "Questions, comments, or general information" },
  { id: "collaboration", label: "Collaboration Opportunity", description: "Partner on a project or initiative" },
  { id: "speaking", label: "Speaking Engagement", description: "Invite me to speak at your event" },
  { id: "mentorship", label: "Mentorship Request", description: "Guidance for your personal or professional journey" },
  { id: "media", label: "Media Inquiry", description: "Interviews, features, or press opportunities" },
  { id: "business", label: "Business Opportunity", description: "Proposals, partnerships, or ventures" },
  { id: "feedback", label: "Feedback", description: "Share your thoughts on my work or content" },
  { id: "other", label: "Something Else", description: "Whatever's on your mind" },
]

// Budget ranges for project inquiries
const budgetRanges = [
  { value: "under5k", label: "Under $5,000" },
  { value: "5kto10k", label: "$ 5,000 - $10,000" },
  { value: "10kto25k", label: "$10,000 - $25,000" },
  { value: "25kto50k", label: "$25,000 - $50,000" },
  { value: "50kto100k", label: "$50,000 - $100,000" },
  { value: "over100k", label: "Over $100,000" },
  { value: "flexible", label: "Flexible / To be discussed" },
]

// Timeframe options
const timeframeOptions = [
  { value: "immediate", label: "Immediate (ASAP)" },
  { value: "within1month", label: "Within 1 month" },
  { value: "1to3months", label: "1-3 months" },
  { value: "3to6months", label: "3-6 months" },
  { value: "6monthsplus", label: "6+ months" },
  { value: "flexible", label: "Flexible / To be discussed" },
]

// Event types for speaking engagements
const eventTypes = [
  { value: "conference", label: "Conference" },
  { value: "corporate", label: "Corporate Event" },
  { value: "workshop", label: "Workshop" },
  { value: "panel", label: "Panel Discussion" },
  { value: "webinar", label: "Webinar" },
  { value: "podcast", label: "Podcast" },
  { value: "university", label: "University/Educational" },
  { value: "other", label: "Other" },
]

// Audience sizes
const audienceSizes = [
  { value: "small", label: "Small (Under 50)" },
  { value: "medium", label: "Medium (50-200)" },
  { value: "large", label: "Large (200-1,000)" },
  { value: "verylarge", label: "Very Large (1,000+)" },
  { value: "online", label: "Online/Virtual (Unlimited)" },
]

export default function EnhancedContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [selectedReason, setSelectedReason] = useState("general")
  const [selectedTab, setSelectedTab] = useState("general")
  const [files, setFiles] = useState<File[]>([])
  const [redirectUrl, setRedirectUrl] = useState("")
  const [isClient, setIsClient] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    setIsClient(true)
    setRedirectUrl(`${window.location.origin}/contact/thank-you`)
  }, [])

  if (!isClient) {
    return null // Don't render anything on the server
  }

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFiles((prev) => [...prev, ...newFiles])
    }
  }

  // Remove a file from the selection
  const removeFile = (fileName: string) => {
    setFiles(files.filter((file) => file.name !== fileName))
  }

  // Trigger file input click
  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage("")

    try {
      // Get form data
      const formData = new FormData(e.currentTarget)

      // Add the contact reason
      formData.append("contact_reason", selectedReason)

      // Add files if any
      files.forEach((file) => {
        formData.append("attachments", file)
      })

      // Submit to FormSubmit API endpoint
      const response = await fetch("https://formsubmit.co/contact@owohrejoice.com", {
        method: "POST",
        body: formData,
        mode: "no-cors", // This is important for FormSubmit which doesn't support CORS
      })

      // Since we're using no-cors, we can't actually check the response status
      // Instead, we'll assume success after a short delay
      setTimeout(() => {
        setIsSubmitted(true)
        setIsSubmitting(false)

        // Reset form
        if (formRef.current) {
          formRef.current.reset()
        }
        setFiles([])
      }, 1500)
    } catch (error) {
      console.error("Form submission error:", error)
      setErrorMessage("Failed to submit form. Please try again later.")
      setIsSubmitting(false)
    }
  }

  // Handle tab change
  const handleTabChange = (value: string) => {
    setSelectedTab(value)
    setSelectedReason(value)
  }

  return (
    <section id="contact-form" className="relative overflow-hidden bg-slate-950 py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/20 to-slate-950" />

        {/* Animated shapes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
          className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-primary-800/10 blur-[100px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse", delay: 0.5 }}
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
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl">Get in Touch</h2>
          <p className="mt-4 text-lg text-slate-300">
            I&apos;m always open to new opportunities, collaborations, and conversations. Fill out the form below, and I&apos;ll
            get back to you as soon as possible.
          </p>
          <div className="mt-4 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mb-10 flex max-w-3xl flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
        >
          <p className="mb-3 text-sm text-slate-300">Verify profile credibility on LinkedIn before reaching out.</p>
          <LinkedInProfileBadge size="medium" theme="dark" layout="HORIZONTAL" />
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
                    className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none"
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
                {/* Error message display */}
                {errorMessage && (
                  <Alert variant="destructive" className="mb-6 bg-red-500/10 border-red-500/20 text-red-400">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{errorMessage}</AlertDescription>
                  </Alert>
                )}

                <Tabs value={selectedTab} onValueChange={handleTabChange} className="w-full">
                  <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-slate-800/50 p-1">
                    <TabsTrigger
                      value="general"
                      className="data-[state=active]:bg-primary-600 data-[state=active]:text-white"
                    >
                      General
                    </TabsTrigger>
                    <TabsTrigger
                      value="speaking"
                      className="data-[state=active]:bg-primary-600 data-[state=active]:text-white"
                    >
                      Speaking
                    </TabsTrigger>
                    <TabsTrigger
                      value="collaboration"
                      className="data-[state=active]:bg-primary-600 data-[state=active]:text-white"
                    >
                      Collaboration
                    </TabsTrigger>
                    <TabsTrigger
                      value="mentorship"
                      className="data-[state=active]:bg-primary-600 data-[state=active]:text-white"
                    >
                      Mentorship
                    </TabsTrigger>
                  </TabsList>

                  <form ref={formRef} onSubmit={handleSubmit} className="mt-6 space-y-6">
                    {/* FormSubmit required hidden fields */}
                    <input type="hidden" name="_subject" value="New Contact Form Submission" />
                    <input type="text" name="_honey" style={{ display: "none" }} />
                    <input type="hidden" name="_captcha" value="false" />
                    <input type="hidden" name="_template" value="table" />
                    <input type="hidden" name="_next" value={redirectUrl} />

                    <TabsContent value="general" className="space-y-6 mt-6">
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
                          Subject <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          type="text"
                          id="subject"
                          name="subject"
                          required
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
                    </TabsContent>

                    <TabsContent value="speaking" className="space-y-6 mt-6">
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
                        <Label htmlFor="organization" className="text-sm font-medium text-slate-300">
                          Organization <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          type="text"
                          id="organization"
                          name="organization"
                          required
                          className="mt-1 border-white/10 bg-white/5 text-white"
                          placeholder="Company or organization name"
                        />
                      </div>

                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <Label htmlFor="event_type" className="text-sm font-medium text-slate-300">
                            Event Type <span className="text-red-400">*</span>
                          </Label>
                          <Select name="event_type" required>
                            <SelectTrigger className="mt-1 border-white/10 bg-white/5 text-white">
                              <SelectValue placeholder="Select event type" />
                            </SelectTrigger>
                            <SelectContent>
                              {eventTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                  {type.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="audience_size" className="text-sm font-medium text-slate-300">
                            Audience Size <span className="text-red-400">*</span>
                          </Label>
                          <Select name="audience_size" required>
                            <SelectTrigger className="mt-1 border-white/10 bg-white/5 text-white">
                              <SelectValue placeholder="Select audience size" />
                            </SelectTrigger>
                            <SelectContent>
                              {audienceSizes.map((size) => (
                                <SelectItem key={size.value} value={size.value}>
                                  {size.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <Label htmlFor="event_date" className="text-sm font-medium text-slate-300">
                            Event Date
                          </Label>
                          <Input
                            type="date"
                            id="event_date"
                            name="event_date"
                            className="mt-1 border-white/10 bg-white/5 text-white"
                          />
                        </div>

                        <div>
                          <Label htmlFor="event_location" className="text-sm font-medium text-slate-300">
                            Event Location
                          </Label>
                          <Input
                            type="text"
                            id="event_location"
                            name="event_location"
                            className="mt-1 border-white/10 bg-white/5 text-white"
                            placeholder="City, Country or Virtual"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="speaking_topic" className="text-sm font-medium text-slate-300">
                          Preferred Topic or Theme <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          type="text"
                          id="speaking_topic"
                          name="speaking_topic"
                          required
                          className="mt-1 border-white/10 bg-white/5 text-white"
                          placeholder="What would you like me to speak about?"
                        />
                      </div>

                      <div>
                        <Label htmlFor="additional_details" className="text-sm font-medium text-slate-300">
                          Additional Details
                        </Label>
                        <Textarea
                          id="additional_details"
                          name="additional_details"
                          rows={5}
                          className="mt-1 border-white/10 bg-white/5 text-white"
                          placeholder="Please provide any additional information about your event, expectations, or requirements..."
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="collaboration" className="space-y-6 mt-6">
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
                        <Label htmlFor="organization" className="text-sm font-medium text-slate-300">
                          Organization
                        </Label>
                        <Input
                          type="text"
                          id="organization"
                          name="organization"
                          className="mt-1 border-white/10 bg-white/5 text-white"
                          placeholder="Company or organization name"
                        />
                      </div>

                      <div>
                        <Label htmlFor="project_title" className="text-sm font-medium text-slate-300">
                          Project Title <span className="text-red-400">*</span>
                        </Label>
                        <Input
                          type="text"
                          id="project_title"
                          name="project_title"
                          required
                          className="mt-1 border-white/10 bg-white/5 text-white"
                          placeholder="Name of your project or collaboration idea"
                        />
                      </div>

                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <Label htmlFor="budget_range" className="text-sm font-medium text-slate-300">
                            Budget Range
                          </Label>
                          <Select name="budget_range">
                            <SelectTrigger className="mt-1 border-white/10 bg-white/5 text-white">
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                            <SelectContent>
                              {budgetRanges.map((range) => (
                                <SelectItem key={range.value} value={range.value}>
                                  {range.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="timeframe" className="text-sm font-medium text-slate-300">
                            Timeframe
                          </Label>
                          <Select name="timeframe">
                            <SelectTrigger className="mt-1 border-white/10 bg-white/5 text-white">
                              <SelectValue placeholder="Select timeframe" />
                            </SelectTrigger>
                            <SelectContent>
                              {timeframeOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="project_description" className="text-sm font-medium text-slate-300">
                          Project Description <span className="text-red-400">*</span>
                        </Label>
                        <Textarea
                          id="project_description"
                          name="project_description"
                          required
                          rows={5}
                          className="mt-1 border-white/10 bg-white/5 text-white"
                          placeholder="Please describe your project, goals, and how you envision our collaboration..."
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="mentorship" className="space-y-6 mt-6">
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

                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <Label htmlFor="current_role" className="text-sm font-medium text-slate-300">
                            Current Role/Position <span className="text-red-400">*</span>
                          </Label>
                          <Input
                            type="text"
                            id="current_role"
                            name="current_role"
                            required
                            className="mt-1 border-white/10 bg-white/5 text-white"
                            placeholder="Your current job title or role"
                          />
                        </div>

                        <div>
                          <Label htmlFor="experience_level" className="text-sm font-medium text-slate-300">
                            Experience Level <span className="text-red-400">*</span>
                          </Label>
                          <Select name="experience_level" required>
                            <SelectTrigger className="mt-1 border-white/10 bg-white/5 text-white">
                              <SelectValue placeholder="Select experience level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="student">Student</SelectItem>
                              <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
                              <SelectItem value="mid">Mid-Level (3-5 years)</SelectItem>
                              <SelectItem value="senior">Senior (6-10 years)</SelectItem>
                              <SelectItem value="executive">Executive (10+ years)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="mentorship_goals" className="text-sm font-medium text-slate-300">
                          Mentorship Goals <span className="text-red-400">*</span>
                        </Label>
                        <Textarea
                          id="mentorship_goals"
                          name="mentorship_goals"
                          required
                          rows={3}
                          className="mt-1 border-white/10 bg-white/5 text-white"
                          placeholder="What specific goals would you like to achieve through mentorship?"
                        />
                      </div>

                      <div>
                        <Label htmlFor="areas_of_interest" className="text-sm font-medium text-slate-300">
                          Areas of Interest <span className="text-red-400">*</span>
                        </Label>
                        <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-3">
                          {[
                            "Leadership Development",
                            "Career Advancement",
                            "Technical Skills",
                            "Business Strategy",
                            "Personal Branding",
                            "Public Speaking",
                            "Digital Transformation",
                            "Innovation",
                            "Entrepreneurship",
                          ].map((area) => (
                            <div key={area} className="flex items-center space-x-2">
                              <Checkbox
                                id={area.toLowerCase().replace(/\s+/g, "_")}
                                name="areas_of_interest[]"
                                value={area}
                              />
                              <Label
                                htmlFor={area.toLowerCase().replace(/\s+/g, "_")}
                                className="text-sm text-slate-300"
                              >
                                {area}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="additional_information" className="text-sm font-medium text-slate-300">
                          Additional Information
                        </Label>
                        <Textarea
                          id="additional_information"
                          name="additional_information"
                          rows={4}
                          className="mt-1 border-white/10 bg-white/5 text-white"
                          placeholder="Please share any additional information that would help me understand how I can best support you..."
                        />
                      </div>
                    </TabsContent>

                    {/* File Upload Section - Common to all tabs */}
                    <div className="border border-dashed border-white/20 rounded-lg p-4">
                      <Label className="text-sm font-medium text-slate-300 mb-2 block">Attachments (Optional)</Label>
                      <p className="text-xs text-slate-400 mb-4">
                        Upload any relevant documents, proposals, or portfolios (Max 5 files, 10MB each)
                      </p>

                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        multiple
                        accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png"
                      />

                      <Button
                        type="button"
                        onClick={triggerFileInput}
                        variant="outline"
                        className="border-white/10 bg-white/5 text-white hover:bg-white/10"
                      >
                        <Upload className="mr-2 h-4 w-4" />
                        Select Files
                      </Button>

                      {files.length > 0 && (
                        <div className="mt-4 space-y-2">
                          <p className="text-sm text-slate-300 mb-2">Selected Files:</p>
                          {files.map((file) => (
                            <div key={file.name} className="flex items-center justify-between bg-white/5 rounded p-2">
                              <div className="flex items-center">
                                <Badge variant="outline" className="text-xs border-white/10 text-slate-300">
                                  {file.type.split("/")[1]?.toUpperCase() || "FILE"}
                                </Badge>
                                <span className="ml-2 text-sm text-slate-300 truncate max-w-[200px]">{file.name}</span>
                                <span className="ml-2 text-xs text-slate-400">
                                  ({(file.size / 1024 / 1024).toFixed(2)} MB)
                                </span>
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFile(file.name)}
                                className="h-8 w-8 p-0 text-slate-400 hover:text-red-400"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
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

                    <div className="pt-4">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none"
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
                  </form>
                </Tabs>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
