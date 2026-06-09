"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Save, Eye, Globe, Github, Code, ExternalLink } from "lucide-react"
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

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
}

export default function CreateProjectPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [saving, setSaving] = useState(false)
  const [image, setImage] = useState<UploadedImage | null>(null)
  const [gallery, setGallery] = useState<UploadedImage[]>([])
  const [tagsInput, setTagsInput] = useState("")
  const [autoSlug, setAutoSlug] = useState(true)

  const [form, setForm] = useState({
    slug: "",
    title: "",
    description: "",
    full_description: "",
    overview_markdown: "",
    featured_writeup: "",
    category: "E-Commerce",
    type: "Client",
    status: "Completed",
    year: new Date().getFullYear().toString(),
    featured: false,
    showcase_featured: false,
    link: "",
    external_link: "",
    github_link: "",
    code_link: "",
  })

  const update = (k: string, v: string | boolean) => {
    setForm(s => {
      const next = { ...s, [k]: v }
      if (k === "title" && autoSlug) next.slug = slugify(v as string)
      return next
    })
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const tags = tagsInput.split(",").map(t => t.trim()).filter(Boolean)
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          image_url: image?.url,
          image_public_id: image?.public_id,
          tags,
          gallery: gallery.map((g, i) => ({ image_url: g.url, image_public_id: g.public_id, position: i })),
        }),
      })
      if (!res.ok) throw new Error("Failed")
      toast({ title: "Project created!", description: `"${form.title}" has been saved.` })
      router.push("/admin/projects")
    } catch {
      toast({ title: "Error", description: "Failed to create project. Please try again.", variant: "destructive" })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild className="shrink-0">
          <Link href="/admin/projects"><ArrowLeft size={18} /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create Project</h1>
          <p className="text-sm text-slate-500">Add a new project to your portfolio</p>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-6 max-w-4xl">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Basic Information</CardTitle>
            <CardDescription>Title, slug, and classification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Project Title</Label>
              <Input id="title" value={form.title} onChange={e => update("title", e.target.value)} placeholder="My Awesome Project" required />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="slug">URL Slug</Label>
                <label className="flex items-center gap-2 text-xs text-slate-500">
                  <Switch checked={autoSlug} onCheckedChange={setAutoSlug} className="scale-75" />
                  Auto-generate
                </label>
              </div>
              <Input id="slug" value={form.slug} onChange={e => { setAutoSlug(false); update("slug", e.target.value) }} placeholder="my-awesome-project" required className="font-mono text-sm" />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={form.category} onValueChange={v => update("category", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={form.type} onValueChange={v => update("type", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={form.status} onValueChange={v => update("status", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="year">Year</Label>
                <Input id="year" value={form.year} onChange={e => update("year", e.target.value)} placeholder="2024" />
              </div>
              <div className="space-y-2">
                <Label>Tags (comma separated)</Label>
                <Input value={tagsInput} onChange={e => setTagsInput(e.target.value)} placeholder="React, Next.js, TypeScript" />
                {tagsInput && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {tagsInput.split(",").map(t => t.trim()).filter(Boolean).map(t => (
                      <span key={t} className="inline-flex items-center rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-medium text-primary-700">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <Switch checked={form.featured} onCheckedChange={v => update("featured", v)} />
                <span className="text-sm text-slate-700">Featured Project</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <Switch checked={form.showcase_featured} onCheckedChange={v => update("showcase_featured", v)} />
                <span className="text-sm text-slate-700">Showcase Featured</span>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Content & Description</CardTitle>
            <CardDescription>Write about this project using Markdown</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <MarkdownEditor label="Brief Description" value={form.description} onChange={v => update("description", v)} rows={3} placeholder="A short summary shown on cards and lists" />
            <MarkdownEditor label="Full Description" value={form.full_description} onChange={v => update("full_description", v)} rows={8} placeholder="Detailed project description with sections" />
            <MarkdownEditor label="Overview (long-form)" value={form.overview_markdown} onChange={v => update("overview_markdown", v)} rows={6} placeholder="Extended overview or case study" />
            <MarkdownEditor label="Featured Writeup" value={form.featured_writeup} onChange={v => update("featured_writeup", v)} rows={4} placeholder="Curated snippet for homepage features" />
          </CardContent>
        </Card>

        {/* Links */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Links</CardTitle>
            <CardDescription>External resources related to this project</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><Globe size={14} className="text-slate-400" /> Live URL</Label>
                <Input value={form.link} onChange={e => update("link", e.target.value)} placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><ExternalLink size={14} className="text-slate-400" /> Case Study / External</Label>
                <Input value={form.external_link} onChange={e => update("external_link", e.target.value)} placeholder="https://..." />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><Github size={14} className="text-slate-400" /> GitHub</Label>
                <Input value={form.github_link} onChange={e => update("github_link", e.target.value)} placeholder="https://github.com/..." />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5"><Code size={14} className="text-slate-400" /> Code Link (alt)</Label>
                <Input value={form.code_link} onChange={e => update("code_link", e.target.value)} placeholder="https://..." />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Media */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Media</CardTitle>
            <CardDescription>Cover image and gallery via Cloudinary</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Cover Image</Label>
              <ImageUploader value={image} onChange={setImage} folder="projects" />
              {image?.url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image.url} alt="" className="mt-2 h-32 w-auto rounded-lg object-cover ring-1 ring-slate-200" />
              )}
            </div>
            <Separator />
            <div className="space-y-3">
              <Label>Gallery Images (drag to reorder)</Label>
              <DraggableGallery images={gallery} onChange={setGallery} />
              <ImageUploader value={null} onChange={img => img && setGallery(g => [...g, img])} folder="projects" label="Add Gallery Image" />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center gap-3 pb-8">
          <Button type="submit" disabled={saving} className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm">
            <Save size={16} className="mr-1.5" />{saving ? "Creating..." : "Create Project"}
          </Button>
          <Button type="button" variant="outline" asChild>
            <Link href="/admin/projects">Cancel</Link>
          </Button>
          {form.slug && (
            <Button type="button" variant="ghost" asChild className="ml-auto text-slate-500">
              <Link href={`/projects/${form.slug}`} target="_blank"><Eye size={14} className="mr-1" />Preview</Link>
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
