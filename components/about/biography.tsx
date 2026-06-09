"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { Quote } from "lucide-react"
import LinkedInProfileBadge from "@/components/linkedin-profile-badge"

export default function Biography() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
    },
  }

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white py-24 dark:bg-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          >
            <span className="relative">
              <span className="relative z-10">Full Biography</span>
              <span className="absolute bottom-0 left-0 z-0 h-3 w-full bg-secondary-200 dark:bg-secondary-900/40"></span>
            </span>
          </motion.h2>
          <motion.p variants={itemVariants} className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            The journey, mission, and vision that drives Owoh Rejoice
          </motion.p>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {/* Main Biography */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-7"
          >
            <motion.div variants={itemVariants} className="prose prose-lg max-w-none dark:prose-invert">
              <p className="lead text-xl font-medium">
                Owoh Rejoice is a visionary youth leader, digital innovator, and changemaker recognized for bridging the
                gap between technology, leadership, education, and global impact.
              </p>

              <p>
                His work transcends national boundaries and centers on building inclusive, future-forward digital
                ecosystems. He is actively shaping the narratives of the next generation of African and global leaders
                through his dynamic personal brand, high-level engagements, and pioneering digital projects.
              </p>

              <h3>Personal Mission</h3>
              <p>
                Rejoice&apos;s mission is to inspire, build, and empower individuals—especially youth and underrepresented
                communities—through powerful stories, transformative technology, scalable education, and visionary
                leadership.
              </p>

              <h3>Background & Expertise</h3>
              <p>
                As a founder and lead developer of impactful web-based platforms for global brands, Rejoice has
                established himself as a creative director of campaign designs for multiple global organizations like UNICEF. His expertise as a content strategist and media lead for international conferences and
                tech hubs has positioned him as a key voice in global conversations on digital transformation, youth
                leadership, and technological innovation.
              </p>

              <p>
                Featured in high-level conferences and panels as a Keynote Speaker, Rejoice contributes to global
                conversations on the dark web, youth leadership, digital transformation, and more. His published
                writings, videos and highly educative on Medium and social media presence across platforms like Instagram, X, TikTok, and Threads
                continue to inspire and educate audiences worldwide.
              </p>
            </motion.div>

            {/* Quote */}
            <motion.div
              variants={itemVariants}
              className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="flex gap-4">
                <Quote className="h-10 w-10 flex-shrink-0 text-secondary-500" />
                <div>
                  <blockquote className="text-lg font-medium italic text-slate-700 dark:text-slate-200">
                    &quot;I believe in the power of technology to transform lives and communities. My goal is to build
                    bridges between innovation and impact, ensuring that digital transformation serves humanity&apos;s
                    greatest needs.&quot;
                  </blockquote>
                  <p className="mt-2 text-right text-sm font-semibold text-slate-900 dark:text-white">— Owoh Rejoice</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Side Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-5"
          >
            {/* Image Gallery */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src="/placeholder.svg?key=v9cnd"
                    alt="Owoh Rejoice speaking at a conference"
                    width={300}
                    height={400}
                    className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src="/placeholder.svg?key=a528g"
                    alt="Owoh Rejoice mentoring youth"
                    width={300}
                    height={300}
                    className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
              <div className="mt-8 space-y-4">
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src="/placeholder.svg?key=kbhal"
                    alt="Owoh Rejoice receiving an award"
                    width={300}
                    height={300}
                    className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src="/placeholder.svg?key=e6ob9"
                    alt="Owoh Rejoice working"
                    width={300}
                    height={400}
                    className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </motion.div>

            {/* Core Motto */}
            <motion.div
              variants={itemVariants}
              className="mt-8 rounded-xl border border-primary-200 bg-primary-50 p-6 dark:border-primary-900 dark:bg-primary-900/20"
            >
              <h3 className="text-xl font-bold text-primary-900 dark:text-primary-400">Core Motto</h3>
              <p className="mt-2 text-2xl font-bold italic text-primary-700 dark:text-primary-300">
                &quote;I Breathe Solutions&quot;
              </p>
              <p className="mt-2 text-slate-700 dark:text-slate-300">
                This philosophy drives every project, initiative, and engagement, reflecting a commitment to not just
                identifying problems but actively creating innovative solutions that make a difference.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-8 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Professional Profile</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Verify career highlights, leadership roles, and endorsements on LinkedIn.
              </p>
              <div className="mt-4">
                <LinkedInProfileBadge size="large" theme="light" layout="VERTICAL" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
