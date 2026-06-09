"use client"

import { motion } from "framer-motion"
import { Sparkles, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 md:py-32">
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge className="mb-4 inline-flex items-center gap-1 rounded-full border-0 bg-gradient-to-r from-secondary-700/20 to-primary-700/20 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-secondary-400" />
            <span>Let&apos;s Connect</span>
          </Badge>

          <h1 className="font-playfair text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Let&apos;s Create Something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-400 to-primary-400">
              Extraordinary
            </span>{" "}
            Together
          </h1>

          <p className="mt-6 text-lg text-slate-300 md:text-xl">
            Whether you&apos;re looking to collaborate, innovate, or simply connect, I&apos;m here to turn ideas into impact.
            Let&apos;s start a conversation that could change everything.
          </p>

          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#contact-form"
              className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none px-6 py-3 rounded-lg font-medium flex items-center justify-center group transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/20"
            >
              Send a Message
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#contact-options"
              className="border-slate-200 bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-600 px-6 py-3 rounded-lg font-medium"
            >
              View Contact Options
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
