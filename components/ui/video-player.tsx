"use client"

import { useEffect, useRef, useState } from "react"
import { X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface VideoPlayerProps {
  videoUrl: string
  title: string
  onClose: () => void
}

export default function VideoPlayer({ videoUrl, title, onClose }: VideoPlayerProps) {
  const [isLoading, setIsLoading] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  // Extract video ID from YouTube URL
  const getYouTubeID = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11 ? match[2] : null
  }

  // Extract video ID from Vimeo URL
  const getVimeoID = (url: string) => {
    const regExp = /vimeo\.com\/([0-9]+)/
    const match = url.match(regExp)
    return match ? match[1] : null
  }

  // Get embed URL based on video platform
  const getEmbedUrl = () => {
    // YouTube
    const youtubeID = getYouTubeID(videoUrl)
    if (youtubeID) {
      return `https://www.youtube.com/embed/${youtubeID}?autoplay=1&rel=0&modestbranding=1`
    }

    // Vimeo
    const vimeoID = getVimeoID(videoUrl)
    if (vimeoID) {
      return `https://player.vimeo.com/video/${vimeoID}?autoplay=1&title=0&byline=0&portrait=0`
    }

    // Default: return the original URL if it's not YouTube or Vimeo
    return videoUrl
  }

  // Handle iframe load event
  const handleIframeLoad = () => {
    setIsLoading(false)
  }

  // Prevent body scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [])

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleEscKey)
    return () => window.removeEventListener("keydown", handleEscKey)
  }, [onClose])

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div ref={containerRef} className="relative w-full max-w-5xl rounded-xl bg-black shadow-2xl">
        {/* Video Header */}
        <div className="flex items-center justify-between p-4">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/10">
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        {/* Video Container */}
        <div className="relative aspect-video w-full">
          {isLoading && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black">
              <Loader2 className="h-8 w-8 animate-spin text-white" />
            </div>
          )}

          <iframe
            src={getEmbedUrl()}
            className="h-full w-full"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            onLoad={handleIframeLoad}
            title={title}
          />
        </div>
      </div>
    </div>
  )
}
