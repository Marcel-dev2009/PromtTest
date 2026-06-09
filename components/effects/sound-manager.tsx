/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX, Pause, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSiteSettings } from "@/components/context/site-settings"

// Singleton audio element across navigations
let sharedAudio: HTMLAudioElement | null = null
let sharedAudioInitialized = false

export default function SoundManager() {
  const { settings, userMusicEnabled, setUserMusicEnabled } = useSiteSettings()
  const [isMuted, setIsMuted] = useState(!userMusicEnabled)
  const [isPaused, setIsPaused] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [autoplayTried, setAutoplayTried] = useState(false)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)

  // Refs for audio elements
  const audioContextRef = useRef<AudioContext | null>(null)
  const backgroundMusicRef = useRef<HTMLAudioElement | null>(null)

  // Initialize audio context once
  useEffect(() => {
    try {
      if (!audioContextRef.current) {
        const AC = window.AudioContext || (window as any).webkitAudioContext
        if (AC) audioContextRef.current = new AC()
      }
    } catch {}
  }, [])

  // Initialize or update singleton audio when settings change
  useEffect(() => {
    if (!settings || !settings.enable_music) return
    // Create once
    if (!sharedAudioInitialized) {
      sharedAudio = new Audio()
      sharedAudioInitialized = true
      sharedAudio.preload = 'auto'
      backgroundMusicRef.current = sharedAudio
      const handleCanPlay = () => {
        setIsLoaded(true)
        if (userMusicEnabled && settings.music_autoplay && !autoplayTried) {
          setAutoplayTried(true)
          sharedAudio!.play().then(() => {
            setIsMuted(false)
            setIsPaused(false)
            setAutoplayBlocked(false)
          }).catch(() => {
            setIsMuted(true)
            setIsPaused(true)
            setAutoplayBlocked(true)
          })
        }
      }
      sharedAudio.addEventListener('canplaythrough', handleCanPlay, { once: true })
    }
    // Update properties without recreating
    if (sharedAudio) {
      const newSrc = settings.background_music_url || '/sounds/ambient-background.mp3'
      if (sharedAudio.src !== window.location.origin + newSrc) {
        // Change source but do not reset playback position drastically if same file
        const wasPlaying = !sharedAudio.paused
        sharedAudio.src = newSrc
        sharedAudio.load()
        if (wasPlaying && settings.music_autoplay) {
          sharedAudio.play().catch(() => {
            setIsMuted(true)
            setIsPaused(true)
            setAutoplayBlocked(true)
          })
        }
      }
      sharedAudio.loop = settings.music_loop
      sharedAudio.volume = settings.music_volume
      backgroundMusicRef.current = sharedAudio
    }
  }, [settings, autoplayTried, userMusicEnabled])

  // Keep audio state in sync with the shared user preference.
  useEffect(() => {
    if (!backgroundMusicRef.current) return

    const audio = backgroundMusicRef.current

    if (!settings?.enable_music || !userMusicEnabled) {
      audio.pause()
      setIsMuted(true)
      setIsPaused(true)
      setAutoplayBlocked(false)
      return
    }

    if (isLoaded) {
      const resumeAndPlay = async () => {
        try {
          if (audioContextRef.current?.state === "suspended") {
            await audioContextRef.current.resume()
          }
          await audio.play()
          setIsMuted(false)
          setIsPaused(false)
          setAutoplayBlocked(false)
        } catch {
          setIsMuted(true)
          setIsPaused(true)
          setAutoplayBlocked(true)
        }
      }

      resumeAndPlay()
    }
  }, [userMusicEnabled, settings?.enable_music, isLoaded])

  // Attempt play on first user interaction if autoplay was blocked
  useEffect(() => {
    if (!autoplayBlocked || !backgroundMusicRef.current || !userMusicEnabled) return
    const handler = async () => {
      if (backgroundMusicRef.current && isMuted) {
        try {
          await backgroundMusicRef.current.play()
          setIsMuted(false)
          setIsPaused(false)
          setAutoplayBlocked(false)
        } catch {}
      }
    }
    window.addEventListener('click', handler, { once: true })
    window.addEventListener('keydown', handler, { once: true })
    return () => {
      window.removeEventListener('click', handler)
      window.removeEventListener('keydown', handler)
    }
  }, [autoplayBlocked, isMuted])

  // Listen for external settings updates (e.g., toggle component)
  // (Settings updates handled by context)

  // Toggle sound on/off
  const toggleSound = async () => {
    if (!backgroundMusicRef.current || !isLoaded) return

    if (isMuted) {
      try {
        setUserMusicEnabled(true)
        if (audioContextRef.current?.state === "suspended") {
          await audioContextRef.current.resume()
        }
        await backgroundMusicRef.current.play()
        setIsMuted(false)
        setIsPaused(false)
        setAutoplayBlocked(false)
      } catch (error) {
        console.log("Audio play failed:", error)
        setAutoplayBlocked(true)
      }
    } else {
      backgroundMusicRef.current.pause()
      setIsMuted(true)
      setIsPaused(true)
      setUserMusicEnabled(false)
    }
  }

  // Toggle pause/play
  const togglePause = async () => {
    if (!backgroundMusicRef.current || !isLoaded || isMuted) return

    if (isPaused) {
      try {
        await backgroundMusicRef.current.play()
        setIsPaused(false)
      } catch (error) {
        console.log("Audio play failed:", error)
      }
    } else {
      backgroundMusicRef.current.pause()
      setIsPaused(true)
    }
  }

  // Don't render until settings loaded and audio ready
  if (!settings?.enable_music || !isLoaded) return null

  return (
    <div className="fixed bottom-4 left-4 z-50 flex space-x-2">
      <Button
        variant="outline"
        size="icon"
        onClick={toggleSound}
        className="h-10 w-10 rounded-full border-white/20 bg-black/20 text-white backdrop-blur-sm hover:bg-black/40"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </Button>
      {autoplayBlocked && isMuted && (
        <div className="px-3 py-1 text-xs rounded-full bg-black/40 text-white border border-white/20">
          Click to enable audio
        </div>
      )}

      {!isMuted && (
        <Button
          variant="outline"
          size="icon"
          onClick={togglePause}
          className="h-10 w-10 rounded-full border-white/20 bg-black/20 text-white backdrop-blur-sm hover:bg-black/40"
          aria-label={isPaused ? "Play" : "Pause"}
        >
          {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </Button>
      )}
    </div>
  )
}
