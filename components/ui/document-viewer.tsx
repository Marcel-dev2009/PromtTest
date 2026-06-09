"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  Loader2,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ExternalLink as ExternalLinkComponent } from "@/components/ui/external-link"

interface DocumentViewerProps {
  title: string
  url: string
  type: "pdf" | "slides" | "doc"
  thumbnailUrl?: string
  totalPages?: number
  onClose?: () => void
  isModal?: boolean
}

export default function DocumentViewer({
  title,
  url,
  type,
  thumbnailUrl,
  totalPages = 1,
  onClose,
  isModal = false,
}: DocumentViewerProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const viewerRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Handle iframe load event
  const handleIframeLoad = () => {
    setIsLoading(false)
  }

  // Handle iframe error
  const handleIframeError = () => {
    console.error("Error loading document:", url)
    setLoadError(true)
    setIsLoading(false)
  }

  const handleDownload = () => {
    // Create a temporary link element
    const link = document.createElement("a")
    link.href = url
    link.download = title.replace(/\s+/g, "_") + getFileExtension()
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getFileExtension = () => {
    switch (type) {
      case "pdf":
        return ".pdf"
      case "slides":
        return ".pptx"
      case "doc":
        return ".docx"
      default:
        return ""
    }
  }

  const handleZoomIn = () => {
    if (zoom < 2) setZoom(zoom + 0.1)
  }

  const handleZoomOut = () => {
    if (zoom > 0.5) setZoom(zoom - 0.1)
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (viewerRef.current?.requestFullscreen) {
        viewerRef.current.requestFullscreen()
        setIsFullscreen(true)
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
        setIsFullscreen(false)
      }
    }
  }

  // Listen for fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  // Retry loading if there was an error
  const retryLoading = () => {
    setIsLoading(true)
    setLoadError(false)

    // Force iframe reload by recreating it
    if (iframeRef.current) {
      const parent = iframeRef.current.parentNode
      if (parent) {
        parent.removeChild(iframeRef.current)
        const newIframe = document.createElement("iframe")
        newIframe.src = getEmbedUrl()
        newIframe.className = "h-full w-full rounded-md border border-slate-200 bg-white"
        newIframe.style.transform = `scale(${zoom})`
        newIframe.style.transformOrigin = "center center"
        newIframe.onload = handleIframeLoad
        newIframe.onerror = handleIframeError
        newIframe.title = title
        newIframe.allowFullscreen = true
        parent.appendChild(newIframe)
        iframeRef.current = newIframe as HTMLIFrameElement
      }
    }
  }

  // Determine if we can embed the document directly
  const canEmbed = type === "pdf" || url.includes("docs.google.com") || url.includes("drive.google.com")

  // Get the appropriate embed URL
  const getEmbedUrl = () => {
    // Handle PDF files
    if (type === "pdf") {
      // If it's a Google Drive PDF, use the Google Docs viewer
      if (url.includes("drive.google.com") || url.includes("docs.google.com")) {
        return `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`
      }
      // For direct PDF links
      return `${url}#page=${currentPage}`
    }
    // Handle Google Docs/Slides
    else if (url.includes("docs.google.com") || url.includes("drive.google.com")) {
      // Ensure it has the embedded parameter
      if (!url.includes("embedded=true")) {
        return url + (url.includes("?") ? "&embedded=true" : "?embedded=true")
      }
      return url
    }
    // Handle Microsoft Office documents (PowerPoint, Word)
    else if (url.includes("office.com") || url.includes("office365.com") || url.includes("sharepoint.com")) {
      return url
    }
    // For other document types, try Google Docs viewer as fallback
    else {
      return `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`
    }
  }

  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isModal) {
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = "auto"
      }
    }
  }, [isModal])

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onClose) {
        onClose()
      }
    }

    window.addEventListener("keydown", handleEscKey)
    return () => window.removeEventListener("keydown", handleEscKey)
  }, [onClose])

  // Ensure the modal is properly positioned
  useEffect(() => {
    if (isModal && containerRef.current) {
      const updatePosition = () => {
        const windowHeight = window.innerHeight
        const modalHeight = containerRef.current?.offsetHeight || 0

        if (modalHeight > windowHeight - 40) {
          containerRef.current!.style.height = `${windowHeight - 40}px`
          containerRef.current!.style.overflowY = "auto"
        } else {
          containerRef.current!.style.height = "auto"
          containerRef.current!.style.overflowY = "visible"
        }
      }

      updatePosition()
      window.addEventListener("resize", updatePosition)
      return () => window.removeEventListener("resize", updatePosition)
    }
  }, [isModal, isLoading])

  return (
    <div
      ref={containerRef}
      className={`mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900 ${
        isModal ? "relative" : ""
      }`}
    >
      {/* Document Viewer Header */}
      <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-700">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" onClick={handleDownload}>
                  <Download className="h-4 w-4" />
                  <span className="sr-only">Download Document</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Download Document</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" asChild>
                  <ExternalLinkComponent href={url} className="flex h-full w-full items-center justify-center">
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">Open in new tab</span>
                  </ExternalLinkComponent>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Open in new tab</TooltipContent>
            </Tooltip>

            {onClose && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="icon" onClick={onClose} className="ml-2">
                    <X className="h-4 w-4" />
                    <span className="sr-only">Close</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Close</TooltipContent>
              </Tooltip>
            )}
          </TooltipProvider>
        </div>
      </div>

      {/* Document Viewer Content */}
      <div
        ref={viewerRef}
        className="relative flex min-h-[500px] max-h-[70vh] flex-col items-center justify-center overflow-auto bg-slate-100 p-4 dark:bg-slate-800"
      >
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-100/80 backdrop-blur-sm dark:bg-slate-800/80">
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Loading document...</p>
            </div>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-100/80 backdrop-blur-sm dark:bg-slate-800/80">
            <div className="flex flex-col items-center gap-4 text-center max-w-md">
              <div className="rounded-full bg-red-100 p-3 dark:bg-red-900/30">
                <X className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <p className="text-lg font-medium text-slate-900 dark:text-white">Unable to display document</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                This document cannot be displayed in the viewer. You can try opening it directly in your browser or
                download it to view offline.
              </p>
              <div className="flex flex-wrap justify-center gap-3 mt-2">
                <Button variant="outline" onClick={retryLoading}>
                  Try Again
                </Button>
                <Button onClick={handleDownload}>Download</Button>
                <Button asChild variant="default">
                  <ExternalLinkComponent href={url}>Open in Browser</ExternalLinkComponent>
                </Button>
              </div>
            </div>
          </div>
        )}

        {canEmbed ? (
          <div className="relative h-full w-full">
            <iframe
              ref={iframeRef}
              src={getEmbedUrl()}
              className="h-full w-full rounded-md border border-slate-200 bg-white"
              style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
              onLoad={handleIframeLoad}
              onError={handleIframeError}
              title={title}
              allowFullScreen
            />
          </div>
        ) : (
          // Fallback to thumbnail or placeholder
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            style={{ transform: `scale(${zoom})` }}
            className="relative mx-auto aspect-[1/1.414] w-full max-w-[595px] overflow-hidden rounded-md bg-white shadow-lg transition-transform duration-200 ease-in-out dark:bg-slate-50"
          >
            <img
              src={thumbnailUrl || "/placeholder.svg?height=800&width=600&query=document preview"}
              alt={`${title} preview`}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 right-4 rounded-md bg-slate-800 px-2 py-1 text-xs font-medium text-white opacity-70">
              Page {currentPage} of {totalPages}
            </div>
          </motion.div>
        )}
      </div>

      {/* Document Viewer Controls */}
      <div className="flex items-center justify-between border-t border-slate-200 p-4 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" onClick={handlePrevPage} disabled={currentPage === 1}>
                  <ChevronLeft className="h-4 w-4" />
                  <span className="sr-only">Previous page</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Previous page</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" onClick={handleNextPage} disabled={currentPage === totalPages}>
                  <ChevronRight className="h-4 w-4" />
                  <span className="sr-only">Next page</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Next page</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <span className="mx-2 text-sm text-slate-600 dark:text-slate-400">
            Page {currentPage} of {totalPages}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" onClick={handleZoomOut} disabled={zoom <= 0.5}>
                  <ZoomOut className="h-4 w-4" />
                  <span className="sr-only">Zoom out</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Zoom out</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" onClick={handleZoomIn} disabled={zoom >= 2}>
                  <ZoomIn className="h-4 w-4" />
                  <span className="sr-only">Zoom in</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Zoom in</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" onClick={toggleFullscreen}>
                  {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                  <span className="sr-only">{isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>{isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <span className="ml-2 text-sm text-slate-600 dark:text-slate-400">{Math.round(zoom * 100)}%</span>
        </div>
      </div>
    </div>
  )
}
