"use client"

import { Button } from "@/components/ui/button"
import { Volume2, VolumeX } from "lucide-react"
import { useSiteSettings } from "@/components/context/site-settings"

export function MusicToggle() {
  const { settings, userMusicEnabled, setUserMusicEnabled } = useSiteSettings()
  if (!settings) return null

  const globalEnabled = !!settings.enable_music
  if (!globalEnabled) return null

  const effectiveEnabled = globalEnabled && userMusicEnabled

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setUserMusicEnabled(!userMusicEnabled)}
      className="h-10 w-10 rounded-full border-white/10 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10"
      aria-label={effectiveEnabled ? "Mute sound" : "Enable sound"}
    >
      {effectiveEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
    </Button>
  )
}
