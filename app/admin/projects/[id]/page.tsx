"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Save, Trash2, Eye, Globe, Github, Code, ExternalLink, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ImageUploader, type UploadedImage } from "@/components/ui/image-uploader"
import { MarkdownEditor } from "@/components/ui/markdown-preview"
import { DraggableGallery } from "@/components/ui/draggable-gallery"
import { useToast } from "@/components/ui/use-toast"

const CATEGORIES = ["E-Commerce", "Web Application", "Mobile App", "AI / ML", "SaaS", "FinTech", "EdTech", "HealthTech", "Enterprise", "Open Source", "Portfolio", "Other"]
const TYPES = ["Client", "Personal", "Open Source", "Freelance", "Contract", "Internal", "Other"]
const STATUSES = ["Completed", "In Progress", "Planned", "On Hold", "Archived"]

export default function EditProjectPage() {
  const router = useRouter()
  const params = useParams()
  const id = params?.id as string
  const { toast } = useToast()

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [image, setImage] = useState<UploadedImage | null>(null)
  const [gallery, setGallery] = useState<UploadedImage[]>([])
  const [tagsInput, setTagsInput] = useState("")
  const [form, setForm] = useState<Record<string, string | boolean>>({})

  const update = (k: string, v: string | boolean) => setForm(s => ({ ...s, [k]: v }))

  useEffect(() => {
    fetch(`/api/projects/${id}`).then(r => r.json()).then(json => {
      const p = json.data
      setForm({
        slug: p.slug || "", title: p.title || "", description: p.description || "",
        full_description: p.full_description || "", overview_markdown: p.overview_markdown || "",
        featured_writeup: p.featured_writeup || "", category: p.category || "Other",
        type: p.type || "Client", status: p.status || "Completed", year: p.year || "",
        featured: p.featured || false, showcase_featured: p.showcase_featured || false,
        link: p.link || "", external_link: p.external_link || "",
        github_link: p.github_link || "", code_link: p.code_link || "",
      })
      setTagsInput((p.tags || []).join(", "))
      if (Array.isArray(p.gallery)) setGallery(p.gallery.map((g: any) => ({ url: g.image_url, public_id: g.image_public_id || "" })))
      setImage(p.image_url ? { url: p.image_url, public_id: p.image_public_id || "" } : null)
    }).catch(console.error).finally(() => setLoading(false))
  }, [id])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const tags = tagsInput.split(",").map(t => t.trim()).filter(Boolean)
      const res = await fetch(`/api/projects/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, image_url: image?.url, image_public_id: image?.public_id, tags, gallery: gallery.map((g, i) => ({ image_url: g.url, image_public_id: g.public_id, position: i })) }),
      })
      if (!res.ok) throw new Error("Failed")
      toast({ title: "Saved!", description: `"${form.title}" has been updated.` })
      router.push("/admin/projects")
    } catch {
      toast({ title: "Error", description: "Failed to update project.", variant: "destructive" })
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    if (!confirm("Are you sure you want to delete this project? This cannot be undone.")) return
    try {
      await fetch(`/api/projects/${id}`, { method: "DELETE" })
      toast({ title: "Deleted", description: "Project has been removed." })
      router.push("/admin/projects")
    } catch {
      toast({ title: "Error", description: "Failed to delete.", variant: "destructive" })
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 size={24} className="animate-spin text-primary-600" />
      <span className="ml-2 text-sm text-slate-500">Loading project...</span>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild className="shrink-0">
            <Link href="/admin/projects"><ArrowLeft size={18} /></Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Edit Project</h1>
            <p className="text-sm text-slate-500">{form.title as string}</p>
          </div>
        </div>
        <Button variant="outline" onClick={remove} className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">
          <Trash2 size={14} className="mr-1.5" />Delete
        </Button>
      </div>

      <form onSubmit={submit} className="space-y-6 max-w-4xl">
        <Card>
          <CardHeader><CardTitle className="text-base">Basic Information</CardTitle><CardDescription>Title, slug, and classification</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label htmlFor="title">Project Title</Label><Input id="title" value={form.title as string} onChange={e => update("title", e.target.value)} required /></div>
            <div className="space-y-2"><Label htmlFor="slug">URL Slug</Label><Input id="slug" value={form.slug as string} onChange={e => update("slug", e.target.value)} required className="font-mono text-sm" /></div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={form.category as string} onValueChange={v => update("category", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={form.type as string} onValueChange={v => update("type", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={form.status as string} onValueChange={v => update("status", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label>Year</Label><Input value={form.year as string} onChange={e => update("year", e.target.value)} /></div>
              <div className="space-y-2">
                <Label>Tags (comma separated)</Label>
                <Input value={tagsInput} onChange={e => setTagsInput(e.target.value)} placeholder="React, Next.js" />
                {tagsInput && <div className="flex flex-wrap gap-1 mt-1">{tagsInput.split(",").map(t=>t.trim()).filter(Boolean).map(t => <span key={t} className="inline-flex items-center rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-medium text-primary-700">{t}</span>)}</div>}
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer"><Switch checked={form.featured as boolean} onCheckedChange={v => update("featured", v)} /><span className="text-sm text-slate-700">Featured</span></label>
              <label className="flex items-center gap-2 cursor-pointer"><Switch checked={form.showcase_featured as boolean} onCheckedChange={v => update("showcase_featured", v)} /><span className="text-sm text-slate-700">Showcase Featured</span></label>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Content & Description</CardTitle><CardDescription>Markdown content for this project</CardDescription></CardHeader>
          <CardContent className="space-y-5">
            <MarkdownEditor label="Brief Description" value={form.description as string} onChange={v => update("description", v)} rows={3} />
            <MarkdownEditor label="Full Description" value={form.full_description as string} onChange={v => update("full_description", v)} rows={8} />
            <MarkdownEditor label="Overview (long-form)" value={form.overview_markdown as string} onChange={v => update("overview_markdown", v)} rows={6} />
            <MarkdownEditor label="Featured Writeup" value={form.featured_writeup as string} onChange={v => update("featured_writeup", v)} rows={4} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Links</CardTitle><CardDescription>External resources</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label className="flex items-center gap-1.5"><Globe size={14} className="text-slate-400" />Live URL</Label><Input value={form.link as string} onChange={e => update("link", e.target.value)} placeholder="https://..." /></div>
              <div className="space-y-2"><Label className="flex items-center gap-1.5"><ExternalLink size={14} className="text-slate-400" />Case Study</Label><Input value={form.external_link as string} onChange={e => update("external_link", e.target.value)} /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label className="flex items-center gap-1.5"><Github size={14} className="text-slate-400" />GitHub</Label><Input value={form.github_link as string} onChange={e => update("github_link", e.target.value)} /></div>
              <div className="space-y-2"><Label className="flex items-center gap-1.5"><Code size={14} className="text-slate-400" />Code Link</Label><Input value={form.code_link as string} onChange={e => update("code_link", e.target.value)} /></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Media</CardTitle><CardDescription>Cover image and gallery</CardDescription></CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Cover Image</Label>
              <ImageUploader value={image} onChange={setImage} folder="projects" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {image?.url && <img src={image.url} alt="" className="mt-2 h-32 w-auto rounded-lg object-cover ring-1 ring-slate-200" />}
            </div>
            <Separator />
            <div className="space-y-3">
              <Label>Gallery Images (drag to reorder)</Label>
              <DraggableGallery images={gallery} onChange={setGallery} />
              <ImageUploader value={null} onChange={img => img && setGallery(g => [...g, img])} folder="projects" label="Add Gallery Image" />
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center gap-3 pb-8">
          <Button type="submit" disabled={saving} className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm">
            <Save size={16} className="mr-1.5" />{saving ? "Saving..." : "Save Changes"}
          </Button>
          <Button type="button" variant="outline" asChild><Link href="/admin/projects">Cancel</Link></Button>
          {form.slug && <Button type="button" variant="ghost" asChild className="ml-auto text-slate-500"><Link href={`/projects/${form.slug}`} target="_blank"><Eye size={14} className="mr-1" />Preview</Link></Button>}
        </div>
      </form>
    </div>
  )
}