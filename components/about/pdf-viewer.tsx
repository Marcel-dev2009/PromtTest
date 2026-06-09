"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Download, ExternalLink, Maximize2, Minimize2, ZoomIn, ZoomOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

// Sample PDF data - in a real implementation, this would be fetched from your CMS
const samplePdf = {
  title: "Owoh Rejoice - Professional CV",
  pages: 3,
  url: "/sample-cv.pdf", // This would be a real PDF URL in production
  thumbnailUrl: "/professional-cv-document.png",
}

export default function PdfViewer() {
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const viewerRef = useRef<HTMLDivElement>(null)

  const handleDownload = () => {
    // Create a temporary link element
    const link = document.createElement("a")
    link.href = samplePdf.url
    link.download = "Owoh_Rejoice_CV.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleZoomIn = () => {
    if (zoom < 2) setZoom(zoom + 0.1)
  }

  const handleZoomOut = () => {
    if (zoom > 0.5) setZoom(zoom - 0.1)
  }

  const handleNextPage = () => {
    if (currentPage < samplePdf.pages) setCurrentPage(currentPage + 1)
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
  useState(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
  })

  return (
    <div className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      {/* PDF Viewer Header */}
      <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-700">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{samplePdf.title}</h3>
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" onClick={handleDownload}>
                  <Download className="h-4 w-4" />
                  <span className="sr-only">Download PDF</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Download PDF</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" asChild>
                  <a href={samplePdf.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">Open in new tab</span>
                  </a>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Open in new tab</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {/* PDF Viewer Content */}
      <div
        ref={viewerRef}
        className="relative flex min-h-[600px] flex-col items-center justify-center overflow-auto bg-slate-100 p-4 dark:bg-slate-800"
      >
        {/* PDF Page */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          style={{ transform: `scale(${zoom})` }}
          className="relative mx-auto aspect-[1/1.414] w-full max-w-[595px] overflow-hidden rounded-md bg-white shadow-lg transition-transform duration-200 ease-in-out dark:bg-slate-50"
        >
          {/* This would be replaced with an actual PDF renderer in production */}
          <img
            src={samplePdf.thumbnailUrl || "/placeholder.svg"}
            alt={`CV page ${currentPage}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-4 right-4 rounded-md bg-slate-800 px-2 py-1 text-xs font-medium text-white opacity-70">
            Page {currentPage} of {samplePdf.pages}
          </div>
        </motion.div>
      </div>

      {/* PDF Viewer Controls */}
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
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleNextPage}
                  disabled={currentPage === samplePdf.pages}
                >
                  <ChevronRight className="h-4 w-4" />
                  <span className="sr-only">Next page</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>Next page</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <span className="mx-2 text-sm text-slate-600 dark:text-slate-400">
            Page {currentPage} of {samplePdf.pages}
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
