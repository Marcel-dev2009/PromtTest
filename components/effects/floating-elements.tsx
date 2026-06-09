/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useState, useEffect } from "react"
import { Code, Lightbulb, Globe, Zap, Star, Award } from "lucide-react"

export default function FloatingElements() {
  const [isClient, setIsClient] = useState(false)

  // First effect - check if we're on client
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Don't render on server
  if (!isClient) return null

  // Static positions that don't rely on window
  const elements = [
    { icon: Code, top: "10%", left: "20%", delay: 0, duration: 30 },
    { icon: Lightbulb, top: "30%", left: "80%", delay: 5, duration: 35 },
    { icon: Globe, top: "70%", left: "15%", delay: 10, duration: 40 },
    { icon: Zap, top: "20%", left: "60%", delay: 15, duration: 32 },
    { icon: Star, top: "80%", left: "70%", delay: 20, duration: 38 },
    { icon: Award, top: "50%", left: "40%", delay: 25, duration: 36 },
  ]

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {elements.map((element, index) => (
        <div
          key={index}
          className="absolute text-primary-500/10"
          style={{
            top: element.top,
            left: element.left,
            animation: `floatElement ${element.duration}s linear ${element.delay}s infinite`,
          }}
        >
          <element.icon className="h-8 w-8" />
        </div>
      ))}

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes floatElement {
          0% { transform: translateY(100vh) rotate(0deg); }
          100% { transform: translateY(-100px) rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
