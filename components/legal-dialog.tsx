"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  ChevronRight,
  Download,
  Copy,
  Check,
  Shield,
  FileText,
  Scale,
  ArrowLeft,
  Home,
  Menu,
  List,
  ChevronUp,
} from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useMobile } from "@/hooks/use-mobile"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface LegalSection {
  id: string
  title: string
  content: string
}

interface LegalPageProps {
  title: string
  subtitle: string
  lastUpdated: string
  effectiveDate: string
  version: string
  sections: LegalSection[]
  relatedDocuments?: Array<{
    title: string
    href: string
  }>
  complianceBadges?: Array<{
    name: string
    icon: React.ReactNode
  }>
}

interface LegalDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  activePage: string
  legalPages: Record<string, LegalPageProps>
  setActivePage: (page: string) => void
}

export default function LegalDialog({ open, onOpenChange, activePage, legalPages, setActivePage }: LegalDialogProps) {
  const [activeTab, setActiveTab] = useState<string>("content")
  const [copied, setCopied] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [downloadFormat, setDownloadFormat] = useState<"pdf" | "txt">("pdf")
  const [showQuickNav, setShowQuickNav] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const isMobile = useMobile()
  const contentRef = useRef<HTMLDivElement>(null)

  // Reset state when dialog opens/closes or page changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveTab("content")
    setActiveSection(null)
  }, [open, activePage])

  // Scroll to top when changing sections on mobile
  useEffect(() => {
    if (isMobile && contentRef.current) {
      contentRef.current.scrollTop = 0
    }
  }, [activeSection, isMobile])

  // Monitor scroll position to show/hide back to top button
  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        setShowBackToTop(contentRef.current.scrollTop > 300)
      }
    }

    const currentRef = contentRef.current
    if (currentRef) {
      currentRef.addEventListener("scroll", handleScroll)
    }

    return () => {
      if (currentRef) {
        currentRef.removeEventListener("scroll", handleScroll)
      }
    }
  }, [])

  const currentPage = legalPages[activePage]

  if (!currentPage) return null

  const handleCopyContent = () => {
    const content = currentPage.sections.map((section) => `${section.title}\n\n${section.content}`).join("\n\n")
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    // Create text content from the legal document
    const content = currentPage.sections.map((section) => `${section.title}\n\n${section.content}`).join("\n\n")

    if (downloadFormat === "txt") {
      // For text files
      const blob = new Blob([content], { type: "text/plain" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${currentPage.title.toLowerCase().replace(/\s+/g, "-")}.txt`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } else {
      // For PDF, in a real implementation you would use a library like jsPDF
      // For now, we'll create a simple HTML-based PDF
      const printWindow = window.open("", "_blank")
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>${currentPage.title}</title>
              <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                h1 { color: #333; }
                h2 { color: #555; margin-top: 20px; }
                p { line-height: 1.5; }
              </style>
            </head>
            <body>
              <h1>${currentPage.title}</h1>
              <p><em>${currentPage.subtitle}</em></p>
              <p>Version: ${currentPage.version} | Effective: ${currentPage.effectiveDate}</p>
              <hr />
              ${currentPage.sections
                .map(
                  (section) => `
                <h2>${section.title}</h2>
                ${section.content
                  .split("\n\n")
                  .map((para) => `<p>${para}</p>`)
                  .join("")}
              `,
                )
                .join("")}
            </body>
          </html>
        `)
        printWindow.document.close()
        printWindow.print()
      }
    }
  }

  // Handle related document click
  const handleRelatedDocumentClick = (pageKey: string) => {
    // Extract the page key from the href (remove the # symbol)
    const targetPage = pageKey.replace("#", "")

    // Check if the target page exists in legalPages
    if (legalPages[targetPage]) {
      setActivePage(targetPage)
      setActiveTab("content") // Reset to content tab
      setActiveSection(null) // Reset active section
    }
  }

  // Scroll to top function
  const scrollToTop = () => {
    if (contentRef.current) {
      contentRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }
  }

  // Mobile-specific view for section content
  if (isMobile && activeSection) {
    const section = currentPage.sections.find((s) => s.id === activeSection)

    if (!section) return null

    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="p-0 overflow-hidden max-w-full h-[100vh] flex flex-col">
          {/* Mobile Section Header */}
          <div className="bg-slate-900 p-4 border-b border-white/10">
            <button onClick={() => setActiveSection(null)} className="flex items-center text-sm text-white mb-2">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to {currentPage.title}
            </button>
            <h2 className="text-xl font-bold text-white">{section.title}</h2>
          </div>

          {/* Mobile Section Content */}
          <div className="flex-1 overflow-y-auto bg-slate-950 p-5" ref={contentRef}>
            <div className="prose prose-invert max-w-none pb-20">
              {section.content.split("\n\n").map((paragraph, idx) => (
                <p key={idx} className="mb-4 text-slate-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Floating Navigation Buttons */}
          <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
            {showBackToTop && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      size="icon"
                      className="h-10 w-10 rounded-full bg-primary-700 text-white shadow-lg hover:bg-primary-600"
                      onClick={scrollToTop}
                    >
                      <ChevronUp className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p>Back to top</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    size="icon"
                    className="h-10 w-10 rounded-full bg-secondary-700 text-white shadow-lg hover:bg-secondary-600"
                    onClick={() => setActiveSection(null)}
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">
                  <p>Back to all sections</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`p-0 overflow-hidden ${isMobile ? "max-w-full h-[100vh]" : "max-w-4xl h-[80vh]"}`}>
        <div className={`flex ${isMobile ? "flex-col h-full" : "md:flex-row h-full"}`}>
          {/* Sidebar */}
          <div
            className={`${isMobile ? "w-full" : "w-full md:w-64"} bg-slate-900 border-r border-white/10 flex flex-col`}
          >
            <DialogHeader className="p-4 border-b border-white/10">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-xl font-bold text-white">{currentPage.title}</DialogTitle>
                <button
                  onClick={() => onOpenChange(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-sm text-slate-400 mt-1">{currentPage.subtitle}</p>
            </DialogHeader>

            <div className="p-4 border-b border-white/10">
              <div className="flex items-center justify-between text-sm text-slate-400 mb-2">
                <span>Version {currentPage.version}</span>
                <Badge variant="outline" className="text-xs border-white/10 bg-white/5">
                  Active
                </Badge>
              </div>
              <div className="text-xs text-slate-400">
                <div className="flex items-center gap-1 mb-1">
                  <span className="font-medium">Updated:</span>
                  <span>{currentPage.lastUpdated}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-medium">Effective:</span>
                  <span>{currentPage.effectiveDate}</span>
                </div>
              </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-3 p-0 bg-transparent h-auto border-b border-white/10">
                <TabsTrigger
                  value="content"
                  className={`py-3 rounded-none border-b-2 ${
                    activeTab === "content"
                      ? "border-secondary-600 text-white"
                      : "border-transparent text-slate-400 hover:text-white"
                  }`}
                >
                  Content
                </TabsTrigger>
                <TabsTrigger
                  value="summary"
                  className={`py-3 rounded-none border-b-2 ${
                    activeTab === "summary"
                      ? "border-secondary-600 text-white"
                      : "border-transparent text-slate-400 hover:text-white"
                  }`}
                >
                  Summary
                </TabsTrigger>
                <TabsTrigger
                  value="actions"
                  className={`py-3 rounded-none border-b-2 ${
                    activeTab === "actions"
                      ? "border-secondary-600 text-white"
                      : "border-transparent text-slate-400 hover:text-white"
                  }`}
                >
                  Actions
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className={`flex-1 overflow-y-auto ${isMobile && activeTab !== "content" ? "pb-20" : ""}`}>
              {activeTab === "content" && (
                <div className="p-4 space-y-1">
                  <h3 className="text-sm font-medium text-slate-300 mb-2">Sections</h3>
                  {currentPage.sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center justify-between text-left p-4 rounded-lg text-sm ${
                        activeSection === section.id
                          ? "bg-white/10 text-white"
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`}
                      aria-expanded={activeSection === section.id}
                    >
                      <span className="truncate">{section.title}</span>
                      <ChevronRight className="h-4 w-4 flex-shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              )}

              {activeTab === "summary" && (
                <div className="p-4">
                  <h3 className="text-sm font-medium text-slate-300 mb-2">Key Points</h3>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li className="flex items-start gap-2">
                      <div className="mt-1 h-1.5 w-1.5 rounded-full bg-secondary-600 flex-shrink-0" />
                      <span>This document outlines how we collect, use, and protect your data.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 h-1.5 w-1.5 rounded-full bg-secondary-600 flex-shrink-0" />
                      <span>We comply with international data protection regulations.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 h-1.5 w-1.5 rounded-full bg-secondary-600 flex-shrink-0" />
                      <span>You have rights regarding your personal information.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 h-1.5 w-1.5 rounded-full bg-secondary-600 flex-shrink-0" />
                      <span>We use industry-standard security measures to protect your data.</span>
                    </li>
                  </ul>

                  {currentPage.complianceBadges && (
                    <div className="mt-6">
                      <h3 className="text-sm font-medium text-slate-300 mb-2">Compliance</h3>
                      <div className="flex flex-wrap gap-2">
                        {currentPage.complianceBadges.map((badge) => (
                          <div
                            key={badge.name}
                            className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300"
                          >
                            {badge.icon}
                            <span>{badge.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "actions" && (
                <div className="p-4 space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-slate-300 mb-2">Download</h3>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className={`flex-1 ${
                          downloadFormat === "pdf"
                            ? "bg-white/10 border-secondary-600 text-white"
                            : "bg-transparent border-white/10 text-slate-300"
                        }`}
                        onClick={() => setDownloadFormat("pdf")}
                      >
                        PDF
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className={`flex-1 ${
                          downloadFormat === "txt"
                            ? "bg-white/10 border-secondary-600 text-white"
                            : "bg-transparent border-white/10 text-slate-300"
                        }`}
                        onClick={() => setDownloadFormat("txt")}
                      >
                        Text
                      </Button>
                    </div>
                    <Button
                      className="w-full mt-2 bg-gradient-to-r from-secondary-700 to-primary-700 text-white"
                      size="sm"
                      onClick={handleDownload}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-slate-300 mb-2">Copy to Clipboard</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-white/10 bg-white/5 text-white"
                      onClick={handleCopyContent}
                    >
                      {copied ? (
                        <>
                          <Check className="mr-2 h-4 w-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="mr-2 h-4 w-4" />
                          Copy Full Text
                        </>
                      )}
                    </Button>
                  </div>

                  {currentPage.relatedDocuments && (
                    <div>
                      <h3 className="text-sm font-medium text-slate-300 mb-2">Related Documents</h3>
                      <div className="space-y-2">
                        {currentPage.relatedDocuments.map((doc) => (
                          <Button
                            key={doc.title}
                            variant="outline"
                            size="sm"
                            className="w-full justify-between border-white/10 bg-white/5 text-white"
                            onClick={() => handleRelatedDocumentClick(doc.href)}
                          >
                            <span>{doc.title}</span>
                            <ChevronRight className="h-3.5 w-3.5" />
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {!isMobile && (
              <div className="p-4 border-t border-white/10 bg-slate-900/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-secondary-500" />
                    <span className="text-xs text-slate-400">Legally Verified</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2 text-xs text-slate-400 hover:text-white"
                    onClick={() => window.open("mailto:legal@owohrejoice.com", "_blank")}
                  >
                    Questions?
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Main Content - Only shown on desktop or when no section is active on mobile */}
          {(!isMobile || !activeSection) && (
            <div className="flex-1 overflow-y-auto bg-slate-950 h-full" ref={contentRef}>
              <div className="p-6 md:p-8">
                <AnimatePresence mode="wait">
                  {activeSection && !isMobile ? (
                    <motion.div
                      key={`section-${activeSection}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <button
                        onClick={() => setActiveSection(null)}
                        className="mb-4 flex items-center text-sm text-secondary-500 hover:text-secondary-400"
                      >
                        <ChevronRight className="mr-1 h-4 w-4 rotate-180" />
                        Back to all sections
                      </button>

                      {currentPage.sections
                        .filter((section) => section.id === activeSection)
                        .map((section) => (
                          <div key={section.id}>
                            <h2 className="text-2xl font-bold text-white mb-4">{section.title}</h2>
                            <div className="prose prose-invert max-w-none">
                              {section.content.split("\n\n").map((paragraph, idx) => (
                                <p key={idx} className="mb-4 text-slate-300 leading-relaxed">
                                  {paragraph}
                                </p>
                              ))}
                            </div>
                          </div>
                        ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="all-sections"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="mb-8">
                        <h1 className="text-3xl font-bold text-white">{currentPage.title}</h1>
                        <p className="text-slate-400 mt-2">{currentPage.subtitle}</p>
                        <div className="flex flex-wrap items-center gap-4 mt-4">
                          <div className="flex items-center gap-1.5 text-sm text-slate-400">
                            <FileText className="h-4 w-4 text-secondary-500" />
                            <span>Version {currentPage.version}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-sm text-slate-400">
                            <Scale className="h-4 w-4 text-secondary-500" />
                            <span>Effective: {currentPage.effectiveDate}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-8">
                        {currentPage.sections.map((section) => (
                          <div key={section.id} className="pb-8 border-b border-white/10 last:border-0">
                            <h2 className="text-xl font-bold text-white mb-4">{section.title}</h2>
                            <div className="prose prose-invert max-w-none">
                              {section.content
                                .split("\n\n")
                                .slice(0, 1)
                                .map((paragraph, idx) => (
                                  <p key={idx} className="text-slate-300 leading-relaxed">
                                    {paragraph}
                                  </p>
                                ))}
                            </div>
                            {section.content.split("\n\n").length > 1 && (
                              <button
                                onClick={() => setActiveSection(section.id)}
                                className="mt-2 flex items-center text-sm text-secondary-500 hover:text-secondary-400"
                              >
                                Read more
                                <ChevronRight className="ml-1 h-4 w-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Mobile footer */}
          {isMobile && (
            <div className="p-4 border-t border-white/10 bg-slate-900/90 fixed bottom-0 left-0 right-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-secondary-500" />
                  <span className="text-xs text-slate-400">Legally Verified</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2 text-xs text-slate-400 hover:text-white"
                  onClick={() => window.open("mailto:legal@owohrejoice.com", "_blank")}
                >
                  Questions?
                </Button>
              </div>
            </div>
          )}

          {/* Floating Navigation Buttons - Desktop */}
          {!isMobile && activeSection && (
            <div className="fixed bottom-8 right-8 flex flex-col gap-2 z-50">
              {showBackToTop && (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        size="icon"
                        className="h-10 w-10 rounded-full bg-primary-700 text-white shadow-lg hover:bg-primary-600"
                        onClick={scrollToTop}
                      >
                        <ChevronUp className="h-5 w-5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="left">
                      <p>Back to top</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      size="icon"
                      className="h-10 w-10 rounded-full bg-secondary-700 text-white shadow-lg hover:bg-secondary-600"
                      onClick={() => setActiveSection(null)}
                    >
                      <ArrowLeft className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    <p>Back to all sections</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          )}

          {/* Quick Navigation Menu - Mobile */}
          {isMobile && !activeSection && (
            <>
              <div className="fixed bottom-4 right-4 z-50">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        size="icon"
                        className="h-12 w-12 rounded-full bg-secondary-700 text-white shadow-lg hover:bg-secondary-600"
                        onClick={() => setShowQuickNav(!showQuickNav)}
                      >
                        {showQuickNav ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="left">
                      <p>Quick Navigation</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>

              <AnimatePresence>
                {showQuickNav && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="fixed bottom-20 right-4 z-50 flex flex-col gap-2"
                  >
                    {showBackToTop && (
                      <Button
                        size="icon"
                        className="h-10 w-10 rounded-full bg-slate-800 text-white shadow-lg hover:bg-slate-700"
                        onClick={scrollToTop}
                      >
                        <ChevronUp className="h-5 w-5" />
                      </Button>
                    )}

                    <Button
                      size="icon"
                      className="h-10 w-10 rounded-full bg-slate-800 text-white shadow-lg hover:bg-slate-700"
                      onClick={() => setActiveTab("content")}
                    >
                      <List className="h-5 w-5" />
                    </Button>

                    <Button
                      size="icon"
                      className="h-10 w-10 rounded-full bg-slate-800 text-white shadow-lg hover:bg-slate-700"
                      onClick={() => onOpenChange(false)}
                    >
                      <Home className="h-5 w-5" />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
