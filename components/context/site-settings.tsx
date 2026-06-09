"use client"

import React, { createContext, useContext, useEffect, useState, useCallback } from "react"

interface SiteSettings {
  background_music_url: string | null
  music_volume: number
  music_autoplay: boolean
  music_loop: boolean
  enable_music: boolean
}

interface SiteSettingsContextValue {
  settings: SiteSettings | null
  refresh: () => Promise<void>
  updateLocal: (partial: Partial<SiteSettings>) => void
  userMusicEnabled: boolean
  setUserMusicEnabled: (enabled: boolean) => void
}

const SiteSettingsContext = createContext<SiteSettingsContextValue | undefined>(undefined)

async function fetchSettings(): Promise<SiteSettings | null> {
  try {
    const res = await fetch('/api/settings')
    const json = await res.json()
    if (json.data) {
      return {
        background_music_url: json.data.background_music_url,
        music_volume: json.data.music_volume ?? 0.05,
        music_autoplay: json.data.music_autoplay ?? true,
        music_loop: json.data.music_loop ?? true,
        enable_music: json.data.enable_music ?? true,
      }
    }
  } catch {
    // swallow
  }
  return null
}

export function SiteSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [userMusicEnabled, setUserMusicEnabledState] = useState(() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem("userMusicEnabled") : null
      if (raw === null) return true
      return raw === "true"
    } catch {
      return true
    }
  })

  const refresh = useCallback(async () => {
    const data = await fetchSettings()
    if (data) setSettings(data)
  }, [])

  // Initial load
  useEffect(() => {
    let cancelled = false
    fetchSettings().then((data) => {
      if (!cancelled && data) setSettings(data)
    })
    return () => { cancelled = true }
  }, [])

  // Re‑fetch when admin updates settings
  useEffect(() => {
    const handler = () => {
      fetchSettings().then((data) => {
        if (data) setSettings(data)
      })
    }
    window.addEventListener('siteSettingsUpdated', handler)
    return () => window.removeEventListener('siteSettingsUpdated', handler)
  }, [])

  const updateLocal = (partial: Partial<SiteSettings>) => {
    setSettings(prev => prev ? { ...prev, ...partial } : prev)
  }

  const setUserMusicEnabled = (enabled: boolean) => {
    setUserMusicEnabledState(enabled)
    try {
      localStorage.setItem("userMusicEnabled", enabled ? "true" : "false")
    } catch {
      // ignore
    }
  }

  return (
    <SiteSettingsContext.Provider value={{ settings, refresh, updateLocal, userMusicEnabled, setUserMusicEnabled }}>
      {children}
    </SiteSettingsContext.Provider>
  )
}

export function useSiteSettings() {
  const ctx = useContext(SiteSettingsContext)
  if (!ctx) throw new Error('useSiteSettings must be used within SiteSettingsProvider')
  return ctx
}
