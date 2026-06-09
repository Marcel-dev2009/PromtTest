"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { X, Check, ZoomIn, ZoomOut, Move } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ImageCropModalProps {
  imageFile: File
  onCropComplete: (croppedFile: File) => void
  onCancel: () => void
  aspectRatio?: number
}

export default function ImageCropModal({
  imageFile,
  onCropComplete,
  onCancel,
  aspectRatio = 2 / 3,
}: ImageCropModalProps) {
  const [imageSrc, setImageSrc] = useState<string>("")
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [imageLoaded, setImageLoaded] = useState(false)
  
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Load image from file
  useEffect(() => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setImageSrc(result)
    }
    reader.readAsDataURL(imageFile)
  }, [imageFile])

  const handleImageLoad = () => {
    setImageLoaded(true)
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    })
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return

    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.1, 3))
  }

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.1, 0.5))
  }

  const handleCrop = useCallback(async () => {
    if (!canvasRef.current || !imageRef.current || !containerRef.current) return

    const canvas = canvasRef.current
    const image = imageRef.current
    const container = containerRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Get container dimensions
    const containerRect = container.getBoundingClientRect()
    
    // Calculate crop frame dimensions (fixed in center)
    const frameWidth = Math.min(containerRect.width * 0.8, containerRect.height * 0.8 * aspectRatio)
    const frameHeight = frameWidth / aspectRatio
    
    // Crop frame position (centered)
    const frameX = (containerRect.width - frameWidth) / 2
    const frameY = (containerRect.height - frameHeight) / 2

    // Get image dimensions as ACTUALLY displayed (CSS constrains with max-w-full max-h-[60vh])
    // clientWidth/Height gives the rendered size before CSS transforms (scale)
    const displayWidth = image.clientWidth * scale
    const displayHeight = image.clientHeight * scale
    
    // Image position in container (centered + offset from dragging)
    const imageX = (containerRect.width - displayWidth) / 2 + position.x
    const imageY = (containerRect.height - displayHeight) / 2 + position.y

    // Calculate which part of the SOURCE image to crop
    const scaleToNatural = image.naturalWidth / displayWidth
    const sourceX = Math.max(0, (frameX - imageX) * scaleToNatural)
    const sourceY = Math.max(0, (frameY - imageY) * scaleToNatural)
    const sourceWidth = Math.min(frameWidth * scaleToNatural, image.naturalWidth - sourceX)
    const sourceHeight = Math.min(frameHeight * scaleToNatural, image.naturalHeight - sourceY)

    // Cap output to reasonable size (max 1920px on longest side) while preserving aspect
    const maxOutputDim = 1920
    const outputScale = Math.min(1, maxOutputDim / Math.max(sourceWidth, sourceHeight))
    canvas.width = Math.round(sourceWidth * outputScale)
    canvas.height = Math.round(sourceHeight * outputScale)

    // Draw the cropped portion
    ctx.drawImage(
      image,
      sourceX,
      sourceY,
      sourceWidth,
      sourceHeight,
      0,
      0,
      canvas.width,
      canvas.height
    )

    // Convert to blob and call callback
    canvas.toBlob(
      (blob) => {
        if (blob) {
          const croppedFile = new File([blob], imageFile.name, {
            type: imageFile.type,
            lastModified: Date.now(),
          })
          onCropComplete(croppedFile)
        }
      },
      imageFile.type,
      0.95
    )
  }, [scale, position, aspectRatio, imageFile, onCropComplete])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
      <div className="relative w-full max-w-5xl bg-gradient-to-br from-purple-900/90 to-slate-900/90 backdrop-blur-xl rounded-3xl overflow-hidden border-2 border-purple-500/30 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-purple-500/20">
          <div>
            <h2 className="text-2xl font-bold text-white">Crop Your Image</h2>
            <p className="text-purple-300 text-sm">Drag image to reposition • Zoom to adjust size</p>
          </div>
          <button
            onClick={onCancel}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-purple-300 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Crop Area */}
        <div className="p-6">
          <div
            ref={containerRef}
            className="relative w-full overflow-hidden rounded-2xl border-2 border-purple-500/30 bg-slate-900/50"
            style={{ 
              height: '60vh',
              cursor: isDragging ? 'grabbing' : 'grab'
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {imageSrc && (
              <>
                {/* The Image */}
                <div
                  className="absolute top-1/2 left-1/2 select-none pointer-events-none"
                  style={{
                    transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px) scale(${scale})`,
                    transition: isDragging ? 'none' : 'transform 0.1s ease-out',
                  }}
                >
                  <img
                    ref={imageRef}
                    src={imageSrc}
                    alt="Preview"
                    className="max-w-full max-h-[60vh] object-contain"
                    onLoad={handleImageLoad}
                    draggable={false}
                  />
                </div>

                {/* Crop Frame (fixed in center) */}
                {imageLoaded && (
                  <>
                    <div
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-purple-500 shadow-2xl pointer-events-none z-10"
                      style={{
                        width: `min(80%, ${60 * 0.8 * aspectRatio}vh)`,
                        height: `min(${80 / aspectRatio}%, ${60 * 0.8}vh)`,
                        aspectRatio: `${aspectRatio}`,
                      }}
                    >
                      {/* Corner handles */}
                      <div className="absolute -top-2 -left-2 w-4 h-4 bg-purple-500 rounded-full"></div>
                      <div className="absolute -top-2 -right-2 w-4 h-4 bg-purple-500 rounded-full"></div>
                      <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-purple-500 rounded-full"></div>
                      <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-purple-500 rounded-full"></div>
                      
                      {/* Center icon */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-purple-500/80 rounded-full p-2">
                        <Move className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    
                    {/* Dark overlay around crop area */}
                    <div className="absolute inset-0 pointer-events-none z-5">
                      <div className="absolute inset-0 bg-black/60" style={{
                        clipPath: `polygon(
                          0 0, 100% 0, 100% 100%, 0 100%, 0 0,
                          calc(50% - min(40%, ${60 * 0.8 * aspectRatio / 2}vh)) calc(50% - min(${40 / aspectRatio}%, ${60 * 0.8 / 2}vh)),
                          calc(50% + min(40%, ${60 * 0.8 * aspectRatio / 2}vh)) calc(50% - min(${40 / aspectRatio}%, ${60 * 0.8 / 2}vh)),
                          calc(50% + min(40%, ${60 * 0.8 * aspectRatio / 2}vh)) calc(50% + min(${40 / aspectRatio}%, ${60 * 0.8 / 2}vh)),
                          calc(50% - min(40%, ${60 * 0.8 * aspectRatio / 2}vh)) calc(50% + min(${40 / aspectRatio}%, ${60 * 0.8 / 2}vh)),
                          calc(50% - min(40%, ${60 * 0.8 * aspectRatio / 2}vh)) calc(50% - min(${40 / aspectRatio}%, ${60 * 0.8 / 2}vh))
                        )`
                      }} />
                    </div>
                  </>
                )}
              </>
            )}
          </div>
          
          <p className="text-purple-300 text-sm mt-3 text-center flex items-center justify-center gap-2">
            <Move className="w-4 h-4" />
            Click and drag to reposition • Use zoom controls below
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between p-6 border-t border-purple-500/20 bg-purple-900/30">
          <div className="flex items-center gap-4">
            <span className="text-purple-300 text-sm font-medium">Zoom: {scale.toFixed(1)}x</span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleZoomOut}
              className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.05"
              value={scale}
              onChange={(e) => setScale(parseFloat(e.target.value))}
              className="w-40 accent-purple-500"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleZoomIn}
              className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onCancel}
              className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCrop}
              disabled={!imageLoaded}
              className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white disabled:opacity-50"
            >
              <Check className="w-4 h-4 mr-2" />
              Apply Crop
            </Button>
          </div>
        </div>

        {/* Hidden canvas for final crop */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  )
}
