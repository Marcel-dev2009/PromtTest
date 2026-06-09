"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

type InstagramPost = {
  id: string
  videoUrl: string
  thumbnail: string
  title: string
  views?: string
}

type TTASettings = {
  launch_date: string | null
  welcome_video_url: string | null
  hero_copy: string | null
  preview_enabled: boolean
  welcome_video_enabled?: boolean
  help_video_url?: string | null
  welcome_mode?: 'video' | 'image'
  hero_image_url?: string | null
  instagram_posts?: InstagramPost[]
}

export default function TTASettingsAdminPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingHeroImage, setUploadingHeroImage] = useState(false)
  const [addingInstagramPost, setAddingInstagramPost] = useState(false)
  const [instagramUrl, setInstagramUrl] = useState("")
  const [form, setForm] = useState<TTASettings>({
    launch_date: "",
    welcome_video_url: "",
    hero_copy: "",
    preview_enabled: false,
    welcome_video_enabled: true,
    help_video_url: "",
    welcome_mode: 'video',
    hero_image_url: "",
    instagram_posts: [],
  })

  const update = (k: keyof TTASettings, v: any) => setForm((s) => ({ ...s, [k]: v }))

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch("/api/tta/settings", { cache: "no-store" })
        const json = await res.json()
        if (json?.data) {
          const d = json.data
          setForm({
            launch_date: d.launch_date || "",
            welcome_video_url: d.welcome_video_url || "",
            hero_copy: d.hero_copy || "",
            preview_enabled: !!d.preview_enabled,
            welcome_video_enabled: d.welcome_video_enabled ?? true,
            help_video_url: d.help_video_url || "",
            welcome_mode: d.welcome_mode || 'video',
            hero_image_url: d.hero_image_url || "",
            instagram_posts: Array.isArray(d.instagram_posts) ? d.instagram_posts : [],
          })
        }
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch("/api/tta/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          // Normalize empty strings to null for nullable fields
          launch_date: form.launch_date ? form.launch_date : null,
          welcome_video_url: form.welcome_video_url ? form.welcome_video_url : null,
          hero_copy: form.hero_copy ? form.hero_copy : null,
          help_video_url: form.help_video_url ? form.help_video_url : null,
          hero_image_url: form.hero_image_url ? form.hero_image_url : null,
          instagram_posts: form.instagram_posts || [],
        }),
      })
      if (!res.ok) throw new Error("Failed to save")
      alert("Settings saved successfully!")
    } catch (e) {
      alert("Failed to save TTA settings")
    } finally {
      setSaving(false)
    }
  }

  const uploadHeroImage = async (file: File) => {
    setUploadingHeroImage(true)
    try {
      // Get Cloudinary signature
      const signRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder: "tta/hero" }),
      })
      const { signature, timestamp, apiKey, cloudName } = await signRes.json()

      // Upload to Cloudinary
      const formData = new FormData()
      formData.append("file", file)
      formData.append("api_key", apiKey)
      formData.append("timestamp", String(timestamp))
      formData.append("signature", signature)
      formData.append("folder", "tta/hero")

      const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, {
        method: "POST",
        body: formData,
      })
      const data = await uploadRes.json()
      update("hero_image_url", data.secure_url)
    } catch (e) {
      alert("Failed to upload hero image")
    } finally {
      setUploadingHeroImage(false)
    }
  }

  const addInstagramPost = async () => {
    if (!instagramUrl.trim()) return
    setAddingInstagramPost(true)
    try {
      const res = await fetch("/api/tta/instagram-meta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: instagramUrl }),
      })
      const json = await res.json()
      if (json?.data) {
        const newPost: InstagramPost = {
          id: `ig_${Date.now()}`,
          videoUrl: json.data.videoUrl,
          thumbnail: json.data.thumbnail,
          title: json.data.title,
        }
        update("instagram_posts", [...(form.instagram_posts || []), newPost])
        setInstagramUrl("")
      }
    } catch (e) {
      alert("Failed to fetch Instagram post metadata")
    } finally {
      setAddingInstagramPost(false)
    }
  }

  const removeInstagramPost = (id: string) => {
    update("instagram_posts", (form.instagram_posts || []).filter(p => p.id !== id))
  }

  if (loading) return <div>Loading…</div>

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold">TTA Settings</h1>
      <form onSubmit={submit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Launch Date (ISO)</label>
          <input
            className="mt-1 w-full rounded-md border border-gray-300 p-2"
            placeholder="2025-12-08T09:00:00.000Z"
            value={form.launch_date || ""}
            onChange={(e) => update("launch_date", e.target.value)}
          />
          <p className="mt-1 text-xs text-gray-500">Used by countdown and live stage sync.</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Welcome Video URL (optional)</label>
          <input
            className="mt-1 w-full rounded-md border border-gray-300 p-2"
            placeholder="https://res.cloudinary.com/... or https://youtube.com/embed/..."
            value={form.welcome_video_url || ""}
            onChange={(e) => update("welcome_video_url", e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">How It Works Video URL (optional)</label>
          <input
            className="mt-1 w-full rounded-md border border-gray-300 p-2"
            placeholder="https://res.cloudinary.com/... or https://youtube.com/embed/..."
            value={form.help_video_url || ""}
            onChange={(e) => update("help_video_url", e.target.value)}
          />
          <p className="mt-1 text-xs text-gray-500">Controls the video shown by the form’s “How it works” button.</p>
        </div>

        <div className="flex items-center gap-2">
          <input
            id="welcome_video_enabled"
            type="checkbox"
            checked={form.welcome_video_enabled ?? true}
            onChange={(e) => update("welcome_video_enabled", e.target.checked)}
          />
          <label htmlFor="welcome_video_enabled" className="text-sm text-gray-700">
            Enable Welcome Video
          </label>
        </div>

        <div className="flex items-center gap-2">
          <input
            id="preview_enabled"
            type="checkbox"
            checked={!!form.preview_enabled}
            onChange={(e) => update("preview_enabled", e.target.checked)}
          />
          <label htmlFor="preview_enabled" className="text-sm text-gray-700">
            Enable Prelaunch Preview (Show courses/partners)
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Hero Copy (optional)</label>
          <textarea
            className="mt-1 w-full rounded-md border border-gray-300 p-2"
            rows={3}
            value={form.hero_copy || ""}
            onChange={(e) => update("hero_copy", e.target.value)}
          />
        </div>

        <Button type="submit" disabled={saving} className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white">
          {saving ? "Saving…" : "Save Settings"}
        </Button>
      </form>
    </div>
  )
}
