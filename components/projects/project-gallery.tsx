"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"

interface ProjectForGallery {
  title: string
  image_url?: string
  gallery?: { image_url: string }[]
}

interface ProjectGalleryProps {
  project: ProjectForGallery
}

export function ProjectGallery({ project }: ProjectGalleryProps) {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  // Create gallery array with main image and gallery images
  const allImages = [project.image_url, ...((project.gallery || []).map(g => g.image_url))].filter(Boolean) as string[]

  const openGallery = (index: number) => {
    setCurrentImageIndex(index)
    setIsGalleryOpen(true)
  }

  const closeGallery = () => {
    setIsGalleryOpen(false)
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
  }

  // Don't render if no gallery images
  if (allImages.length <= 1) {
    return null
  }

  return (
    <>
      <div className="mt-12">
        <h3 className="mb-6 font-playfair text-xl font-bold text-slate-900">Project Gallery</h3>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {allImages.map((image: string, index: number) => (
            <button
              key={index}
              onClick={() => openGallery(index)}
              className="relative aspect-video overflow-hidden rounded-lg border border-slate-200 transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`${project.title} gallery image ${index + 1}`}
                width={500}
                height={300}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors hover:bg-black/10" />
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Modal */}
      <Dialog open={isGalleryOpen} onOpenChange={setIsGalleryOpen}>
        <DialogContent className="max-w-7xl w-[95vw] h-[90vh] p-0 bg-black/95 border-0">
          <DialogTitle className="sr-only">Project Gallery</DialogTitle>
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={closeGallery}
              className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Navigation buttons */}
            {allImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft className="h-8 w-8" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                >
                  <ChevronRight className="h-8 w-8" />
                </button>
              </>
            )}

            {/* Image */}
            <div className="relative w-full h-full flex items-center justify-center p-8">
              <Image
                src={allImages[currentImageIndex] || "/placeholder.svg"}
                alt={`${project.title} gallery image ${currentImageIndex + 1}`}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Image counter */}
            {allImages.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-black/50 text-white text-sm">
                {currentImageIndex + 1} / {allImages.length}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
} 