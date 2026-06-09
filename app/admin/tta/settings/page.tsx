"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/components/ui/use-toast"
import { Upload, Plus, X, Video, Image as ImageIcon, Sparkles, Link as LinkIcon, Instagram, Facebook, FileText, Tv, Globe, Youtube, Linkedin, Calendar as CalendarIcon, Clock } from "lucide-react"
import ImageCropModal from "@/components/admin/image-crop-modal"
import { getVideoThumbnailUrl } from "@/lib/tta-video"

type MediaType = 'instagram' | 'facebook' | 'medium' | 'tv' | 'youtube' | 'twitter' | 'linkedin' | 'blog' | 'gallery' | 'social' | 'other'

type FeaturedMedia = {
  id: string
  type: MediaType
  title: string
  url: string
  thumbnail: string
  description?: string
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
  featured_media?: FeaturedMedia[]
}

export default function TTASettingsAdminPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingHeroImage, setUploadingHeroImage] = useState(false)
  const [uploadingMediaThumbnail, setUploadingMediaThumbnail] = useState(false)
  const [showAddMediaModal, setShowAddMediaModal] = useState(false)
  const [cropModalOpen, setCropModalOpen] = useState(false)
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null)
  const [pendingMediaThumbnail, setPendingMediaThumbnail] = useState<File | null>(null)
  const [customThumbnailSet, setCustomThumbnailSet] = useState(false)
  const [newMedia, setNewMedia] = useState<Partial<FeaturedMedia>>({
    type: 'instagram',
    title: '',
    url: '',
    thumbnail: '',
    description: '',
  })
  const [form, setForm] = useState<TTASettings>({
    launch_date: "",
    welcome_video_url: "",
    hero_copy: "",
    preview_enabled: false,
    welcome_video_enabled: true,
    help_video_url: "",
    welcome_mode: 'video',
    hero_image_url: "",
    featured_media: [],
  })

  const { toast } = useToast()

  const update = (k: keyof TTASettings, v: TTASettings[keyof TTASettings]) => setForm((s) => ({ ...s, [k]: v }))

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
            hero_image_url: d.hero_image_url || '',
            featured_media: Array.isArray(d.featured_media) ? d.featured_media : [],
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
          launch_date: form.launch_date ? form.launch_date : null,
          welcome_video_url: form.welcome_video_url ? form.welcome_video_url : null,
          hero_copy: form.hero_copy ? form.hero_copy : null,
          help_video_url: form.help_video_url ? form.help_video_url : null,
          hero_image_url: form.hero_image_url ? form.hero_image_url : null,
          featured_media: form.featured_media || [],
        }),
      })
      if (!res.ok) throw new Error("Failed to save")
      toast({ title: "Settings saved", description: "TTA settings updated successfully." })
    } catch (e) {
      toast({ title: "Error", description: "Failed to save TTA settings.", variant: "destructive" })
    } finally {
      setSaving(false)
    }
  }

  const uploadHeroImage = async (file: File) => {
    setUploadingHeroImage(true)
    try {
      // Validate file size (20MB max)
      if (file.size > 20 * 1024 * 1024) {
        toast({ title: "File too large", description: "File size must be less than 20MB.", variant: "destructive" })
        return
      }

      // Eager transformations - use c_limit to preserve exact crop, no additional cropping
      // c_limit scales down if needed but never crops or distorts
      const eagerTransforms = "w_640,c_limit,q_auto:best,f_auto|w_1024,c_limit,q_auto:best,f_auto|w_1920,c_limit,q_auto:best,f_auto|w_2560,c_limit,q_auto:best,f_auto"

      const signRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          folder: "tta/hero",
          eager: eagerTransforms,
        }),
      })
      const { signature, timestamp, apiKey, cloudName } = await signRes.json()

      const formData = new FormData()
      formData.append("file", file)
      formData.append("api_key", apiKey)
      formData.append("timestamp", String(timestamp))
      formData.append("signature", signature)
      formData.append("folder", "tta/hero")
      
      // Quality and format optimization
      formData.append("quality", "auto:best")
      formData.append("fetch_format", "auto")
      
      // Add eager transformations
      formData.append("eager", eagerTransforms)

      const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: formData,
      })
      const data = await uploadRes.json()
      
      if (data.error) {
        throw new Error(data.error.message)
      }
      
      update("hero_image_url", data.secure_url)
      toast({ title: "Hero image uploaded", description: "Your cropped image will be preserved across all devices." })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Unknown error"
      toast({ title: "Upload failed", description: msg, variant: "destructive" })
    } finally {
      setUploadingHeroImage(false)
    }
  }

  const handleImageFileSelect = (file: File) => {
    setPendingImageFile(file)
    setCropModalOpen(true)
  }

  const handleCropComplete = (croppedFile: File) => {
    setCropModalOpen(false)
    setPendingImageFile(null)
    uploadHeroImage(croppedFile)
  }

  const uploadMediaThumbnail = async (file: File) => {
    setUploadingMediaThumbnail(true)
    try {
      if (file.size > 10 * 1024 * 1024) {
        toast({ title: "File too large", description: "Thumbnail must be less than 10MB.", variant: "destructive" })
        return null
      }

      const signRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder: "tta/media-thumbnails" }),
      })
      const { signature, timestamp, apiKey, cloudName } = await signRes.json()

      const formData = new FormData()
      formData.append("file", file)
      formData.append("api_key", apiKey)
      formData.append("timestamp", String(timestamp))
      formData.append("signature", signature)
      formData.append("folder", "tta/media-thumbnails")
      formData.append("quality", "auto:best")
      formData.append("fetch_format", "auto")

      const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: formData,
      })
      const data = await uploadRes.json()
      
      if (data.error) throw new Error(data.error.message)
      
      return data.secure_url
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Unknown error"
      toast({ title: "Upload failed", description: msg, variant: "destructive" })
      return null
    } finally {
      setUploadingMediaThumbnail(false)
    }
  }

  const handleAddMedia = async () => {
    if (!newMedia.title || !newMedia.url) {
      toast({ title: "Missing fields", description: "Please fill in title and URL.", variant: "destructive" })
      return
    }

    const resolvedThumbnail = newMedia.thumbnail || getVideoThumbnailUrl(newMedia.url) || "/placeholder.svg"

    const media: FeaturedMedia = {
      id: `media_${Date.now()}`,
      type: newMedia.type as MediaType,
      title: newMedia.title,
      url: newMedia.url,
      thumbnail: resolvedThumbnail,
      description: newMedia.description || '',
    }

    update("featured_media", [...(form.featured_media || []), media])
    setShowAddMediaModal(false)
    setNewMedia({
      type: 'instagram',
      title: '',
      url: '',
      thumbnail: '',
      description: '',
    })
    setCustomThumbnailSet(false)
  }

  const removeMedia = (id: string) => {
    update("featured_media", (form.featured_media || []).filter(m => m.id !== id))
  }

  const getMediaIcon = (type: MediaType) => {
    switch (type) {
      case 'instagram': return Instagram
      case 'facebook': return Facebook
      case 'medium': return FileText
      case 'tv': return Tv
      case 'youtube': return Youtube
      case 'twitter': return LinkIcon
      case 'linkedin': return Linkedin
      case 'blog': return FileText
      case 'gallery': return ImageIcon
      case 'social': return Globe
      default: return LinkIcon
    }
  }

  const getMediaColor = (type: MediaType) => {
    switch (type) {
      case 'instagram': return 'from-purple-500 via-pink-500 to-orange-500'
      case 'facebook': return 'from-blue-600 to-blue-400'
      case 'medium': return 'from-gray-800 to-gray-600'
      case 'tv': return 'from-red-600 to-red-400'
      case 'youtube': return 'from-red-600 to-red-500'
      case 'twitter': return 'from-blue-400 to-blue-300'
      case 'linkedin': return 'from-blue-700 to-blue-500'
      case 'blog': return 'from-slate-700 to-slate-500'
      case 'gallery': return 'from-fuchsia-600 to-purple-500'
      case 'social': return 'from-emerald-600 to-cyan-500'
      default: return 'from-purple-500 to-cyan-500'
    }
  }

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900">
      <div className="mx-auto max-w-5xl p-8 space-y-6">
        <div className="mb-8">
          <Skeleton className="h-10 w-64 bg-purple-800/50" />
          <Skeleton className="h-5 w-96 mt-2 bg-purple-800/30" />
        </div>
        <Skeleton className="h-64 w-full rounded-3xl bg-purple-800/30" />
        <Skeleton className="h-96 w-full rounded-3xl bg-purple-800/30" />
        <Skeleton className="h-72 w-full rounded-3xl bg-purple-800/30" />
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900">
      <div className="mx-auto max-w-5xl p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">TTA Settings</h1>
          <p className="text-purple-300">Configure your welcome experience and general settings</p>
        </div>

        <form onSubmit={submit} className="space-y-6">
          
          {/* Welcome Mode Toggle */}
          <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                {form.welcome_mode === 'video' ? <Video className="w-6 h-6 text-white" /> : <ImageIcon className="w-6 h-6 text-white" />}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Welcome Experience</h2>
                <p className="text-purple-300 text-sm">Choose how visitors first experience TTA</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => update("welcome_mode", "video")}
                className={`group relative p-6 rounded-2xl border-2 transition-all duration-300 ${
                  form.welcome_mode === 'video'
                    ? 'border-purple-500 bg-gradient-to-br from-purple-500/20 to-purple-600/10 shadow-lg shadow-purple-500/20'
                    : 'border-purple-500/30 bg-purple-800/20 hover:border-purple-500/50 hover:bg-purple-800/30'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                    form.welcome_mode === 'video' 
                      ? 'bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg' 
                      : 'bg-purple-800/50'
                  }`}>
                    <Video className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-bold text-lg text-white mb-1">Video Hero</div>
                    <p className="text-purple-300 text-sm">Show welcome video modal with "Watch Intro" button</p>
                  </div>
                </div>
                {form.welcome_mode === 'video' && (
                  <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>

              <button
                type="button"
                onClick={() => update("welcome_mode", "image")}
                className={`group relative p-6 rounded-2xl border-2 transition-all duration-300 ${
                  form.welcome_mode === 'image'
                    ? 'border-cyan-500 bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 shadow-lg shadow-cyan-500/20'
                    : 'border-purple-500/30 bg-purple-800/20 hover:border-purple-500/50 hover:bg-purple-800/30'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                    form.welcome_mode === 'image' 
                      ? 'bg-gradient-to-br from-cyan-500 to-cyan-600 shadow-lg' 
                      : 'bg-purple-800/50'
                  }`}>
                    <ImageIcon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-bold text-lg text-white mb-1">Image Hero</div>
                    <p className="text-purple-300 text-sm">Premium scrolling page with Instagram videos</p>
                  </div>
                </div>
                {form.welcome_mode === 'image' && (
                  <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* Video Mode Settings */}
          {form.welcome_mode === 'video' && (
            <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Video Mode Settings</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-purple-200 mb-3">Welcome Video URL</label>
                  <input
                    className="w-full rounded-xl border-2 border-purple-500/30 bg-purple-800/30 p-4 text-white placeholder:text-purple-400 focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="https://res.cloudinary.com/... or https://youtube.com/embed/..."
                    value={form.welcome_video_url || ""}
                    onChange={(e) => update("welcome_video_url", e.target.value)}
                  />
                  {!!getVideoThumbnailUrl(form.welcome_video_url || "") && (
                    <div className="mt-3 rounded-xl border border-purple-500/20 bg-purple-800/20 p-3">
                      <p className="mb-2 text-xs text-purple-300">Auto-detected thumbnail preview</p>
                      <img
                        src={getVideoThumbnailUrl(form.welcome_video_url || "") || ""}
                        alt="Welcome video thumbnail preview"
                        className="h-32 w-full rounded-lg object-cover"
                      />
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-xl bg-purple-800/20 border border-purple-500/20">
                  <label htmlFor="welcome_video_enabled" className="text-sm text-purple-200 font-medium">
                    Enable Welcome Video (show &quot;Watch Intro&quot; button)
                  </label>
                  <Switch
                    id="welcome_video_enabled"
                    checked={form.welcome_video_enabled ?? true}
                    onCheckedChange={(checked) => update("welcome_video_enabled", checked)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Image Mode Settings */}
          {form.welcome_mode === 'image' && (
            <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Premium Image Hero</h2>
              <div className="space-y-8">
                {/* Hero Image Upload */}
                <div>
                  <label className="block text-sm font-semibold text-purple-200 mb-3">Hero Image (up to 20MB)</label>
                  <div className="mb-4 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-cyan-200">
                        <p className="font-semibold mb-1">Smart Image Optimization Enabled</p>
                        <p className="text-cyan-300/80">Your HD images are automatically compressed and delivered in perfect quality for all devices and network speeds (even very slow connections). Supports WebP/AVIF formats with progressive loading.</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {form.hero_image_url && (
                      <div className="relative rounded-2xl overflow-hidden border-2 border-purple-500/30 group">
                        <img
                          src={form.hero_image_url}
                          alt="Hero preview"
                          className="w-full h-64 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                          <p className="text-white text-sm">Current hero image (optimized)</p>
                        </div>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      id="heroImageUpload"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleImageFileSelect(file)
                        // Reset input so same file can be selected again
                        e.target.value = ''
                      }}
                    />
                    <Button
                      type="button"
                      onClick={() => document.getElementById("heroImageUpload")?.click()}
                      disabled={uploadingHeroImage}
                      className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-xl"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {uploadingHeroImage ? "Uploading..." : "Upload Hero Image (max 20MB)"}
                    </Button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Content Archive Manager */}
          <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 p-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <label className="block text-sm font-semibold text-purple-200 mb-1">Content Archive Manager</label>
                <p className="text-xs text-purple-400">Control blog links, gallery links, social posts, reels, videos, and media coverage from one place.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-purple-300 text-sm">
                  {(form.featured_media || []).length} items
                </div>
                <Button
                  type="button"
                  onClick={() => setShowAddMediaModal(true)}
                  className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-xl px-4 py-2"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Content
                </Button>
              </div>
            </div>

            {(form.featured_media || []).length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {(form.featured_media || []).map((media) => {
                  const MediaIcon = getMediaIcon(media.type)
                  const gradientColor = getMediaColor(media.type)

                  return (
                    <div key={media.id} className="relative group">
                      <div className="aspect-[4/3] rounded-xl overflow-hidden border-2 border-purple-500/30 group-hover:border-purple-400/50 transition-all">
                        <img
                          src={media.thumbnail}
                          alt={media.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeMedia(media.id)}
                        className="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-purple-950 to-transparent">
                        <div className="flex items-center gap-2 mb-1">
                          <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${gradientColor} flex items-center justify-center`}>
                            <MediaIcon className="w-3 h-3 text-white" />
                          </div>
                          <div className="text-xs text-white font-medium truncate flex-1">{media.title}</div>
                        </div>
                        <div className="text-[10px] uppercase tracking-wide text-purple-300">{media.type}</div>
                        {media.description && (
                          <div className="text-xs text-purple-300 truncate">{media.description}</div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12 px-4 rounded-2xl border-2 border-dashed border-purple-500/30 bg-purple-800/10">
                <Globe className="w-12 h-12 mx-auto mb-3 text-purple-400 opacity-50" />
                <p className="text-purple-400 text-sm mb-1">No content items added yet</p>
                <p className="text-purple-500 text-xs">Click &quot;Add Content&quot; to manage blog, media, gallery, and social links</p>
              </div>
            )}
          </div>

          {/* General Settings */}
          <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">General Settings</h2>
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-purple-200 mb-3">
                  <CalendarIcon className="w-4 h-4" />
                  Launch Date & Time
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-purple-300 flex items-center gap-1">
                      <CalendarIcon className="w-3 h-3" />
                      Date
                    </label>
                    <input
                      type="date"
                      className="w-full rounded-xl border-2 border-purple-500/30 bg-purple-800/30 p-4 text-white placeholder:text-purple-400 focus:border-purple-500 focus:outline-none transition-colors [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                      value={form.launch_date ? new Date(form.launch_date).toISOString().split('T')[0] : ""}
                      onChange={(e) => {
                        const currentDate = form.launch_date ? new Date(form.launch_date) : new Date();
                        const [year, month, day] = e.target.value.split('-');
                        currentDate.setFullYear(parseInt(year), parseInt(month) - 1, parseInt(day));
                        update("launch_date", currentDate.toISOString());
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-purple-300 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Time
                    </label>
                    <input
                      type="time"
                      className="w-full rounded-xl border-2 border-purple-500/30 bg-purple-800/30 p-4 text-white placeholder:text-purple-400 focus:border-purple-500 focus:outline-none transition-colors [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                      value={form.launch_date ? new Date(form.launch_date).toTimeString().slice(0, 5) : ""}
                      onChange={(e) => {
                        const currentDate = form.launch_date ? new Date(form.launch_date) : new Date();
                        const [hours, minutes] = e.target.value.split(':');
                        currentDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
                        update("launch_date", currentDate.toISOString());
                      }}
                    />
                  </div>
                </div>
                {form.launch_date && (
                  <div className="mt-3 p-3 rounded-lg bg-purple-800/20 border border-purple-500/20">
                    <p className="text-xs text-purple-300 flex items-center gap-2">
                      <Sparkles className="w-3 h-3" />
                      Launch scheduled for: <span className="font-mono text-purple-200">{new Date(form.launch_date).toLocaleString()}</span>
                    </p>
                    <p className="text-xs text-purple-400 mt-1">ISO: {form.launch_date}</p>
                  </div>
                )}
                <p className="mt-2 text-xs text-purple-400">Controls countdown timer and course reveal synchronization</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-purple-200 mb-3">How It Works Video URL</label>
                <input
                  className="w-full rounded-xl border-2 border-purple-500/30 bg-purple-800/30 p-4 text-white placeholder:text-purple-400 focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="https://res.cloudinary.com/... or https://youtube.com/embed/..."
                  value={form.help_video_url || ""}
                  onChange={(e) => update("help_video_url", e.target.value)}
                />
                <p className="mt-2 text-xs text-purple-400">Shown when users click "How it works" in the registration form</p>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-purple-800/20 border border-purple-500/20">
                <div className="flex-1">
                  <label htmlFor="preview_enabled" className="text-sm text-purple-200 font-medium block">
                    Enable Prelaunch Preview
                  </label>
                  <p className="text-xs text-purple-400 mt-1">Show courses and partners before the official launch date</p>
                </div>
                <Switch
                  id="preview_enabled"
                  checked={!!form.preview_enabled}
                  onCheckedChange={(checked) => update("preview_enabled", checked)}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-purple-200 mb-3">Hero Copy (Optional)</label>
                <textarea
                  className="w-full rounded-xl border-2 border-purple-500/30 bg-purple-800/30 p-4 text-white placeholder:text-purple-400 focus:border-purple-500 focus:outline-none transition-colors resize-none"
                  rows={3}
                  placeholder="Custom hero message..."
                  value={form.hero_copy || ""}
                  onChange={(e) => update("hero_copy", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="sticky bottom-6">
            <Button 
              type="submit" 
              disabled={saving} 
              className="w-full bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 hover:from-purple-600 hover:via-cyan-600 hover:to-purple-600 text-white py-6 text-lg font-bold rounded-2xl shadow-2xl shadow-purple-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-purple-500/50"
            >
              {saving ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3" />
                  Saving Settings...
                </>
              ) : (
                <>
                  Save All Settings
                </>
              )}
            </Button>
          </div>
        </form>
      </div>

      {/* Image Crop Modal */}
      {cropModalOpen && pendingImageFile && (
        <ImageCropModal
          imageFile={pendingImageFile}
          onCropComplete={handleCropComplete}
          onCancel={() => {
            setCropModalOpen(false)
            setPendingImageFile(null)
          }}
          aspectRatio={2 / 3}
        />
      )}

      {/* Add Media Modal */}
      {showAddMediaModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-900 rounded-3xl border-2 border-purple-500/40 p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-purple-500/30">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Add Featured Media</h3>
              <button
                type="button"
                onClick={() => {
                  setShowAddMediaModal(false)
                  setNewMedia({
                    id: '',
                    type: 'instagram',
                    title: '',
                    url: '',
                    thumbnail: '',
                    description: ''
                  })
                  setCustomThumbnailSet(false)
                  setPendingMediaThumbnail(null)
                }}
                className="w-10 h-10 rounded-full bg-purple-700/50 hover:bg-purple-600 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Media Type Selector */}
              <div>
                <label className="block text-sm font-semibold text-purple-200 mb-3">Media Type</label>
                <div className="grid grid-cols-4 gap-3">
                  {(['instagram', 'facebook', 'medium', 'tv', 'youtube', 'twitter', 'linkedin', 'blog', 'gallery', 'social', 'other'] as MediaType[]).map((type) => {
                    const Icon = getMediaIcon(type)
                    const gradient = getMediaColor(type)
                    const isSelected = newMedia.type === type
                    
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setNewMedia({ ...newMedia, type })}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          isSelected 
                            ? `border-purple-400 bg-gradient-to-br ${gradient} shadow-lg scale-105` 
                            : 'border-purple-500/30 bg-purple-800/30 hover:border-purple-400/50'
                        }`}
                      >
                        <Icon className="w-6 h-6 mx-auto mb-2 text-white" />
                        <div className="text-xs text-white font-medium capitalize">{type}</div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-purple-200 mb-3">Title *</label>
                <input
                  className="w-full rounded-xl border-2 border-purple-500/30 bg-purple-800/30 p-4 text-white placeholder:text-purple-400 focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="My awesome content..."
                  value={newMedia.title}
                  onChange={(e) => setNewMedia({ ...newMedia, title: e.target.value })}
                />
              </div>

              {/* URL */}
              <div>
                <label className="block text-sm font-semibold text-purple-200 mb-3">Content URL *</label>
                <input
                  className="w-full rounded-xl border-2 border-purple-500/30 bg-purple-800/30 p-4 text-white placeholder:text-purple-400 focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="https://..."
                  value={newMedia.url}
                  onChange={(e) => {
                    const nextUrl = e.target.value
                    const autoThumb = getVideoThumbnailUrl(nextUrl)
                    setNewMedia((prev) => ({
                      ...prev,
                      url: nextUrl,
                      thumbnail: !customThumbnailSet ? (autoThumb || prev.thumbnail || '') : prev.thumbnail,
                    }))
                  }}
                />
                <p className="mt-2 text-xs text-purple-400">Link will open in new tab when clicked</p>
              </div>

              {/* Thumbnail Upload/URL */}
              <div>
                <label className="block text-sm font-semibold text-purple-200 mb-3">Thumbnail Image (Optional)</label>
                
                {/* Thumbnail URL Input */}
                <div className="mb-4">
                  <input
                    className="w-full rounded-xl border-2 border-purple-500/30 bg-purple-800/30 p-4 text-white placeholder:text-purple-400 focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder="Or paste thumbnail URL (https://...)" 
                    value={newMedia.thumbnail}
                    onChange={(e) => {
                      setCustomThumbnailSet(true)
                      setNewMedia({ ...newMedia, thumbnail: e.target.value })
                    }}
                  />
                  <p className="mt-2 text-xs text-purple-400">Video links auto-generate a thumbnail. Upload/paste only if you want a custom one.</p>
                </div>

                {newMedia.thumbnail ? (
                  <div className="relative">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden border-2 border-purple-500/30">
                      <img
                        src={newMedia.thumbnail}
                        alt="Thumbnail preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomThumbnailSet(false)
                        setNewMedia({ ...newMedia, thumbnail: getVideoThumbnailUrl(newMedia.url || '') || '' })
                      }}
                      className="absolute top-2 right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </div>
                ) : (
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          setPendingMediaThumbnail(file)
                        }
                      }}
                      className="hidden"
                      id="media-thumbnail-upload"
                    />
                    <label
                      htmlFor="media-thumbnail-upload"
                      className="flex flex-col items-center justify-center p-8 rounded-xl border-2 border-dashed border-purple-500/30 bg-purple-800/10 hover:border-purple-400/50 hover:bg-purple-800/20 cursor-pointer transition-all"
                    >
                      <Upload className="w-12 h-12 text-purple-400 mb-3" />
                      <p className="text-purple-300 text-sm font-medium mb-1">Click to upload thumbnail</p>
                      <p className="text-purple-500 text-xs">Max 10MB • JPG, PNG, WebP</p>
                    </label>
                  </div>
                )}
                
                {pendingMediaThumbnail && !newMedia.thumbnail && (
                  <Button
                    type="button"
                    onClick={async () => {
                      if (!pendingMediaThumbnail) return
                      const uploaded = await uploadMediaThumbnail(pendingMediaThumbnail)
                      if (uploaded) {
                        setCustomThumbnailSet(true)
                        setNewMedia((prev) => ({ ...prev, thumbnail: uploaded }))
                        setPendingMediaThumbnail(null)
                      }
                    }}
                    disabled={uploadingMediaThumbnail}
                    className="mt-3 w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white rounded-xl py-3"
                  >
                    {uploadingMediaThumbnail ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Thumbnail
                      </>
                    )}
                  </Button>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-purple-200 mb-3">Description (Optional)</label>
                <textarea
                  className="w-full rounded-xl border-2 border-purple-500/30 bg-purple-800/30 p-4 text-white placeholder:text-purple-400 focus:border-purple-500 focus:outline-none transition-colors resize-none"
                  placeholder="Brief description of the content..."
                  rows={3}
                  value={newMedia.description}
                  onChange={(e) => setNewMedia({ ...newMedia, description: e.target.value })}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  onClick={() => {
                    setShowAddMediaModal(false)
                    setNewMedia({
                      id: '',
                      type: 'instagram',
                      title: '',
                      url: '',
                      thumbnail: '',
                      description: ''
                    })
                    setCustomThumbnailSet(false)
                    setPendingMediaThumbnail(null)
                  }}
                  className="flex-1 bg-purple-700/50 hover:bg-purple-600 text-white rounded-xl py-3"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={handleAddMedia}
                  disabled={!newMedia.title || !newMedia.url}
                  className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-xl py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Media
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
