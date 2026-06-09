/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useState, useEffect } from "react"
import { Calendar, Clock, Sparkles } from "lucide-react"

interface TTACountdownProps {
  launchDate: Date
}

export default function TTACountdown({ launchDate }: TTACountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)

    const calculateTimeLeft = () => {
      const now = new Date()
      const difference = launchDate.getTime() - now.getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [launchDate])

  if (!isClient) {
    return null
  }

  const timeBlocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-purple-300 text-sm font-medium">Coming Soon</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Countdown to The Tech Advantage</h2>
        <p className="text-purple-200 text-lg flex items-center justify-center gap-2">
          <Calendar className="w-5 h-5" />
          December 8th, 2025
        </p>
      </div>

      {/* Countdown Blocks */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {timeBlocks.map((block, index) => (
          <div key={block.label} className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-cyan-500/30 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-50" />
            <div className="relative bg-purple-900/70 backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-purple-500/30 text-center transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl md:text-6xl font-bold text-white mb-2 tabular-nums">
                {String(block.value).padStart(2, "0")}
              </div>
              <div className="text-purple-300 text-sm md:text-base font-medium uppercase tracking-wider">
                {block.label}
              </div>

              {/* Decorative dots */}
              {index < 3 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 flex-col gap-2 z-10">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                  <div
                    className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Progress indicator */}
      <div className="mt-10 max-w-2xl mx-auto">
        <div className="flex items-center justify-between text-sm text-purple-300 mb-3">
          <span>Progress to Launch</span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            Almost there!
          </span>
        </div>
        <div className="h-3 bg-purple-900/50 rounded-full overflow-hidden border border-purple-500/30">
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 rounded-full transition-all duration-1000 animate-pulse"
            style={{
              width: `${Math.max(5, Math.min(95, 100 - (timeLeft.days / 365) * 100))}%`,
              backgroundSize: "200% 100%",
              animation: "shimmer 2s linear infinite",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  )
}
