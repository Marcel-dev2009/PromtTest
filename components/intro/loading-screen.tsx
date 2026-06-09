/* eslint-disable react-hooks/purity */
"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Sparkles, Code, Globe, Zap, Award, Users, Heart, Crown, Star } from "lucide-react"

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  // Basic state
  const [progress, setProgress] = useState(0)
  const [currentPhase, setCurrentPhase] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [showSkip, setShowSkip] = useState(false)
  const [currentIdentity, setCurrentIdentity] = useState(0)
  const [showIdentity, setShowIdentity] = useState(false)

  // Refs for cleanup
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null)
  const identityTimerRef = useRef<NodeJS.Timeout | null>(null)
  const skipTimerRef = useRef<NodeJS.Timeout | null>(null)
  const completeTimerRef = useRef<NodeJS.Timeout | null>(null)
  // eslint-disable-next-line react-hooks/purity
  const startTimeRef = useRef<number>(Date.now())

  // Track if component is mounted
  const isMounted = useRef(false)

  const phases = [
    { text: "Initializing Innovation...", icon: <Sparkles className="h-6 w-6" /> },
    { text: "Loading Digital Solutions...", icon: <Code className="h-6 w-6" /> },
    { text: "Connecting Global Networks...", icon: <Globe className="h-6 w-6" /> },
    { text: "Powering Transformation...", icon: <Zap className="h-6 w-6" /> },
    { text: "Preparing Excellence...", icon: <Award className="h-6 w-6" /> },
    { text: "Welcome to the Future...", icon: <Users className="h-6 w-6" /> },
  ]

  const identityFacts = [
    { text: "I Love Jesus", icon: <Heart className="h-8 w-8" />, color: "text-red-400" },
    { text: "I am a crowned royal prince", icon: <Crown className="h-8 w-8" />, color: "text-yellow-400" },
    { text: "I am a Son Of God", icon: <Star className="h-8 w-8" />, color: "text-blue-400" },
  ]

  // Initialize loading sequence
  useEffect(() => {
    isMounted.current = true
    startTimeRef.current = Date.now()

    // Show skip button after 2 seconds
    skipTimerRef.current = setTimeout(() => {
      if (isMounted.current) setShowSkip(true)
    }, 2000)

    // Start progress animation
    progressTimerRef.current = setInterval(() => {
      if (!isMounted.current) return

      const elapsed = Date.now() - startTimeRef.current
      const targetProgress = Math.min((elapsed / 5000) * 100, 100) // Complete in 5 seconds

      setProgress((prev) => {
        const newProgress = Math.min(prev + 1, targetProgress)

        // Update phase based on progress
        const phaseIndex = Math.floor((newProgress / 100) * phases.length)
        setCurrentPhase(Math.min(phaseIndex, phases.length - 1))

        // Show identity at 50% progress
        if (newProgress >= 50 && !showIdentity) {
          setShowIdentity(true)
        }

        if (newProgress >= 100) {
          if (progressTimerRef.current) clearInterval(progressTimerRef.current)
          setIsComplete(true)

          completeTimerRef.current = setTimeout(() => {
            if (isMounted.current) onComplete()
          }, 1500)

          return 100
        }

        return newProgress
      })
    }, 50) // Update more frequently for smoother animation

    // Cleanup function
    return () => {
      isMounted.current = false

      if (progressTimerRef.current) clearInterval(progressTimerRef.current)
      if (identityTimerRef.current) clearInterval(identityTimerRef.current)
      if (skipTimerRef.current) clearTimeout(skipTimerRef.current)
      if (completeTimerRef.current) clearTimeout(completeTimerRef.current)
    }
  }, [onComplete, phases.length, showIdentity])

  // Handle identity cycling separately
  useEffect(() => {
    if (!showIdentity) return

    identityTimerRef.current = setInterval(() => {
      if (isMounted.current) {
        setCurrentIdentity((prev) => (prev + 1) % identityFacts.length)
      }
    }, 2500)

    return () => {
      if (identityTimerRef.current) clearInterval(identityTimerRef.current)
    }
  }, [showIdentity, identityFacts.length])

  const handleSkip = () => {
    // Clear all timers
    if (progressTimerRef.current) clearInterval(progressTimerRef.current)
    if (identityTimerRef.current) clearInterval(identityTimerRef.current)
    if (completeTimerRef.current) clearTimeout(completeTimerRef.current)

    setIsComplete(true)
    onComplete() // Call immediately
  }

  // Static particles that don't rely on window
  const staticParticles = Array.from({ length: 20 }).map((_, i) => ({
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 5,
    duration: Math.random() * 5 + 3,
  }))

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-slate-950 via-primary-950 to-slate-950 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-10 animate-pulse" />

        {/* Static Particles */}
        {staticParticles.map((particle, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary-400/60"
            style={{
              top: particle.top,
              left: particle.left,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: 0,
              animation: `fadeInOut ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
            }}
          />
        ))}

        {/* Gradient Orbs */}
        <div
          className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-primary-600/20 blur-[100px] animate-pulse"
          style={{ animationDuration: "4s" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-secondary-600/20 blur-[100px] animate-pulse"
          style={{ animationDuration: "5s", animationDelay: "1s" }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Logo */}
        <div className="mb-8">
          <div className="relative flex justify-center">
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm shadow-2xl animate-glow">
              <Image
                src="/brand/logo-white.png"
                alt="Owoh Rejoice"
                width={2967}
                height={704}
                priority
                className="h-12 w-auto md:h-14"
              />
            </div>

            {/* Rotating Ring */}
            <div className="absolute -inset-4 rounded-full border-2 border-primary-400/30 animate-spin-slow" />

            {/* Pulsing Ring */}
            <div
              className="absolute -inset-6 rounded-full border border-secondary-400/20 animate-pulse"
              style={{ animationDuration: "3s" }}
            />
          </div>
        </div>

        <p className="mb-6 text-lg text-primary-300 md:text-xl">I Breathe Solutions</p>

        {/* Identity Facts Section */}
        {showIdentity && (
          <div className="mb-6">
            <div
              key={currentIdentity}
              className="flex items-center justify-center space-x-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3"
            >
              <div className={identityFacts[currentIdentity].color}>{identityFacts[currentIdentity].icon}</div>
              <span className="text-white font-medium">{identityFacts[currentIdentity].text}</span>
            </div>
          </div>
        )}

        {/* Loading Phase */}
        <div className="mb-8 flex items-center space-x-3">
          <div className="text-primary-400 animate-spin-slow">{phases[currentPhase]?.icon}</div>
          <span className="text-white">{phases[currentPhase]?.text}</span>
        </div>

        {/* Progress Bar */}
        <div className="w-80 max-w-sm">
          <div className="mb-2 flex justify-between text-sm text-primary-300">
            <span>Loading</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-gradient-to-r from-secondary-500 to-primary-500 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Completion Animation */}
        {isComplete && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-4 w-4 rounded-full bg-gradient-to-r from-secondary-500 to-primary-500 animate-expand-fade" />
            <div className="absolute text-xl font-bold text-white animate-fade-in">🚀</div>
          </div>
        )}

        {/* Skip Button */}
        {showSkip && !isComplete && (
          <button
            onClick={handleSkip}
            className="absolute bottom-8 right-8 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm transition-all hover:bg-white/20"
          >
            Skip Intro
          </button>
        )}
      </div>

      {/* CSS for additional animations */}
      <style jsx>{`
        @keyframes fadeInOut {
          0%, 100% { opacity: 0; transform: translateY(0); }
          50% { opacity: 0.8; transform: translateY(-20px); }
        }
      `}</style>
    </div>
  )
}
