"use client"

import type React from "react"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Download, FileText, ImageIcon, Mail, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PdfViewer from "./pdf-viewer"

export default function DownloadSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [showPdfViewer, setShowPdfViewer] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      setEmail("")

      // Reset success message after 3 seconds
      setTimeout(() => {
        setIsSuccess(false)
      }, 3000)
    }, 1500)
  }

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-slate-50 py-24 dark:bg-slate-950">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            <span className="relative">
              <span className="relative z-10">Download Resources</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-primary-200 dark:bg-primary-900/40"></span>
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Access Owoh Rejoice&apos;s CV, press kit, and media resources
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-12 max-w-4xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8"
        >
          <Tabs defaultValue="cv" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="cv">CV / Resume</TabsTrigger>
              <TabsTrigger value="press">Press Kit</TabsTrigger>
              <TabsTrigger value="media">Media Assets</TabsTrigger>
            </TabsList>

            <TabsContent value="cv" className="mt-6">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Professional CV</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">
                    Download Owoh Rejoice&apos;s comprehensive curriculum vitae, detailing professional experience,
                    education, skills, and achievements.
                  </p>

                  <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                    <Button className="flex items-center gap-2 bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none">
                      <Download className="h-4 w-4" />
                      <span>Download PDF</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="flex items-center gap-2"
                      onClick={() => setShowPdfViewer(!showPdfViewer)}
                    >
                      <FileText className="h-4 w-4" />
                      <span>{showPdfViewer ? "Hide Preview" : "View Online"}</span>
                    </Button>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                  <h4 className="mb-3 font-semibold text-slate-900 dark:text-white">CV Highlights</h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      <span>10+ years of experience in technology and leadership</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      <span>Founder and lead developer of multiple impactful platforms</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      <span>Featured speaker at global technology conferences</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      <span>Recognized in Forbes Under 30 for technology innovation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      <span>Extensive experience in youth leadership and mentorship</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* PDF Viewer */}
              {showPdfViewer && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3 }}
                  className="mt-8"
                >
                  <PdfViewer />
                </motion.div>
              )}
            </TabsContent>

            <TabsContent value="press" className="mt-6">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Press Kit</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">
                    Download a comprehensive press kit including bio, high-resolution photos, speaking topics, and past
                    media appearances.
                  </p>

                  <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                    <Button className="flex items-center gap-2 bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none">
                      <Download className="h-4 w-4" />
                      <span>Download Press Kit</span>
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Share2 className="h-4 w-4" />
                      <span>Share</span>
                    </Button>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                  <h4 className="mb-3 font-semibold text-slate-900 dark:text-white">Press Kit Contents</h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-secondary-500 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      <span>Official biography (short, medium, and long versions)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-secondary-500 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      <span>High-resolution professional photos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-secondary-500 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      <span>Speaking topics and previous presentations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-secondary-500 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      <span>Notable achievements and awards</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-secondary-500 text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      <span>Contact information for media inquiries</span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="media" className="mt-6">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Media Assets</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">
                    Access high-resolution photos, logos, and brand assets for media use. Please respect the usage
                    guidelines provided.
                  </p>

                  <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                    <Button className="flex items-center gap-2 bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none">
                      <ImageIcon className="h-4 w-4" />
                      <span>Download Media Pack</span>
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      <span>Usage Guidelines</span>
                    </Button>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                  <h4 className="mb-3 font-semibold text-slate-900 dark:text-white">Request Custom Assets</h4>
                  <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
                    Need specific media assets? Fill out this form and we&apos;ll get back to you shortly.
                  </p>

                  <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                      <div>
                        <Input
                          type="email"
                          placeholder="Your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="w-full"
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full bg-secondary-600 text-white hover:bg-secondary-700"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Sending..." : "Request Assets"}
                      </Button>

                      {isSuccess && (
                        <p className="text-center text-sm font-medium text-green-600 dark:text-green-400">
                          Request sent successfully! We&apos;ll be in touch soon.
                        </p>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-16 max-w-3xl rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 p-8 text-center text-white shadow-lg"
        >
          <h3 className="text-2xl font-bold">Need More Information?</h3>
          <p className="mt-2">
            For additional resources, interview requests, or speaking engagements, please get in touch directly.
          </p>
          <Button asChild className="mt-6 bg-white text-primary-600 hover:bg-white/90 hover:text-primary-700">
            <a href="/contact" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>Contact Owoh Rejoice</span>
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
