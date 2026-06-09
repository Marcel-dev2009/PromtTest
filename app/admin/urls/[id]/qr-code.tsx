"use client"

import { useState, useEffect, useRef } from "react"
import { QRCodeSVG } from "qrcode.react"

interface QRCodeGeneratorProps {
  url: string
  slug: string
}

export function QRCodeGenerator({ url, slug }: QRCodeGeneratorProps) {
  const [size, setSize] = useState(200)
  const [bgColor, setBgColor] = useState("#FFFFFF")
  const [fgColor, setFgColor] = useState("#000000")
  const [includeMargin, setIncludeMargin] = useState(true)
  const [logoUrl, setLogoUrl] = useState("")
  const [logoSize, setLogoSize] = useState(50)

  // Create refs for the QR code elements
  const svgRef = useRef<SVGSVGElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const fullUrl = `${url}/${slug}`

  // Effect to render QR code to canvas for PNG download
  useEffect(() => {
    if (!canvasRef.current || !svgRef.current) return

    const canvas = canvasRef.current
    const svg = svgRef.current

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = size
    canvas.height = size

    // Create a temporary image from the SVG
    const img = new Image()
    const svgData = new XMLSerializer().serializeToString(svg)
    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" })
    const url = URL.createObjectURL(svgBlob)

    img.onload = () => {
      ctx.drawImage(img, 0, 0, size, size)
      URL.revokeObjectURL(url)
    }

    img.src = url
  }, [size, bgColor, fgColor, includeMargin, logoUrl, logoSize])

  const downloadQRCode = (format: "svg" | "png") => {
    if (format === "png" && canvasRef.current) {
      // Download as PNG
      const canvas = canvasRef.current
      const dataUrl = canvas.toDataURL("image/png")
      const link = document.createElement("a")
      link.download = `qrcode-${slug}.png`
      link.href = dataUrl
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else if (format === "svg" && svgRef.current) {
      // Download as SVG
      const svg = svgRef.current
      const svgData = new XMLSerializer().serializeToString(svg)
      const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" })
      const svgUrl = URL.createObjectURL(svgBlob)
      const link = document.createElement("a")
      link.download = `qrcode-${slug}.svg`
      link.href = svgUrl
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(svgUrl)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">QR Code Generator</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label htmlFor="size" className="block text-sm font-medium text-gray-700 mb-1">
              Size (px)
            </label>
            <input
              type="range"
              id="size"
              min="100"
              max="400"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-sm text-gray-500 mt-1">{size}px</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="fgColor" className="block text-sm font-medium text-gray-700 mb-1">
                Foreground Color
              </label>
              <div className="flex">
                <input
                  type="color"
                  id="fgColor"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="h-10 w-10 rounded border border-gray-300"
                />
                <input
                  type="text"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="ml-2 flex-1 px-3 py-2 rounded-md border border-gray-300"
                />
              </div>
            </div>

            <div>
              <label htmlFor="bgColor" className="block text-sm font-medium text-gray-700 mb-1">
                Background Color
              </label>
              <div className="flex">
                <input
                  type="color"
                  id="bgColor"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-10 w-10 rounded border border-gray-300"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="ml-2 flex-1 px-3 py-2 rounded-md border border-gray-300"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={includeMargin}
                onChange={(e) => setIncludeMargin(e.target.checked)}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">Include Margin</span>
            </label>
          </div>

          <div>
            <label htmlFor="logoUrl" className="block text-sm font-medium text-gray-700 mb-1">
              Logo URL (optional)
            </label>
            <input
              type="text"
              id="logoUrl"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://example.com/logo.png"
              className="w-full px-3 py-2 rounded-md border border-gray-300"
            />
          </div>

          {logoUrl && (
            <div>
              <label htmlFor="logoSize" className="block text-sm font-medium text-gray-700 mb-1">
                Logo Size (px)
              </label>
              <input
                type="range"
                id="logoSize"
                min="20"
                max={size / 2}
                value={logoSize}
                onChange={(e) => setLogoSize(Number(e.target.value))}
                className="w-full"
              />
              <div className="text-sm text-gray-500 mt-1">{logoSize}px</div>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="bg-white p-4 rounded-lg shadow-inner border border-gray-200">
            {/* Use ref to get direct access to the SVG element */}
            <QRCodeSVG
              ref={svgRef}
              value={fullUrl}
              size={size}
              bgColor={bgColor}
              fgColor={fgColor}
              level="H"
              includeMargin={includeMargin}
              imageSettings={
                logoUrl
                  ? {
                      src: logoUrl,
                      x: undefined,
                      y: undefined,
                      height: logoSize,
                      width: logoSize,
                      excavate: true,
                    }
                  : undefined
              }
            />
            {/* Hidden canvas for PNG export */}
            <canvas ref={canvasRef} style={{ display: "none" }} width={size} height={size} />
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">URL: {fullUrl}</p>
            <div className="flex space-x-4">
              <button
                onClick={() => downloadQRCode("png")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
              >
                Download PNG
              </button>
              <button
                onClick={() => downloadQRCode("svg")}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md"
              >
                Download SVG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
