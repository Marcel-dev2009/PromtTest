/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useEffect, useRef, useState } from "react"

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isClient, setIsClient] = useState(false)
  const requestRef = useRef<number | undefined>(undefined)
  const particlesRef = useRef<any[]>([])

  // First effect - check if we're on client
  useEffect(() => {
    setIsClient(true)
  }, [])

  // Main effect - initialize canvas after client mount
  useEffect(() => {
    if (!isClient) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    // Create particles
    const createParticles = () => {
      const particles = []
      const particleCount = Math.min(50, Math.floor((window.innerWidth * window.innerHeight) / 20000))

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.3 + 0.1,
          color: Math.random() > 0.5 ? "#3b82f6" : "#8b5cf6",
        })
      }

      particlesRef.current = particles
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((particle) => {
        // Update position
        particle.x += particle.vx
        particle.y += particle.vy

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        // Draw particle
        ctx.save()
        ctx.globalAlpha = particle.opacity
        ctx.fillStyle = particle.color
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      requestRef.current = requestAnimationFrame(animate)
    }

    // Initialize
    setCanvasDimensions()
    createParticles()
    requestRef.current = requestAnimationFrame(animate)

    // Handle window resize
    const handleResize = () => {
      setCanvasDimensions()
      createParticles()
    }

    window.addEventListener("resize", handleResize)

    // Cleanup
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current)
      }
      window.removeEventListener("resize", handleResize)
    }
  }, [isClient])

  // Don't render on server
  if (!isClient) return null

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-30"
      style={{ background: "transparent" }}
    />
  )
}
