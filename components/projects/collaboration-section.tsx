"use client"
import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Code, Users, Lightbulb, Globe, Check, ArrowRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { collaborationOpportunities } from "@/data/projects-data"

export default function CollaborationSection() {
  const [activeTab, setActiveTab] = useState(collaborationOpportunities[0].id)
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set([collaborationOpportunities[0].id]))

  // Get the active collaboration opportunity
  const activeOpportunity =
    collaborationOpportunities.find((opp) => opp.id === activeTab) || collaborationOpportunities[0]

  // Function to get the appropriate icon component
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Code":
        return <Code className="h-6 w-6 text-secondary-500" />
      case "Users":
        return <Users className="h-6 w-6 text-secondary-500" />
      case "Lightbulb":
        return <Lightbulb className="h-6 w-6 text-secondary-500" />
      case "Globe":
        return <Globe className="h-6 w-6 text-secondary-500" />
      default:
        return <Code className="h-6 w-6 text-secondary-500" />
    }
  }

  // Toggle accordion item on mobile
  const toggleAccordionItem = (id: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        // If clicking the same item, close it
        newSet.delete(id)
      } else {
        // If clicking a different item, close all others and open this one
        newSet.clear()
        newSet.add(id)
      }
      return newSet
    })
  }

  return (
    <section
      id="collaboration-section"
      className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-primary-900/10 to-slate-950" />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />

        {/* Decorative elements */}
        <div className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-primary-700/20 to-transparent" />
        <div className="absolute left-0 bottom-1/4 h-px w-full bg-gradient-to-r from-transparent via-secondary-700/20 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-playfair text-3xl font-bold text-white md:text-4xl">Collaborate on Projects</h2>
          <p className="mt-4 text-lg text-slate-300">
            Interested in working together? Explore collaboration opportunities across different domains.
          </p>
          <div className="mt-6 h-1 w-20 bg-gradient-to-r from-secondary-700 to-primary-700 mx-auto rounded-full" />
        </div>

        {/* Mobile Accordion Layout */}
        <div className="md:hidden space-y-4">
          {collaborationOpportunities.map((opportunity) => {
            const isExpanded = expandedItems.has(opportunity.id)
            return (
              <div key={opportunity.id} className="rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
                <button
                  onClick={() => toggleAccordionItem(opportunity.id)}
                  className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-white/5"
                >
                  <div className="mt-0.5">{getIconComponent(opportunity.icon)}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">{opportunity.title}</h3>
                    <p className="text-sm text-slate-400">{opportunity.description}</p>
                  </div>
                  <ChevronDown 
                    className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                  />
                </button>
                
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 border-t border-white/10">
                        <p className="mb-4 text-slate-300">{opportunity.description}</p>

                        <h4 className="mb-3 text-sm font-bold text-white">Benefits:</h4>
                        <ul className="mb-6 space-y-2">
                          {opportunity.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-slate-300">
                              <Check className="mt-0.5 h-3 w-3 flex-shrink-0 text-secondary-500" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-3">
                          <Button asChild size="sm" className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white">
                            <a href="/contact">
                              <span>Start Collaboration</span>
                              <ArrowRight className="ml-2 h-3 w-3" />
                            </a>
                          </Button>
                          <Button asChild size="sm" variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">
                            <Link href="/projects">Learn More</Link>
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
          
          {/* Mobile CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 rounded-xl border border-white/10 bg-gradient-to-r from-secondary-900/50 to-primary-900/50 p-6 backdrop-blur-sm"
          >
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-secondary-700 to-primary-700">
                  <Users className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">Ready to Collaborate?</h3>
              <p className="mb-6 text-slate-300">
                Let&apos;s discuss your project ideas and explore how we can work together to bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button 
                  asChild 
                  size="lg"
                  className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white hover:shadow-lg hover:shadow-primary-900/20 transition-all duration-300 hover:scale-105"
                >
                  <a href="/contact" className="flex items-center gap-2">
                    <span>Start a Conversation</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button 
                  asChild 
                  size="lg"
                  variant="outline" 
                  className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                >
                  <Link href="/projects" className="flex items-center gap-2">
                    <span>View My Work</span>
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Desktop Tab Layout */}
        <div className="hidden md:grid gap-8 md:grid-cols-12">
          {/* Tab Navigation */}
          <div className="md:col-span-4">
            <div className="space-y-2">
              {collaborationOpportunities.map((opportunity) => (
                <button
                  key={opportunity.id}
                  onClick={() => setActiveTab(opportunity.id)}
                  className={`flex w-full items-start gap-3 rounded-lg p-4 text-left transition-colors ${
                    activeTab === opportunity.id
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="mt-0.5">{getIconComponent(opportunity.icon)}</div>
                  <div>
                    <h3 className="text-lg font-bold">{opportunity.title}</h3>
                    <p className="text-sm text-slate-400">{opportunity.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="md:col-span-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm md:p-8"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary-900/50">
                  {getIconComponent(activeOpportunity.icon)}
                </div>
                <h3 className="text-2xl font-bold text-white">{activeOpportunity.title}</h3>
              </div>

              <p className="mb-6 text-slate-300">{activeOpportunity.description}</p>

              <h4 className="mb-4 text-lg font-bold text-white">Benefits:</h4>
              <ul className="mb-8 space-y-3">
                {activeOpportunity.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-300">
                    <Check className="mt-1 h-4 w-4 flex-shrink-0 text-secondary-500" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4">
                <Button asChild className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white">
                  <a href="/contact">
                    <span>Start Collaboration</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">
                  <Link href="/projects">Learn More</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
