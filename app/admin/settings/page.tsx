"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { AudioUploader, UploadedAudio } from "@/components/ui/audio-uploader"

interface SettingsForm {
  site_title: string
  tagline: string
  background_music_url: string
  background_music_public_id: string
  music_volume: number
  music_autoplay: boolean
  music_loop: boolean
  enable_music: boolean
}

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState<SettingsForm>({
    site_title: "",
    tagline: "",
    background_music_url: "",
    background_music_public_id: "",
    music_volume: 0.05,
    music_autoplay: true,
    music_loop: true,
    enable_music: true,
  })
  const [audio, setAudio] = useState<UploadedAudio | null>(null)
  const [overwriteExisting, setOverwriteExisting] = useState(true)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPreviewing, setIsPreviewing] = useState(false)

  const update = <K extends keyof SettingsForm>(k: K, v: SettingsForm[K]) => setForm(s => ({ ...s, [k]: v }))

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/settings")
        const json = await res.json()
        if (json.data) {
          update("site_title", json.data.site_title || "")
          update("tagline", json.data.tagline || "")
          update("background_music_url", json.data.background_music_url || "")
          update("background_music_public_id", json.data.background_music_public_id || "")
          update("music_volume", json.data.music_volume ?? 0.05)
          update("music_autoplay", json.data.music_autoplay ?? true)
          update("music_loop", json.data.music_loop ?? true)
          update("enable_music", json.data.enable_music ?? true)

          if (json.data.background_music_url) {
            setAudio({
              url: json.data.background_music_url,
              public_id: json.data.background_music_public_id || "",
            })
          }
        }
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          background_music_url: audio?.url || form.background_music_url,
          background_music_public_id: audio?.public_id || form.background_music_public_id,
        }),
      })
      if (!res.ok) throw new Error("Failed")
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("siteSettingsUpdated"))
      }
    } catch {
      alert("Failed to save settings")
    } finally {
      setSaving(false)
    }
  }

  const clearAudio = () => {
    setAudio(null)
    update("background_music_url", "")
    update("background_music_public_id", "")
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setIsPreviewing(false)
  }

  // Initialize / update preview audio source on audio or url change
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
    }
    const src = audio?.url || form.background_music_url
    if (src && audioRef.current.src !== src) {
      audioRef.current.src = src
      audioRef.current.loop = form.music_loop
      audioRef.current.volume = form.music_volume
      if (isPreviewing) {
        audioRef.current.play().catch(()=>{})
      }
    }
  }, [audio, form.background_music_url, form.music_loop, form.music_volume, isPreviewing])

  // Sync volume & loop live while previewing
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = form.music_volume
      audioRef.current.loop = form.music_loop
    }
  }, [form.music_volume, form.music_loop])

  const togglePreview = async () => {
    if (!audioRef.current) return
    if (!isPreviewing) {
      try {
        await audioRef.current.play()
        setIsPreviewing(true)
      } catch {}
    } else {
      audioRef.current.pause()
      setIsPreviewing(false)
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold">Site Settings</h1>
      <form onSubmit={submit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Site Title</label>
          <input className="mt-1 w-full rounded-md border border-gray-300 p-2 text-black bg-slate-100" value={form.site_title} onChange={e => update("site_title", e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Tagline</label>
            <input className="mt-1 w-full rounded-md border border-gray-300 p-2 text-black bg-slate-100" value={form.tagline} onChange={e => update("tagline", e.target.value)} />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Background Music</label>
          <AudioUploader
            value={audio}
            onChange={(next) => {
              setAudio(next)
              update("background_music_url", next?.url || "")
              update("background_music_public_id", next?.public_id || "")
            }}
            folder="site-audio"
            overwrite={overwriteExisting}
            overwritePublicId={form.background_music_public_id || null}
          />
          <input className="mt-1 w-full rounded-md border border-gray-300 p-2 bg-slate-100 text-100" value={form.background_music_url} onChange={e => update("background_music_url", e.target.value)} placeholder="Or paste an external URL" />
          <div className="flex items-center gap-2">
            <input
              id="overwrite_audio"
              type="checkbox"
              checked={overwriteExisting}
              onChange={(e) => setOverwriteExisting(e.target.checked)}
            />
            <label htmlFor="overwrite_audio" className="text-xs text-gray-600">
              Overwrite existing Cloudinary asset (keeps the same Public ID)
            </label>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <Button type="button" variant="outline" onClick={togglePreview} className="h-9">
              {isPreviewing ? "Pause Preview" : "Play Preview"}
            </Button>
            <span className="text-xs text-gray-500">Preview plays unsaved source & settings</span>
            <Button type="button" variant="outline" onClick={clearAudio} className="h-9">
              Clear
            </Button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">Volume ({(form.music_volume*100).toFixed(0)}%)</label>
            <input type="range" min={0} max={1} step={0.01} value={form.music_volume} onChange={e => update("music_volume", Number(e.target.value))} className="mt-1 w-full" />
          </div>
          <div className="flex items-end gap-2">
            <input id="autoplay" type="checkbox" checked={form.music_autoplay} onChange={e => update("music_autoplay", e.target.checked)} />
            <label htmlFor="autoplay" className="text-sm text-gray-700">Autoplay</label>
          </div>
          <div className="flex items-end gap-2">
            <input id="loop" type="checkbox" checked={form.music_loop} onChange={e => update("music_loop", e.target.checked)} />
            <label htmlFor="loop" className="text-sm text-gray-700">Loop</label>
          </div>
          <div className="flex items-end gap-2">
            <input id="enable_music" type="checkbox" checked={form.enable_music} onChange={e => update("enable_music", e.target.checked)} />
            <label htmlFor="enable_music" className="text-sm text-gray-700">Enable Music</label>
          </div>
        </div>
        <div>
          <Button type="submit" disabled={saving} className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white">
            {saving ? "Saving..." : "Save Settings"}
          </Button>
        </div>
      </form>
    </div>
  )
}
