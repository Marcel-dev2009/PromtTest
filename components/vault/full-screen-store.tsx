"use client"

import { useState, useEffect, useRef } from "react"
import { Loader2, Maximize, Minimize, ArrowLeft, ExternalLink, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface FullScreenStoreProps {
  storefrontUrl: string
}

export default function FullScreenStore({ storefrontUrl }: FullScreenStoreProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [showAlert, setShowAlert] = useState(true)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [currentIframeUrl, setCurrentIframeUrl] = useState(storefrontUrl)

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

  // Warn about back button before unload
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      // This won't actually show a custom message in modern browsers
      // but it will show a generic confirmation dialog
      if (!isLoading) {
        e.preventDefault()
        e.returnValue = ""
        return ""
      }
    }

    // Only add this in production, not during development
    if (process.env.NODE_ENV === "production") {
      window.addEventListener("beforeunload", handleBeforeUnload)
      return () => {
        window.removeEventListener("beforeunload", handleBeforeUnload)
      }
    }
  }, [isLoading])

  return (
    <div className="flex min-h-screen flex-col">
      <div className="sticky top-0 z-10 flex items-center justify-between bg-white p-4 shadow-md">
        <Link href="/my-vault" className="flex items-center text-slate-900 hover:text-purple-600">
          <ArrowLeft className="mr-2 h-5 w-5" />
          <span className="font-medium">Return to My Vault</span>
        </Link>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={openInNewTab} className="hidden sm:flex items-center">
            <ExternalLink className="mr-2 h-4 w-4" />
            <span>Open in New Tab</span>
          </Button>
          <Button variant="outline" size="sm" onClick={toggleFullScreen} className="flex items-center">
            {isFullScreen ? (
              <>
                <Minimize className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Exit Full Screen</span>
              </>
            ) : (
              <>
                <Maximize className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Full Screen</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {showAlert && (
        <Alert className="mx-4 mt-4">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Navigation Notice</AlertTitle>
          <AlertDescription className="flex flex-col space-y-2">
            <p>
              Please use the store's navigation buttons instead of your browser's back button while shopping. Using the
              browser's back button may exit the store completely.
            </p>
            <p>When you're done shopping, use the "Return to My Vault" button above.</p>
            <Button variant="outline" size="sm" className="self-end" onClick={() => setShowAlert(false)}>
              Got it
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="relative flex-1">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-50">
            <div className="flex flex-col items-center">
              <Loader2 className="h-12 w-12 animate-spin text-purple-600" />
              <p className="mt-4 text-lg text-slate-600">Loading store...</p>
              <p className="mt-2 text-sm text-slate-500">This may take a few moments</p>
            </div>
          </div>
        )}
        <iframe
          ref={iframeRef}
          src={storefrontUrl}
          className="h-full min-h-[calc(100vh-64px)] w-full border-0"
          onLoad={() => setIsLoading(false)}
          title="Squadco Storefront"
          allow="payment"
        />
      </div>
    </div>
  )
}
