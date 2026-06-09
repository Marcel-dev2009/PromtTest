"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ImageUploader } from "@/components/ui/image-uploader"
import {
  Heart, Crown, Star, Sparkles, Code, Globe, Zap, Award, Rocket,
  Plus, Trash2, GripVertical, Eye, Save, Loader2, Upload, X, Image as ImageIcon, Video
} from "lucide-react"

const ICON_OPTIONS = [
  { value: "heart", label: "Heart", icon: Heart },
  { value: "crown", label: "Crown", icon: Crown },
  { value: "star", label: "Star", icon: Star },
  { value: "sparkles", label: "Sparkles", icon: Sparkles },
  { value: "code", label: "Code", icon: Code },
  { value: "globe", label: "Globe", icon: Globe },
  { value: "zap", label: "Zap", icon: Zap },
  { value: "award", label: "Award", icon: Award },
  { value: "rocket", label: "Rocket", icon: Rocket },
]

interface IdentityFact {
  text: string
  icon: string
  color: string
}

interface Phase {
  text: string
  icon: string
}

interface IntroSettings {
  enable_intro: boolean
  intro_duration: number
  name: string
  tagline: string
  logo_text: string
  background_video_url: string
  background_video_public_id: string
  background_image_url: string
  background_image_public_id: string
  profile_image_url: string
  profile_image_public_id: string
  titles: string[]
  identity_facts: IdentityFact[]
  phases: Phase[]
  show_particles: boolean
  show_video_background: boolean
}

const DEFAULT_SETTINGS: IntroSettings = {
  enable_intro: true,
  intro_duration: 8,
  name: "Owoh Rejoice",
  tagline: "I Breathe Solutions",
  logo_text: "OR",
  background_video_url: "",
  background_video_public_id: "",
  background_image_url: "",
  background_image_public_id: "",
  profile_image_url: "",
  profile_image_public_id: "",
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

function FloatingSaveBar({ isDirty, saving, onSave }: { isDirty: boolean; saving: boolean; onSave: () => void }) {
  return (
    <div
      className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-300 ease-out ${
        isDirty
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-3 scale-95 opacity-0"
      }`}
    >
      <div className="flex items-center gap-3 rounded-2xl bg-slate-900/95 px-5 py-3 shadow-2xl shadow-black/20 ring-1 ring-white/10 backdrop-blur-md">
        <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
        <p className="text-sm font-medium text-white/80">Unsaved changes</p>
        <button
          onClick={onSave}
          disabled={saving}
          className="ml-1 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:from-primary-600 hover:to-secondary-600 hover:shadow-md disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save Now"}
        </button>
      </div>
    </div>
  )
}

export default function AdminIntroPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [isDirty, setIsDirty] = useState(false)
  const [form, setForm] = useState<IntroSettings>(DEFAULT_SETTINGS)
  const [uploadingVideo, setUploadingVideo] = useState(false)
  const [removingImage, setRemovingImage] = useState<string | null>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/intro-settings")
        const json = await res.json()
        if (json.data) {
          setForm({ ...DEFAULT_SETTINGS, ...json.data })
        }
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const update = <K extends keyof IntroSettings>(key: K, value: IntroSettings[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setIsDirty(true)
  }

  const save = async () => {
    setSaving(true)
    try {
      const res = await fetch("/api/intro-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error("Failed")
      setIsDirty(false)
      alert("Intro settings saved!")
    } catch {
      alert("Failed to save intro settings")
    } finally {
      setSaving(false)
    }
  }

  // --- Identity fact management ---
  const addIdentityFact = () => {
    update("identity_facts", [...form.identity_facts, { text: "", icon: "star", color: "#3b82f6" }])
  }
  const removeIdentityFact = (i: number) => {
    update("identity_facts", form.identity_facts.filter((_, idx) => idx !== i))
  }
  const updateIdentityFact = (i: number, partial: Partial<IdentityFact>) => {
    const updated = [...form.identity_facts]
    updated[i] = { ...updated[i], ...partial }
    update("identity_facts", updated)
  }

  // --- Phase management ---
  const addPhase = () => {
    update("phases", [...form.phases, { text: "", icon: "sparkles" }])
  }
  const removePhase = (i: number) => {
    update("phases", form.phases.filter((_, idx) => idx !== i))
  }
  const updatePhase = (i: number, partial: Partial<Phase>) => {
    const updated = [...form.phases]
    updated[i] = { ...updated[i], ...partial }
    update("phases", updated)
  }

  // --- Title management ---
  const addTitle = () => {
    update("titles", [...form.titles, ""])
  }
  const removeTitle = (i: number) => {
    update("titles", form.titles.filter((_, idx) => idx !== i))
  }
  const updateTitle = (i: number, value: string) => {
    const updated = [...form.titles]
    updated[i] = value
    update("titles", updated)
  }

  const clearIntroSession = () => {
    try {
      sessionStorage.removeItem("hasSeenIntro")
      alert("Intro will show again on next page load")
    } catch {}
  }

  // --- Remove image from Cloudinary + clear URL ---
  const removeMedia = async (
    urlKey: "profile_image_url" | "background_image_url" | "background_video_url",
    pidKey: "profile_image_public_id" | "background_image_public_id" | "background_video_public_id"
  ) => {
    const publicId = form[pidKey]
    setRemovingImage(urlKey)
    try {
      if (publicId) {
        await fetch("/api/cloudinary/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ public_id: publicId }),
        })
      }
    } catch {
      // Even if delete fails, clear the field
    } finally {
      update(urlKey, "")
      update(pidKey, "")
      setRemovingImage(null)
    }
  }

  // --- Upload video to Cloudinary ---
  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingVideo(true)
    try {
      const res = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder: "site/intro" }),
      })
      const { signature, timestamp, apiKey, cloudName } = await res.json()

      const formData = new FormData()
      formData.append("file", file)
      formData.append("api_key", apiKey)
      formData.append("timestamp", String(timestamp))
      formData.append("signature", signature)
      formData.append("folder", "site/intro")
      formData.append("resource_type", "video")

      const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`
      const up = await fetch(uploadUrl, { method: "POST", body: formData })
      const data = await up.json()

      if (data.secure_url) {
        update("background_video_url", data.secure_url)
        update("background_video_public_id", data.public_id)
      }
    } catch (err) {
      console.error("Video upload failed", err)
      alert("Video upload failed. Please try again.")
    } finally {
      setUploadingVideo(false)
      if (videoInputRef.current) videoInputRef.current.value = ""
    }
  }

  if (loading) return <div className="p-8">Loading intro settings...</div>

  return (
    <div className="mx-auto max-w-4xl pb-12">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Intro Animation</h1>
          <p className="text-sm text-gray-500">Manage the cinematic site intro experience</p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={clearIntroSession}>
            <Eye className="mr-2 h-4 w-4" /> Reset Preview
          </Button>
          <Button onClick={save} disabled={saving} className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white">
            {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            {saving ? "Saving..." : "Save Settings"}
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        {/* General Settings */}
        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">General</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <input
                id="enable_intro"
                type="checkbox"
                checked={form.enable_intro}
                onChange={(e) => update("enable_intro", e.target.checked)}
                className="h-4 w-4"
              />
              <label htmlFor="enable_intro" className="text-sm font-medium text-gray-700">
                Enable Intro Animation
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Duration (seconds)</label>
              <input
                type="number"
                min={3}
                max={20}
                value={form.intro_duration}
                onChange={(e) => update("intro_duration", Number(e.target.value))}
                className="mt-1 w-full rounded-md border border-gray-300 p-2 bg-slate-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Display Name</label>
              <input
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 p-2 bg-slate-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Fallback Logo Text</label>
              <input
                maxLength={3}
                value={form.logo_text}
                onChange={(e) => update("logo_text", e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 p-2 bg-slate-100"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Tagline</label>
              <input
                value={form.tagline}
                onChange={(e) => update("tagline", e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 p-2 bg-slate-100"
              />
            </div>
            <div className="flex items-center gap-3">
              <input
                id="show_particles"
                type="checkbox"
                checked={form.show_particles}
                onChange={(e) => update("show_particles", e.target.checked)}
                className="h-4 w-4 "
              />
              <label htmlFor="show_particles" className="text-sm font-medium text-gray-700">
                Show Particle Effects
              </label>
            </div>
            <div className="flex items-center gap-3">
              <input
                id="show_video_background"
                type="checkbox"
                checked={form.show_video_background}
                onChange={(e) => update("show_video_background", e.target.checked)}
                className="h-4 w-4"
              />
              <label htmlFor="show_video_background" className="text-sm font-medium text-gray-700">
                Use Video Background
              </label>
            </div>
          </div>
        </section>

        {/* Media */}
        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-1 text-lg font-semibold">Media</h2>
          <p className="mb-5 text-xs text-gray-400">Images are auto-optimised via Cloudinary (WebP/AVIF, progressive, responsive).</p>
          <div className="space-y-6">

            {/* ── Profile Image ────────────────── */}
            <div className="rounded-md border border-gray-100 bg-gray-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-700">
                <ImageIcon className="h-4 w-4" /> Profile Image
              </div>
              {form.profile_image_url ? (
                <div className="flex items-start gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.profile_image_url}
                    alt="Profile preview"
                    className="h-24 w-24 rounded-full object-cover border-2 border-primary-400 shadow-md"
                  />
                  <div className="flex-1 space-y-2">
                    <p className="text-xs text-gray-500 break-all">{form.profile_image_url.length > 80 ? form.profile_image_url.slice(0, 80) + "..." : form.profile_image_url}</p>
                    {form.profile_image_public_id && (
                      <p className="text-[11px] text-gray-400">Public ID: {form.profile_image_public_id}</p>
                    )}
                    <div className="flex gap-2 pt-1">
                      <ImageUploader
                        value={{ url: form.profile_image_url, public_id: form.profile_image_public_id || "" }}
                        onChange={(img) => {
                          update("profile_image_url", img?.url || "")
                          update("profile_image_public_id", img?.public_id || "")
                        }}
                        folder="site/intro"
                        label="Replace"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="text-red-500 hover:text-red-700 hover:border-red-300"
                        disabled={removingImage === "profile_image_url"}
                        onClick={() => removeMedia("profile_image_url", "profile_image_public_id")}
                      >
                        {removingImage === "profile_image_url" ? (
                          <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                        ) : (
                          <X className="mr-1 h-3 w-3" />
                        )}
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <ImageUploader
                    value={null}
                    onChange={(img) => {
                      update("profile_image_url", img?.url || "")
                      update("profile_image_public_id", img?.public_id || "")
                    }}
                    folder="site/intro"
                    label="Upload Profile Image"
                  />
                  <input
                    className="w-full rounded-md border border-gray-300 p-2 text-sm bg-slate-100"
                    value={form.profile_image_url}
                    onChange={(e) => update("profile_image_url", e.target.value)}
                    placeholder="Or paste image URL"
                  />
                </div>
              )}
            </div>

            {/* ── Background Image ─────────────── */}
            <div className="rounded-md border border-gray-100 bg-gray-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-700">
                <ImageIcon className="h-4 w-4" /> Background Image
              </div>
              {form.background_image_url ? (
                <div className="space-y-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.background_image_url}
                    alt="Background preview"
                    className="h-36 w-full rounded-lg object-cover border border-gray-200 shadow-sm"
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500 break-all max-w-[60%]">{form.background_image_url.length > 60 ? form.background_image_url.slice(0, 60) + "..." : form.background_image_url}</p>
                    <div className="flex gap-2">
                      <ImageUploader
                        value={{ url: form.background_image_url, public_id: form.background_image_public_id || "" }}
                        onChange={(img) => {
                          update("background_image_url", img?.url || "")
                          update("background_image_public_id", img?.public_id || "")
                        }}
                        folder="site/intro"
                        label="Replace"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="text-red-500 hover:text-red-700 hover:border-red-300"
                        disabled={removingImage === "background_image_url"}
                        onClick={() => removeMedia("background_image_url", "background_image_public_id")}
                      >
                        {removingImage === "background_image_url" ? (
                          <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                        ) : (
                          <X className="mr-1 h-3 w-3" />
                        )}
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <ImageUploader
                    value={null}
                    onChange={(img) => {
                      update("background_image_url", img?.url || "")
                      update("background_image_public_id", img?.public_id || "")
                    }}
                    folder="site/intro"
                    label="Upload Background Image"
                  />
                  <input
                    className="w-full rounded-md border border-gray-300 p-2 text-sm bg-slate-100"
                    value={form.background_image_url}
                    onChange={(e) => update("background_image_url", e.target.value)}
                    placeholder="Or paste background image URL"
                  />
                </div>
              )}
            </div>

            {/* ── Background Video ─────────────── */}
            <div className="rounded-md border border-gray-100 bg-gray-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-700">
                <Video className="h-4 w-4" /> Background Video
                <span className="ml-auto rounded bg-gray-200 px-2 py-0.5 text-[10px] text-gray-500 uppercase">Optional</span>
              </div>
              {form.background_video_url ? (
                <div className="space-y-3">
                  <video
                    src={form.background_video_url}
                    className="h-36 w-full rounded-lg object-cover border border-gray-200 bg-black"
                    muted
                    loop
                    playsInline
                    autoPlay
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500 break-all max-w-[60%]">{form.background_video_url.length > 60 ? form.background_video_url.slice(0, 60) + "..." : form.background_video_url}</p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="text-red-500 hover:text-red-700 hover:border-red-300"
                      disabled={removingImage === "background_video_url"}
                      onClick={() => removeMedia("background_video_url", "background_video_public_id")}
                    >
                      {removingImage === "background_video_url" ? (
                        <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                      ) : (
                        <X className="mr-1 h-3 w-3" />
                      )}
                      Remove
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <input
                      ref={videoInputRef}
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime"
                      onChange={handleVideoUpload}
                      disabled={uploadingVideo}
                      className="hidden"
                      id="video-upload-input"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      disabled={uploadingVideo}
                      onClick={() => videoInputRef.current?.click()}
                    >
                      {uploadingVideo ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="mr-2 h-4 w-4" />
                      )}
                      {uploadingVideo ? "Uploading Video..." : "Upload Video"}
                    </Button>
                    <span className="text-xs text-gray-400">MP4, WebM (max ~100MB)</span>
                  </div>
                  <input
                    className="w-full rounded-md border border-gray-300 p-2 text-sm bg-slate-100"
                    value={form.background_video_url}
                    onChange={(e) => update("background_video_url", e.target.value)}
                    placeholder="Or paste Cloudinary / external video URL"
                  />
                  <p className="text-xs text-gray-400">Enable &quot;Use Video Background&quot; in General settings to display the video in the intro.</p>
                </div>
              )}
            </div>

          </div>
        </section>

        {/* Rotating Titles */}
        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Rotating Titles</h2>
            <Button type="button" variant="outline" size="sm" onClick={addTitle}>
              <Plus className="mr-1 h-4 w-4" /> Add Title
            </Button>
          </div>
          <p className="mb-3 text-xs text-gray-500">These titles cycle beneath the name during the intro.</p>
          <div className="space-y-2">
            {form.titles.map((title, i) => (
              <div key={i} className="flex items-center gap-2">
                <GripVertical className="h-4 w-4 text-gray-300" />
                <input
                  className="flex-1 rounded-md border border-gray-300 p-2 text-sm bg-slate-100"
                  value={title}
                  onChange={(e) => updateTitle(i, e.target.value)}
                  placeholder="Enter a title..."
                />
                <Button type="button" variant="ghost" size="sm" onClick={() => removeTitle(i)} disabled={form.titles.length <= 1}>
                  <Trash2 className="h-4 w-4 text-red-400" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Identity Facts */}
        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Identity Facts</h2>
            <Button type="button" variant="outline" size="sm" onClick={addIdentityFact}>
              <Plus className="mr-1 h-4 w-4" /> Add Fact
            </Button>
          </div>
          <p className="mb-3 text-xs text-gray-500">Important personal declarations shown during the intro.</p>
          <div className="space-y-3">
            {form.identity_facts.map((fact, i) => (
              <div key={i} className="flex items-start gap-2 rounded-md border border-gray-100 bg-gray-50 p-3">
                <GripVertical className="mt-2 h-4 w-4 text-gray-300" />
                <div className="flex-1 space-y-2">
                  <input
                    className="w-full rounded-md border border-gray-300 p-2 text-sm bg-slate-100 text-black"
                    value={fact.text}
                    onChange={(e) => updateIdentityFact(i, { text: e.target.value })}
                    placeholder="e.g., I Love Jesus"
                  />
                  <div className="flex gap-2">
                    <select
                      value={fact.icon}
                      onChange={(e) => updateIdentityFact(i, { icon: e.target.value })}
                      className="rounded-md border border-gray-300 p-2 text-sm bg-slate-100 text-black"
                    >
                      {ICON_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={fact.color}
                        onChange={(e) => updateIdentityFact(i, { color: e.target.value })}
                        className=" bg-slate-100 h-9 w-9 cursor-pointer rounded shadow-md"
                      />
                      <span className="text-xs text-gray-400">Color</span>
                    </div>
                  </div>
                </div>
                <Button type="button" variant="ghost" size="sm" onClick={() => removeIdentityFact(i)} disabled={form.identity_facts.length <= 1}>
                  <Trash2 className="h-4 w-4 text-red-400" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Loading Phases */}
        <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Loading Phases</h2>
            <Button type="button" variant="outline" size="sm" onClick={addPhase}>
              <Plus className="mr-1 h-4 w-4" /> Add Phase
            </Button>
          </div>
          <p className="mb-3 text-xs text-gray-500">Sequential messages displayed during the loading progress.</p>
          <div className="space-y-3">
            {form.phases.map((phase, i) => (
              <div key={i} className="flex items-center gap-2">
                <GripVertical className="h-4 w-4 text-gray-300" />
                <select
                  value={phase.icon}
                  onChange={(e) => updatePhase(i, { icon: e.target.value })}
                  className=" bg-slate-100 rounded-md border border-gray-300 p-2 text-sm text-black"
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <input
                  className="flex-1 rounded-md border border-gray-300 p-2 text-sm bg-slate-100"
                  value={phase.text}
                  onChange={(e) => updatePhase(i, { text: e.target.value })}
                  placeholder="Loading phase message..."
                />
                <Button type="button" variant="ghost" size="sm" onClick={() => removePhase(i)} disabled={form.phases.length <= 2}>
                  <Trash2 className="h-4 w-4 text-red-400" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Save */}
        <div className="flex justify-end">
          <Button onClick={save} disabled={saving} className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white px-8">
            {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            {saving ? "Saving..." : "Save All Settings"}
          </Button>
        </div>
      </div>

      <FloatingSaveBar isDirty={isDirty} saving={saving} onSave={save} />
    </div>
  )
}
