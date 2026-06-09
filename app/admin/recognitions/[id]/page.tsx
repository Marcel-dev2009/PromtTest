"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Save, Trash2, Loader2, Award, FileCheck, Newspaper } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { ImageUploader, type UploadedImage } from "@/components/ui/image-uploader"
import { MarkdownEditor } from "@/components/ui/markdown-preview"
import { useToast } from "@/components/ui/use-toast"

const CATEGORIES = ["Technology", "Leadership", "Innovation", "Community", "Education", "Business", "Design", "Engineering", "Other"]

export default function EditRecognitionPage() {
  const router = useRouter()
  const params = useParams()
  const id = params?.id as string
  const { toast } = useToast()

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [image, setImage] = useState<UploadedImage | null>(null)

  const [form, setForm] = useState({
    slug: "", type: "award", title: "", category: "", year: "",
    date: "", publication: "", description: "", long_description: "",
    link: "", blog_post: "", verification_link: "", expiry_date: "",
    excerpt: "", is_featured: false,
  })

  const update = (k: string, v: string | boolean) => setForm(s => ({ ...s, [k]: v }))

  const typeIcon = { award: <Award size={16} />, certification: <FileCheck size={16} />, press: <Newspaper size={16} /> }

  useEffect(() => {
    fetch(`/api/recognitions/${id}`)
      .then(r => r.json())
      .then(json => {
        const r = json.data
        setForm({
          slug: r.slug || "", type: r.type || "award", title: r.title || "",
          category: r.category || "", year: r.year || "",
          date: r.date || "", publication: r.publication || "",
          description: r.description || "",
          long_description: Array.isArray(r.long_description) ? r.long_description.join("\n") : (r.long_description || ""),
          link: r.link || "", blog_post: r.blog_post || "",
          verification_link: r.verification_link || "", expiry_date: r.expiry_date || "",
          excerpt: Array.isArray(r.excerpt) ? r.excerpt.join("\n") : (r.excerpt || ""),
          is_featured: r.is_featured || false,
        })
        setImage(r.image_url ? { url: r.image_url, public_id: r.image_public_id || "" } : null)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch(`/api/recognitions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          long_description: form.long_description ? form.long_description.split("\n").filter(Boolean) : [],
          excerpt: form.excerpt ? form.excerpt.split("\n").filter(Boolean) : [],
          image_url: image?.url,
          image_public_id: image?.public_id,
        }),
      })
      if (!res.ok) throw new Error("Failed")
      toast({ title: "Recognition updated!", description: `"${form.title}" saved.` })
      router.push("/admin/recognitions")
    } catch {
      toast({ title: "Error", description: "Failed to update recognition.", variant: "destructive" })
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    if (!confirm("Delete this recognition? This cannot be undone.")) return
    try {
      await fetch(`/api/recognitions/${id}`, { method: "DELETE" })
      toast({ title: "Deleted", description: "Recognition removed." })
      router.push("/admin/recognitions")
    } catch {
      toast({ title: "Error", description: "Failed to delete.", variant: "destructive" })
    }
  }

  if (loading) return (
    <div className="space-y-6 max-w-4xl">
      <Skeleton className="h-8 w-56" />
      <Skeleton className="h-64 w-full rounded-xl" />
      <Skeleton className="h-48 w-full rounded-xl" />
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild><Link href="/admin/recognitions"><ArrowLeft size={18} /></Link></Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Edit Recognition</h1>
            <p className="text-sm text-slate-500">{form.title || "Loading..."}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={remove} className="text-red-600 border-red-200 hover:bg-red-50">
          <Trash2 size={14} className="mr-1.5" />Delete
        </Button>
      </div>

      <form onSubmit={submit} className="space-y-6 max-w-4xl">
        <Card>
          <CardHeader><CardTitle className="text-base">Basic Information</CardTitle><CardDescription>Title, type, and classification</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label>Title</Label><Input value={form.title} onChange={e => update("title", e.target.value)} required /></div>
            <div className="space-y-2"><Label>URL Slug</Label><Input value={form.slug} onChange={e => update("slug", e.target.value)} required className="font-mono text-sm" /></div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select value={form.type} onValueChange={v => update("type", v)}>
                  <SelectTrigger>
                    <div className="flex items-center gap-2">{typeIcon[form.type as keyof typeof typeIcon]}<SelectValue /></div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="award"><div className="flex items-center gap-2"><Award size={14} />Award</div></SelectItem>
                    <SelectItem value="certification"><div className="flex items-center gap-2"><FileCheck size={14} />Certification</div></SelectItem>
                    <SelectItem value="press"><div className="flex items-center gap-2"><Newspaper size={14} />Press</div></SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={form.category || "Other"} onValueChange={v => update("category", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2"><Label>Year</Label><Input value={form.year} onChange={e => update("year", e.target.value)} /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label>Date (optional)</Label><Input type="date" value={form.date} onChange={e => update("date", e.target.value)} /></div>
              <div className="space-y-2"><Label>Publication / Issuer</Label><Input value={form.publication} onChange={e => update("publication", e.target.value)} placeholder="Forbes, Google, etc." /></div>
            </div>
            <Separator />
            <label className="flex items-center gap-2 cursor-pointer"><Switch checked={form.is_featured} onCheckedChange={v => update("is_featured", v)} /><span className="text-sm text-slate-700">Featured Recognition</span></label>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Content</CardTitle><CardDescription>Description and details</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <MarkdownEditor label="Short Description" value={form.description} onChange={v => update("description", v)} rows={3} />
            <MarkdownEditor label="Long Description" value={form.long_description} onChange={v => update("long_description", v)} rows={6} />
            <MarkdownEditor label="Excerpt / Highlights" value={form.excerpt} onChange={v => update("excerpt", v)} rows={3} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Links</CardTitle><CardDescription>External references</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label>External Link</Label><Input value={form.link} onChange={e => update("link", e.target.value)} /></div>
              <div className="space-y-2"><Label>Blog Post URL</Label><Input value={form.blog_post} onChange={e => update("blog_post", e.target.value)} /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label>Verification Link</Label><Input value={form.verification_link} onChange={e => update("verification_link", e.target.value)} /></div>
              {form.type === "certification" && <div className="space-y-2"><Label>Expiry Date</Label><Input type="date" value={form.expiry_date} onChange={e => update("expiry_date", e.target.value)} /></div>}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Media</CardTitle><CardDescription>Recognition image via Cloudinary</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            <Label>Image</Label>
            <ImageUploader value={image} onChange={setImage} folder="recognitions" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {image?.url && <img src={image.url} alt="" className="mt-2 h-32 w-auto rounded-lg object-cover ring-1 ring-slate-200" />}
          </CardContent>
        </Card>

        <div className="flex items-center gap-3 pb-8">
          <Button type="submit" disabled={saving} className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm">
            {saving ? <><Loader2 size={16} className="mr-1.5 animate-spin" />Saving...</> : <><Save size={16} className="mr-1.5" />Save Changes</>}
          </Button>
          <Button type="button" variant="outline" asChild><Link href="/admin/recognitions">Cancel</Link></Button>
        </div>
      </form>
    </div>
  )
}
