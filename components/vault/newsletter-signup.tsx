"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NewsletterSignup() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
      setEmail("")
    }, 1500)
  }

  return (
    <section className="bg-gradient-to-r from-purple-900 to-indigo-900 py-20 text-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Stay Updated on New Products</h2>
            <p className="mb-8 text-lg text-purple-200">
              Subscribe to our newsletter to receive updates on new products, exclusive offers, and helpful resources.
            </p>

            {isSubmitted ? (
              <div className="mx-auto flex max-w-md items-center justify-center rounded-lg bg-white/10 p-6 backdrop-blur-sm">
                <CheckCircle className="mr-3 h-6 w-6 text-green-400" />
                <p className="text-lg font-medium">Thank you for subscribing!</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mx-auto flex max-w-md flex-col space-y-4 sm:flex-row sm:space-x-3 sm:space-y-0"
              >
                <div className="flex-1">
                  <label htmlFor="email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border-0 bg-white/10 px-4 py-3 text-white placeholder-purple-200 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50"
                    placeholder="Enter your email"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center justify-center rounded-lg bg-white px-6 py-3 font-medium text-purple-900 hover:bg-purple-50"
                >
                  {isLoading ? (
                    <span>Subscribing...</span>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
