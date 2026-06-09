/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useEffect, useRef, useState } from 'react'
import TTACourseList from '@/components/tta/tta-course-list'
import TTAPartnerLogos from '@/components/tta/tta-partner-logos'
import { Button } from '@/components/ui/button'
import { Sparkles, Users, Heart } from 'lucide-react'

interface Props {
  launchDate?: Date | null
  showCourses: boolean
  welcomeVideoUrl?: string
}

export default function TTALiveStage({ launchDate, showCourses, welcomeVideoUrl }: Props) {
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0)
  const [viewerCount, setViewerCount] = useState<number>(0)
  const [cheerCount, setCheerCount] = useState<number>(0)
  const [reveal, setReveal] = useState<boolean>(showCourses)
  const [connecting, setConnecting] = useState(true)
  const spotlightRef = useRef<HTMLDivElement>(null)
  const [lastCheerAt, setLastCheerAt] = useState<number>(0)

  useEffect(() => {
    // Fallback local countdown while connecting
    let localInterval: any
    if (launchDate) {
      localInterval = setInterval(() => {
        const diff = Math.max(0, Math.floor((launchDate.getTime() - Date.now()) / 1000))
        setSecondsRemaining(diff)
      }, 1000)
    }
    const es = new EventSource('/api/tta/events')
    es.onmessage = (e) => {
      // default messages (not used, we rely on named events)
    }
    es.addEventListener('stats', (e: MessageEvent) => {
      try {
        const data = JSON.parse(e.data)
        setViewerCount(data.viewerCount)
        setCheerCount(data.cheerCount)
        setSecondsRemaining(data.secondsRemaining)
        if (data.reveal) setReveal(true)
        setConnecting(false)
      } catch {}
    })
    es.onerror = () => {
      setConnecting(false)
    }
    return () => {
      clearInterval(localInterval)
      es.close()
    }
  }, [launchDate])

  // Spotlight effect
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!spotlightRef.current) return
      const x = e.clientX
      const y = e.clientY
      spotlightRef.current.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.08), transparent 60%)`
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  const cheer = async () => {
    const now = Date.now()
    if (now - lastCheerAt < 2000) return // simple throttle
    setLastCheerAt(now)
    try {
      await fetch('/api/tta/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'cheer' }) })
    } catch {}
  }

  const formatTime = (secs: number) => {
    const d = Math.floor(secs / 86400)
    const h = Math.floor((secs % 86400) / 3600)
    const m = Math.floor((secs % 3600) / 60)
    const s = secs % 60
    if (d > 0) return `${d}d ${h}h ${m}m ${s}s`
    if (h > 0) return `${h}h ${m}m ${s}s`
    return `${m}m ${s}s`
  }

  return (
    <div className="relative">
      <div ref={spotlightRef} className="pointer-events-none fixed inset-0 z-10 transition-all" />

      {/* Top Stats Bar */}
      <div className="fixed top-24 right-6 z-40 flex flex-col items-end gap-2">
        <div className="rounded-full bg-purple-900/70 backdrop-blur-sm border border-purple-500/40 px-4 py-2 text-sm text-purple-200 flex items-center gap-2">
          <Users className="w-4 h-4" /> Audience: <span className="text-white font-semibold">{viewerCount}</span>
        </div>
        <div className="rounded-full bg-purple-900/70 backdrop-blur-sm border border-purple-500/40 px-4 py-2 text-sm text-purple-200 flex items-center gap-2">
          <Heart className="w-4 h-4" /> Cheers: <span className="text-white font-semibold">{cheerCount}</span>
        </div>
      </div>

      {/* Pre-Reveal Countdown */}
      {!reveal && (
        <div className="min-h-screen flex flex-col items-center justify-center text-center">
          <div className="mb-8 flex items-center justify-center">
            <Sparkles className="w-12 h-12 text-purple-400 animate-pulse" />
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Launching In
          </h1>
          <div className="text-4xl md:text-5xl font-mono text-cyan-400 mb-8">
            {formatTime(secondsRemaining)}
          </div>
          <p className="text-purple-200 max-w-xl mx-auto mb-10">
            Get ready! The curated course portal will unlock automatically for everyone when the countdown hits zero.
          </p>
          <div className="flex gap-4">
            <Button onClick={cheer} variant="outline" className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20">
              <Heart className="w-4 h-4 mr-2" /> Send Cheer
            </Button>
            <div className="rounded-full bg-purple-800/40 px-4 py-2 text-sm text-purple-300">
              {connecting ? 'Syncing…' : 'Synced'}
            </div>
          </div>
        </div>
      )}

      {/* Reveal: Course List + Partners */}
      {reveal && (
        <div className="pt-32">
          <TTACourseList stageMode reveal={true} />
          <TTAPartnerLogos />
        </div>
      )}
    </div>
  )
}
