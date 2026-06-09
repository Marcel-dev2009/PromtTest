"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import CinematicIntro, { type IntroSettings } from "@/components/intro/cinematic-intro"

interface IntroWrapperProps {
  children: React.ReactNode
}

const FALLBACK_SETTINGS: IntroSettings = {
  enable_intro: true,
  intro_duration: 8,
  name: "Owoh Rejoice",
  tagline: "I Breathe Solutions",
  logo_text: "OR",
  background_video_url: "",
  background_image_url: "",
  profile_image_url: "/brand/avatar-square.png",
  titles: ["Tech Visionary", "Global Changemaker", "Youth Leader"],
  identity_facts: [
    { text: "I Love Jesus", icon: "heart", color: "#ef4444" },
    { text: "I am a Crowned Royal Prince", icon: "crown", color: "#eab308" },
    { text: "I am a Son Of God", icon: "star", color: "#3b82f6" },
  ],
  phases: [
    { text: "Initializing Innovation...", icon: "sparkles" },
    { text: "Architecting Digital Empires...", icon: "code" },
    { text: "Connecting Global Networks...", icon: "globe" },
    { text: "Powering Transformation...", icon: "zap" },
    { text: "Forging Excellence...", icon: "award" },
    { text: "Welcome to the Future...", icon: "rocket" },
  ],
  show_particles: true,
  show_video_background: false,
}

export default function IntroWrapper({ children }: IntroWrapperProps) {
  const [showIntro, setShowIntro] = useState(true)
  const [contentReady, setContentReady] = useState(false)
  const [introSettings, setIntroSettings] = useState<IntroSettings | null>(null)
  const [settingsLoaded, setSettingsLoaded] = useState(false)
  const hasInitialized = useRef(false)

  // Fetch intro settings from API
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/intro-settings")
        const json = await res.json()
        if (json.data) {
          setIntroSettings({ ...FALLBACK_SETTINGS, ...json.data })
        } else {
          setIntroSettings(FALLBACK_SETTINGS)
        }
      } catch {
        setIntroSettings(FALLBACK_SETTINGS)
      } finally {
        setSettingsLoaded(true)
      }
    }
    fetchSettings()
  }, [])

  useEffect(() => {
    if (!settingsLoaded || hasInitialized.current) return
    hasInitialized.current = true

    // Check if intro is disabled
    if (introSettings && !introSettings.enable_intro) {
      setShowIntro(false)
      setContentReady(true)
      return
    }

    // Check session
    try {
      if (sessionStorage.getItem("hasSeenIntro") === "true") {
        setShowIntro(false)
        setContentReady(true)
      }
    } catch {
      // ignore
    }
  }, [settingsLoaded, introSettings])

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem("hasSeenIntro", "true")
    } catch {
      // ignore
    }
    setShowIntro(false)
    setTimeout(() => setContentReady(true), 100)
  }, [])

  // While settings are loading, show nothing (brief flash)
  if (!settingsLoaded) {
    return (
      <div className="fixed inset-0 z-[9999]" style={{ background: "#030014" }} />
    )
  }

  return (
    <>
      {showIntro && introSettings && (
        <CinematicIntro settings={introSettings} onComplete={handleIntroComplete} />
      )}
      <div style={{ display: contentReady ? "block" : "none" }}>{children}</div>
    </>
  )
}
