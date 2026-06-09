/* eslint-disable react-hooks/purity */
"use client"

import { useState, useEffect } from "react"
import { Clock, Rocket, Sparkles, ArrowLeft, Bell, Mail } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface ComingSoonProps {
  title?: string
  description?: string
  showNotifyMe?: boolean
  estimatedDate?: string
}

export default function ComingSoon({
  title = "Coming Soon",
  description = "We're working hard to bring you something amazing. Stay tuned!",
  showNotifyMe = false,
  estimatedDate,
}: ComingSoonProps) {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])
  const particles = Array.from({ length: 30 }).map((_, i) => ({
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    duration: Math.random() * 5 + 5,
  }))
  const handleNotifyMe = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you could integrate with your email service
    setIsSubscribed(true)
    setTimeout(() => {
      setEmail("")
      setIsSubscribed(false)
    }, 3000)
  }

  // Animated particles


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-primary-950 to-slate-950 relative overflow-hidden flex items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        
        {/* Floating Particles */}
        {mounted && particles.map((particle, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary-400/40"
            style={{
              top: particle.top,
              left: particle.left,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `float ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
            }}
          />
        ))}

        {/* Gradient Orbs */}
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-primary-600/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-secondary-600/30 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
        {/* Icon */}
        <div className="relative inline-flex mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full blur-2xl opacity-50 animate-pulse" />
          <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-full border-2 border-primary-500/50">
            <Rocket className="w-16 h-16 text-primary-400 animate-bounce" style={{ animationDuration: "3s" }} />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-primary-200 to-white bg-clip-text text-transparent animate-gradient-x">
          {title}
        </h1>

        {/* Description */}
        <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>

        {/* Estimated Date */}
        {estimatedDate && (
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary-500/10 backdrop-blur-sm border border-primary-500/30 rounded-full mb-12">
            <Clock className="w-5 h-5 text-primary-400" />
            <span className="text-primary-300 font-medium">Expected: {estimatedDate}</span>
          </div>
        )}

        {/* Notify Me Form */}
        {showNotifyMe && (
          <div className="max-w-md mx-auto mb-12">
            {!isSubscribed ? (
              <form onSubmit={handleNotifyMe} className="flex gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full pl-12 pr-4 py-4 bg-slate-900/50 border-2 border-slate-700 rounded-xl text-white placeholder:text-slate-500 focus:border-primary-500 focus:outline-none transition-colors"
                  />
                </div>
                <Button
                  type="submit"
                  className="px-6 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 text-white rounded-xl font-semibold transition-all hover:scale-105 flex items-center gap-2"
                >
                  <Bell className="w-5 h-5" />
                  Notify Me
                </Button>
              </form>
            ) : (
              <div className="flex items-center justify-center gap-3 p-4 bg-green-500/20 border border-green-500/50 rounded-xl animate-fade-in">
                <Sparkles className="w-5 h-5 text-green-400" />
                <span className="text-green-300 font-medium">Thanks! We&apos;ll notify you when it&apos;s ready.</span>
              </div>
            )}
          </div>
        )}

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Sparkles, text: "Innovative Features" },
            { icon: Rocket, text: "Lightning Fast" },
            { icon: Clock, text: "Worth the Wait" },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl hover:border-primary-500/50 transition-all hover:scale-105"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <item.icon className="w-8 h-8 text-primary-400 mx-auto mb-3" />
              <p className="text-slate-300 font-medium">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Back Button */}
        <Link href="/">
          <Button
            variant="outline"
            className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-all hover:scale-105 px-6 py-3 rounded-xl"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          25% {
            opacity: 0.8;
          }
          50% {
            transform: translateY(-40px) translateX(20px);
            opacity: 0.6;
          }
          75% {
            opacity: 0.4;
          }
        }

        @keyframes gradient-x {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}
