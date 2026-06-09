"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Maximize, Minimize, ArrowLeft, ExternalLink, AlertTriangle, X, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface StoreExperienceProps {
  storefrontUrl: string
}

export default function StoreExperience({ storefrontUrl }: StoreExperienceProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [showAlert, setShowAlert] = useState(true)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [currentIframeUrl, setCurrentIframeUrl] = useState(storefrontUrl)
  const router = useRouter()

  // Simulate loading progress
  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          const newProgress = prev + Math.random() * 15
          return newProgress > 90 ? 90 : newProgress
        })
      }, 300)

      return () => clearInterval(interval)
    } else {
      setLoadingProgress(100)
    }
  }, [isLoading])

  // Handle fullscreen toggle
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`)
      })
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
  }

  // Open in new tab
  const openInNewTab = () => {
    window.open(currentIframeUrl || storefrontUrl, "_blank", "noopener,noreferrer")
  }

  // Listen for fullscreen change events
  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullScreenChange)
    return () => {
      document.removeEventListener("fullscreenchange", handleFullScreenChange)
    }
  }, [])

  // Try to detect iframe navigation
  useEffect(() => {
    const handleIframeLoad = () => {
      setIsLoading(false)
      try {
        // This might fail due to cross-origin restrictions
        if (iframeRef.current && iframeRef.current.contentWindow) {
          setCurrentIframeUrl(iframeRef.current.contentWindow.location.href)
        }
      } catch (error) {
        console.log("Could not access iframe URL due to cross-origin policy")
      }
    }

    const iframe = iframeRef.current
    if (iframe) {
      iframe.addEventListener("load", handleIframeLoad)
      return () => {
        iframe.removeEventListener("load", handleIframeLoad)
      }
    }
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-purple-900 py-12 text-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between">
            <Link
              href="/my-vault"
              className="group mt-8 flex items-center text-white/80 transition-colors hover:text-white"
            >
              <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
              <span>Back to My Vault</span>
            </Link>

            <Button
              onClick={openInNewTab}
              variant="outline"
              size="sm"
              className="mt-8 border-white/20 text-white hover:bg-white/10"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Open in New Tab</span>
            </Button>
          </div>

          <div className="mt-8 max-w-3xl">
            <h1 className="mb-4 text-4xl font-bold">Owoh Rejoice Store</h1>
            <p className="mb-6 text-lg text-white/80">
              Browse and purchase premium digital and physical products to accelerate your growth and development.
            </p>
          </div>
        </div>
      </section>

      {/* Store Navigation Alert */}
      <AnimatePresence>
        {showAlert && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-amber-50 border-b border-amber-200"
          >
            <div className="container mx-auto max-w-7xl px-4 py-3">
              <div className="flex items-start justify-between">
                <div className="flex">
                  <AlertTriangle className="mr-3 h-5 w-5 flex-shrink-0 text-amber-500" />
                  <div>
                    <p className="font-medium text-amber-800">For the best shopping experience:</p>
                    <p className="mt-1 text-sm text-amber-700">
                      Use the store's navigation buttons instead of your browser's back button. For an uninterrupted
                      experience, consider opening the store in a new tab.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAlert(false)}
                  className="ml-4 flex-shrink-0 rounded-full p-1 text-amber-500 hover:bg-amber-100 hover:text-amber-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Store Navigation Bar */}
      <div className="sticky top-0 z-10 border-b border-slate-200 bg-white shadow-sm">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => {
                  if (iframeRef.current) {
                    iframeRef.current.src = storefrontUrl
                    setIsLoading(true)
                  }
                }}
                className="flex items-center text-slate-600 hover:text-purple-600"
              >
                <Home className="mr-1 h-4 w-4" />
                <span className="text-sm font-medium">Store Home</span>
              </button>
            </div>

            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleFullScreen}
                className="text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                {isFullScreen ? (
                  <>
                    <Minimize className="mr-1.5 h-4 w-4" />
                    <span className="text-sm">Exit Full Screen</span>
                  </>
                ) : (
                  <>
                    <Maximize className="mr-1.5 h-4 w-4" />
                    <span className="text-sm">Full Screen</span>
                  </>
                )}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={openInNewTab}
                className="text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <ExternalLink className="mr-1.5 h-4 w-4" />
                <span className="text-sm">Open in New Tab</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Store Content */}
      <div className="relative flex-1 bg-slate-50">
        {/* Enhanced Loading State */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white"
            >
              <div className="flex flex-col items-center justify-center px-4 text-center">
                <div className="relative mb-6 h-24 w-24">
                  <svg className="h-full w-full animate-spin-slow" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" stroke="rgba(124, 58, 237, 0.1)" strokeWidth="8" fill="none" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="rgba(124, 58, 237, 1)"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${loadingProgress * 2.51}, 251`}
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-semibold text-purple-600">{Math.round(loadingProgress)}%</span>
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-900">Loading Store</h3>
                <p className="max-w-md text-slate-600">
                  We're preparing a seamless shopping experience for you. This may take a moment...
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Iframe Container - FIXED HEIGHT ISSUE */}
        <div className="h-[calc(120vh-12rem)]">
          <iframe
            ref={iframeRef}
            src={storefrontUrl}
            className="h-full w-full border-0"
            onLoad={() => setIsLoading(false)}
            title="Squadco Storefront"
            allow="payment"
          />
        </div>
      </div>
    </div>
  )
}
