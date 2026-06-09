"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Heart, Crown, Star } from "lucide-react"

export default function SimpleLoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [identityIndex, setIdentityIndex] = useState(0)
  const [showIdentity, setShowIdentity] = useState(false)

  const identities = [
    { text: "I Love Jesus", icon: <Heart className="h-6 w-6" />, color: "text-red-500" },
    { text: "I am a crowned royal prince", icon: <Crown className="h-6 w-6" />, color: "text-yellow-500" },
    { text: "I am a Son Of God", icon: <Star className="h-6 w-6" />, color: "text-blue-500" },
  ]

  useEffect(() => {
    // Start progress
    const startTime = Date.now()
    const duration = 5000 // 5 seconds total loading time

    // Use requestAnimationFrame for smooth animation
    let animationFrame: number

    const updateProgress = () => {
      const elapsed = Date.now() - startTime
      const newProgress = Math.min(100, (elapsed / duration) * 100)

      setProgress(newProgress)

      // Show identity at 30%
      if (newProgress > 30 && !showIdentity) {
        setShowIdentity(true)
      }

      // Complete at 100%
      if (newProgress >= 100) {
        onComplete()
        return
      }

      animationFrame = requestAnimationFrame(updateProgress)
    }

    animationFrame = requestAnimationFrame(updateProgress)

    // Cycle through identities
    const identityInterval = setInterval(() => {
      setIdentityIndex((prev) => (prev + 1) % identities.length)
    }, 2000)

    // Skip button timer
    const skipTimer = setTimeout(() => {
      const skipButton = document.getElementById("skip-button")
      if (skipButton) skipButton.style.opacity = "1"
    }, 1500)

    return () => {
      cancelAnimationFrame(animationFrame)
      clearInterval(identityInterval)
      clearTimeout(skipTimer)
    }
  }, [onComplete, identities.length])

  return (
    <div className="fixed inset-0 z-[9999] bg-gradient-to-br from-slate-950 to-slate-900 flex flex-col items-center justify-center">
      {/* Logo */}
      <div className="relative mb-8">
        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm shadow-lg shadow-blue-500/20">
          <Image
            src="/brand/logo-white.png"
            alt="Owoh Rejoice"
            width={2967}
            height={704}
            priority
            className="h-12 w-auto"
          />
        </div>
        <div
          className="absolute -inset-3 border-2 border-blue-500/30 rounded-full animate-spin"
          style={{ animationDuration: "8s" }}
        />
      </div>

      <p className="text-blue-300 mb-8">I Breathe Solutions</p>

      {/* Identity */}
      {showIdentity && (
        <div className="mb-8 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg flex items-center space-x-3">
          <span className={identities[identityIndex].color}>{identities[identityIndex].icon}</span>
          <span className="text-white">{identities[identityIndex].text}</span>
        </div>
      )}

      {/* Progress */}
      <div className="w-80 mb-8">
        <div className="flex justify-between text-sm text-blue-300 mb-2">
          <span>Loading</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Skip button */}
      <button
        id="skip-button"
        onClick={onComplete}
        className="absolute bottom-8 right-8 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm transition-all"
        style={{ opacity: 0, transition: "opacity 0.5s ease" }}
      >
        Skip Intro
      </button>
    </div>
  )
}
