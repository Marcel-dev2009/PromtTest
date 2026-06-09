"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Save, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { MarkdownEditor } from "@/components/ui/markdown-preview"
import { ImageUploader, type UploadedImage } from "@/components/ui/image-uploader"
import { useToast } from "@/components/ui/use-toast"

const EVENT_TYPES = ["keynote", "panel", "workshop", "fireside", "webinar", "talk", "conference"]
const STATUSES = ["upcoming", "confirmed", "completed", "cancelled", "postponed"]
const ACCESS_TYPES = ["public", "private", "invite-only", "paid", "free"]

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
}

type MediaItem = { media_type: string; url: string; title: string; is_primary: boolean }

export default function CreateSpeakingPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [saving, setSaving] = useState(false)
  const [autoSlug, setAutoSlug] = useState(true)
  const [topicsText, setTopicsText] = useState("")
  const [tagsText, setTagsText] = useState("")
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([])
  const [coverImage, setCoverImage] = useState<UploadedImage | null>(null)

  const [form, setForm] = useState({
    slug: "", title: "", event: "", event_type: "", date: "",
    location: "", is_virtual: false, status: "", description: "",
    audience: "", featured: false, access_type: "", event_url: "",
    brief_description: "", full_markdown: "", overview_markdown: "",
    featured_writeup: "",
  })

  const update = (k: string, v: string | boolean) => {
    setForm(s => {
      const next = { ...s, [k]: v }
      if (k === "title" && autoSlug) next.slug = slugify(v as string)
      return next
    })
  }

  const addMedia = () => setMediaItems(p => [...p, { media_type: "image", url: "", title: "", is_primary: p.length === 0 }])
  const removeMedia = (i: number) => setMediaItems(p => p.filter((_, idx) => idx !== i))
  const updateMedia = (i: number, k: string, v: string | boolean) => setMediaItems(p => p.map((m, idx) => idx === i ? { ...m, [k]: v } : m))

  const topics = topicsText.split(",").map(t => t.trim()).filter(Boolean)
  const tags = tagsText.split(",").map(t => t.trim()).filter(Boolean)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const media = [...mediaItems.filter(m => m.url)]
      if (coverImage?.url) {
        media.unshift({ media_type: "image", url: coverImage.url, title: "Cover Image", is_primary: true })
      }
      const res = await fetch("/api/speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form, topics, tags,
          media: media.length ? media.map((m, i) => ({ ...m, position: i })) : undefined,
        }),
      })
      if (!res.ok) throw new Error("Failed")
      toast({ title: "Speaking engagement created!", description: `"${form.title}" saved.` })
      router.push("/admin/speaking")
    } catch {
      toast({ title: "Error", description: "Failed to create speaking engagement.", variant: "destructive" })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild><Link href="/admin/speaking"><ArrowLeft size={18} /></Link></Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create Speaking Engagement</h1>
          <p className="text-sm text-slate-500">Add a new talk, panel, or event</p>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-6 max-w-4xl">
        {/* Basic Info */}
        <Card>
          <CardHeader><CardTitle className="text-base">Event Details</CardTitle><CardDescription>Basic information about the engagement</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label>Title</Label><Input value={form.title} onChange={e => update("title", e.target.value)} placeholder="The Future of AI in Healthcare" required /></div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>URL Slug</Label>
                <label className="flex items-center gap-2 text-xs text-slate-500"><Switch checked={autoSlug} onCheckedChange={setAutoSlug} className="scale-75" />Auto-generate</label>
              </div>
              <Input value={form.slug} onChange={e => { setAutoSlug(false); update("slug", e.target.value) }} required className="font-mono text-sm" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label>Event Name</Label><Input value={form.event} onChange={e => update("event", e.target.value)} placeholder="TechCrunch Disrupt 2024" required /></div>
              <div className="space-y-2">
                <Label>Event Type</Label>
                <Select value={form.event_type || "none"} onValueChange={v => update("event_type", v === "none" ? "" : v)}>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Not specified</SelectItem>
                    {EVENT_TYPES.map(t => <SelectItem key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2"><Label>Date</Label><Input type="date" value={form.date} onChange={e => update("date", e.target.value)} /></div>
              <div className="space-y-2"><Label>Location</Label><Input value={form.location} onChange={e => update("location", e.target.value)} placeholder="San Francisco, CA" /></div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={form.status || "none"} onValueChange={v => update("status", v === "none" ? "" : v)}>
                  <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Not set</SelectItem>
                    {STATUSES.map(s => <SelectItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Access Type</Label>
                <Select value={form.access_type || "none"} onValueChange={v => update("access_type", v === "none" ? "" : v)}>
                  <SelectTrigger><SelectValue placeholder="Access" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Not specified</SelectItem>
                    {ACCESS_TYPES.map(a => <SelectItem key={a} value={a}>{a.charAt(0).toUpperCase() + a.slice(1)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>Event URL</Label><Input value={form.event_url} onChange={e => update("event_url", e.target.value)} placeholder="https://..." /></div>
            </div>
            <div className="space-y-2"><Label>Audience</Label><Input value={form.audience} onChange={e => update("audience", e.target.value)} placeholder="Software engineers, CTOs, startup founders" /></div>
            <Separator />
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer"><Switch checked={form.is_virtual} onCheckedChange={v => update("is_virtual", v)} /><span className="text-sm text-slate-700">Virtual Event</span></label>
              <label className="flex items-center gap-2 cursor-pointer"><Switch checked={form.featured} onCheckedChange={v => update("featured", v)} /><span className="text-sm text-slate-700">Featured</span></label>
            </div>
          </CardContent>
        </Card>

        {/* Content */}
        <Card>
          <CardHeader><CardTitle className="text-base">Content</CardTitle><CardDescription>Descriptions and writeups (supports Markdown)</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <MarkdownEditor label="Brief Description" value={form.brief_description} onChange={v => update("brief_description", v)} rows={3} placeholder="Short teaser for cards and previews" />
            <MarkdownEditor label="Main Description" value={form.description} onChange={v => update("description", v)} rows={4} placeholder="Primary description of the engagement" />
            <MarkdownEditor label="Full Markdown" value={form.full_markdown} onChange={v => update("full_markdown", v)} rows={8} placeholder="Detailed body with sections, bullet points, etc." />
            <MarkdownEditor label="Overview Markdown" value={form.overview_markdown} onChange={v => update("overview_markdown", v)} rows={6} placeholder="Extended overview / case study" />
            <MarkdownEditor label="Featured Writeup" value={form.featured_writeup} onChange={v => update("featured_writeup", v)} rows={4} placeholder="Curated snippet for featured sections" />
          </CardContent>
        </Card>

        {/* Topics & Tags */}
        <Card>
          <CardHeader><CardTitle className="text-base">Topics & Tags</CardTitle><CardDescription>Comma-separated keywords</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Topics</Label>
              <Input value={topicsText} onChange={e => setTopicsText(e.target.value)} placeholder="AI, Healthcare, Innovation" />
              {topics.length > 0 && <div className="flex flex-wrap gap-1 pt-1">{topics.map(t => <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>)}</div>}
            </div>
            <div className="space-y-2">
              <Label>Tags</Label>
              <Input value={tagsText} onChange={e => setTagsText(e.target.value)} placeholder="2024, tech, leadership" />
              {tags.length > 0 && <div className="flex flex-wrap gap-1 pt-1">{tags.map(t => <Badge key={t} variant="outline" className="text-xs">{t}</Badge>)}</div>}
            </div>
          </CardContent>
        </Card>

        {/* Media */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div><CardTitle className="text-base">Media</CardTitle><CardDescription>Cover image and additional media</CardDescription></div>
              <Button type="button" size="sm" variant="outline" onClick={addMedia}><Plus size={14} className="mr-1" />Add Media</Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Cover Image</Label>
              <ImageUploader value={coverImage} onChange={setCoverImage} folder="speaking" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {coverImage?.url && <img src={coverImage.url} alt="" className="mt-2 h-32 w-auto rounded-lg object-cover ring-1 ring-slate-200" />}
            </div>
            {mediaItems.length > 0 && <Separator />}
            {mediaItems.map((m, i) => (
              <div key={i} className="relative space-y-3 rounded-lg border border-slate-200 p-4">
                <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2 h-6 w-6" onClick={() => removeMedia(i)}><X size={14} /></Button>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Type</Label>
                    <Select value={m.media_type} onValueChange={v => updateMedia(i, "media_type", v)}>
                      <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["image", "video", "audio", "link"].map(t => <SelectItem key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1 sm:col-span-2"><Label className="text-xs">URL</Label><Input className="h-9 text-sm" value={m.url} onChange={e => updateMedia(i, "url", e.target.value)} placeholder="https://..." /></div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1"><Label className="text-xs">Title</Label><Input className="h-9 text-sm" value={m.title} onChange={e => updateMedia(i, "title", e.target.value)} /></div>
                  <label className="flex items-center gap-2 text-xs text-slate-600 self-end pb-1.5"><Switch className="scale-75" checked={m.is_primary} onCheckedChange={v => updateMedia(i, "is_primary", v)} />Primary</label>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex items-center gap-3 pb-8">
          <Button type="submit" disabled={saving} className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm">
            <Save size={16} className="mr-1.5" />{saving ? "Creating..." : "Create Engagement"}
          </Button>
          <Button type="button" variant="outline" asChild><Link href="/admin/speaking">Cancel</Link></Button>
        </div>
      </form>
    </div>
  )
}
