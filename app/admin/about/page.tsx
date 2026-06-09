"use client"

import { useEffect, useCallback, useState } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { ImageUploader, type UploadedImage } from "@/components/ui/image-uploader"
import { MarkdownEditor } from "@/components/ui/markdown-preview"
import {
  Save, User, FileText, Clock, Heart, Download,
  Quote, Star, ArrowLeft, Plus, X, GripVertical, Eye,
} from "lucide-react"

/* ── Types ── */

type HeroContent = {
  badges: string[]
  headingLine1: string
  headingLine2: string
  subtitle: string
  tagline: string
  profileImage: string
  stat1Value: string; stat1Label: string
  stat2Value: string; stat2Label: string
}
type BiographyContent = {
  sectionHeading: string; sectionSubheading: string
  leadParagraph: string; bodyParagraphs: string
  personalMission: string; backgroundExpertise: string
  blockquote: string; quoteAttribution: string
  coreMotto: string; mottoText: string; mottoDescription: string
}
type TimelineItem  = { id: string; year: string; title: string; description: string; category: string }
type ValueItem     = { id: string; name: string; description: string }
type VisionContent = { title: string; paragraph: string; bullets: string[] }
type DownloadContent = {
  cvDescription: string; cvHighlights: string[]; cvFileUrl: string
  pressKitDescription: string; pressKitContents: string[]; pressKitFileUrl: string
  mediaDescription: string
}
type AboutContent = {
  hero: HeroContent; biography: BiographyContent
  timeline: TimelineItem[]; values: ValueItem[]
  vision: VisionContent; downloads: DownloadContent
}

/* ── Defaults ── */

const defaultContent: AboutContent = {
  hero: {
    badges: ["Tech Expert", "Youth Leader", "Global Changemaker"],
    headingLine1: "The Story Behind", headingLine2: "Owoh Rejoice",
    subtitle: "A visionary youth leader, digital innovator, and changemaker bridging technology, leadership, education, and global impact.",
    tagline: "Inspiring the next generation of leaders through technology and innovation",
    profileImage: "", stat1Value: "10+", stat1Label: "Years Experience", stat2Value: "20+", stat2Label: "Global Projects",
  },
  biography: {
    sectionHeading: "Full Biography", sectionSubheading: "The journey, mission, and vision that drives Owoh Rejoice",
    leadParagraph: "Owoh Rejoice is a visionary youth leader, digital innovator, and changemaker at the intersection of technology, leadership, education, and global impact.",
    bodyParagraphs: "His work transcends national boundaries, connecting communities in Africa and beyond through innovative digital platforms and leadership initiatives.",
    personalMission: "Rejoice's mission is to inspire, build, and connect — empowering young people with the tools and knowledge to create lasting impact.",
    backgroundExpertise: "As a founder and lead developer of multiple tech initiatives, Rejoice combines deep technical expertise with strategic vision.",
    blockquote: "I believe in the power of technology to transform lives and communities. Every line of code I write is driven by a vision of a more connected and empowered world.",
    quoteAttribution: "— Owoh Rejoice",
    coreMotto: "Core Motto", mottoText: "I Breathe Solutions",
    mottoDescription: "This philosophy drives every project, partnership, and initiative — turning challenges into opportunities.",
  },
  timeline: [
    { id: "1", year: "2023", title: "Global Tech Leadership Summit", description: "Keynote speaker at international technology conference", category: "Speaking" },
    { id: "2", year: "2022", title: "Platform Launch", description: "Successfully launched flagship digital platform", category: "Project" },
    { id: "3", year: "2021", title: "Youth Leadership Award", description: "Recognized for outstanding contributions to youth empowerment", category: "Achievement" },
  ],
  values: [
    { id: "1", name: "Excellence", description: "Pursuing the highest standards in everything we do" },
    { id: "2", name: "Integrity", description: "Acting with honesty and transparency at all times" },
    { id: "3", name: "Impact", description: "Creating meaningful change that touches lives" },
    { id: "4", name: "Innovation", description: "Embracing creativity and forward-thinking solutions" },
    { id: "5", name: "Faith", description: "Grounded in purpose and spiritual conviction" },
    { id: "6", name: "Equity & Inclusion", description: "Ensuring everyone has a seat at the table" },
  ],
  vision: {
    title: "Global Digital Flag",
    paragraph: "Rejoice envisions her platform as the global digital flag for African excellence.",
    bullets: [
      "Building a world-class community of innovators and leaders",
      "Pioneering technological solutions for Africa's unique challenges",
      "Establishing a global standard for purpose-driven technology",
    ],
  },
  downloads: {
    cvDescription: "Download Owoh Rejoice's comprehensive CV highlighting professional experience, speaking engagements, and technical expertise.",
    cvHighlights: ["10+ years of experience in tech and leadership", "Founder and lead developer of multiple platforms", "International speaker and youth advocate"],
    cvFileUrl: "",
    pressKitDescription: "Download a comprehensive press kit including official biography, photos, and brand guidelines.",
    pressKitContents: ["Official biography (short and long versions)", "High-resolution professional photos", "Brand guidelines and logo usage"],
    pressKitFileUrl: "",
    mediaDescription: "Access high-resolution photos and media assets for publications and events.",
  },
}

const timelineCategories = ["Speaking", "Achievement", "Project", "Leadership", "Education", "Innovation", "Career"]

/* ── Floating Save Bar ── */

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

/* ── Main component ── */

export default function AdminAboutPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading]         = useState(true)
  const [saving, setSaving]           = useState(false)
  const [isDirty, setIsDirty]         = useState(false)
  const [content, setContent]         = useState<AboutContent>(defaultContent)
  const [activeSection, setActiveSection] = useState("hero")
  const [profileImg, setProfileImg]   = useState<UploadedImage | null>(null)

  /* ── Load ── */
  useEffect(() => {
    ;(async () => {
      try {
        const res  = await fetch("/api/site-content?key=about.page", { cache: "no-store" })
        const json = await res.json()
        if (json?.data && Object.keys(json.data).length > 0) {
          setContent({ ...defaultContent, ...json.data })
          if (json.data.hero?.profileImage) setProfileImg({ url: json.data.hero.profileImage, public_id: "" })
        }
      } catch (e) { console.error(e) }
      finally { setLoading(false) }
    })()
  }, [])

  /* ── Save ── */
  const save = useCallback(async () => {
    setSaving(true)
    try {
      const res = await fetch("/api/site-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "about.page", content }),
      })
      if (!res.ok) throw new Error("Failed to save")
      setIsDirty(false)
      toast({ title: "Saved", description: "About page content updated." })
    } catch {
      toast({ title: "Error", description: "Failed to save about page content.", variant: "destructive" })
    } finally {
      setSaving(false)
    }
  }, [content, toast])

  /* ── Dirty-aware state updater ── */
  const patch = useCallback((updater: (c: AboutContent) => AboutContent) => {
    setContent(prev => updater(prev))
    setIsDirty(true)
  }, [])

  const updateHero      = (k: keyof HeroContent, v: string | string[]) => patch(c => ({ ...c, hero: { ...c.hero, [k]: v } }))
  const updateBio       = (k: keyof BiographyContent, v: string)       => patch(c => ({ ...c, biography: { ...c.biography, [k]: v } }))
  const updateVision    = (k: keyof VisionContent, v: string | string[]) => patch(c => ({ ...c, vision: { ...c.vision, [k]: v } }))
  const updateDownloads = (k: keyof DownloadContent, v: string | string[]) => patch(c => ({ ...c, downloads: { ...c.downloads, [k]: v } }))

  const addTimelineItem    = () => patch(c => ({ ...c, timeline: [...c.timeline, { id: `tl_${Date.now()}`, year: String(new Date().getFullYear()), title: "", description: "", category: "Achievement" }] }))
  const updateTimelineItem = (id: string, p: Partial<TimelineItem>) => patch(c => ({ ...c, timeline: c.timeline.map(t => t.id === id ? { ...t, ...p } : t) }))
  const removeTimelineItem = (id: string) => patch(c => ({ ...c, timeline: c.timeline.filter(t => t.id !== id) }))

  const addValueItem    = () => patch(c => ({ ...c, values: [...c.values, { id: `val_${Date.now()}`, name: "", description: "" }] }))
  const updateValueItem = (id: string, p: Partial<ValueItem>) => patch(c => ({ ...c, values: c.values.map(v => v.id === id ? { ...v, ...p } : v) }))
  const removeValueItem = (id: string) => patch(c => ({ ...c, values: c.values.filter(v => v.id !== id) }))

  const sections = [
    { id: "hero",      label: "Hero",          icon: <User size={15} /> },
    { id: "biography", label: "Biography",     icon: <FileText size={15} /> },
    { id: "timeline",  label: "Timeline",      icon: <Clock size={15} /> },
    { id: "values",    label: "Values",        icon: <Heart size={15} /> },
    { id: "downloads", label: "Downloads",     icon: <Download size={15} /> },
  ]

  /* ── Loading skeleton ── */
  if (loading) return (
    <div className="mx-auto max-w-5xl space-y-5 px-4">
      <Skeleton className="h-8 w-44 rounded-lg" />
      <Skeleton className="h-11 w-full rounded-xl" />
      <Skeleton className="h-[480px] w-full rounded-2xl" />
    </div>
  )

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-28 px-2 sm:px-4">

      {/* ── Page header ── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0 rounded-xl hover:bg-slate-100" onClick={() => router.push("/admin")}>
            <ArrowLeft size={17} />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">About Page</h1>
            <p className="text-xs text-slate-500 sm:text-sm">Manage your About page content</p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <Button variant="outline" size="sm" className="h-9 rounded-xl text-xs" onClick={() => window.open("/about", "_blank")}>
            <Eye size={13} className="mr-1.5" /> Preview
          </Button>
          <Button
            size="sm"
            className="h-9 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 px-4 text-xs text-white shadow-sm hover:shadow-md"
            onClick={save}
            disabled={saving}
          >
            <Save size={13} className="mr-1.5" /> {saving ? "Saving…" : "Save All"}
          </Button>
        </div>
      </div>

      {/* ── Section tabs ── */}
      <div className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-1 scrollbar-none">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm ${
              activeSection === s.id
                ? "bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm"
                : "text-slate-500 hover:bg-white hover:text-slate-800 hover:shadow-sm"
            }`}
          >
            {s.icon}
            {s.label}
          </button>
        ))}
      </div>

      {/* ══════════════ HERO ══════════════ */}
      {activeSection === "hero" && (
        <div className="space-y-5">
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-base"><User size={17} className="text-primary-600" /> Hero Section</CardTitle>
              <CardDescription>Top section of the About page — badges, heading, and profile image</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">

              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Badges <span className="text-slate-400">(comma-separated)</span></Label>
                <Input
                  className="rounded-xl border-slate-200 focus-visible:ring-primary-400"
                  value={content.hero.badges.join(", ")}
                  onChange={(e) => updateHero("badges", e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                  placeholder="Tech Expert, Youth Leader, Global Changemaker"
                />
                <p className="text-[11px] text-slate-400">Displayed as small tags above the heading</p>
              </div>

              <Separator className="bg-slate-100" />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium">Heading Line 1</Label>
                  <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.hero.headingLine1} onChange={(e) => updateHero("headingLine1", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium">Heading Line 2 <span className="text-slate-400">(name)</span></Label>
                  <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.hero.headingLine2} onChange={(e) => updateHero("headingLine2", e.target.value)} />
                </div>
              </div>

              <MarkdownEditor label="Subtitle" value={content.hero.subtitle} onChange={(v) => updateHero("subtitle", v)} rows={3} placeholder="Short intro paragraph below the heading" />

              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Tagline</Label>
                <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.hero.tagline} onChange={(e) => updateHero("tagline", e.target.value)} placeholder="One-liner shown at the bottom of the hero" />
              </div>

              <Separator className="bg-slate-100" />

              <div className="space-y-2">
                <Label className="text-sm font-medium">Profile Image</Label>
                <ImageUploader
                  value={profileImg}
                  onChange={(img) => { setProfileImg(img); updateHero("profileImage", img?.url ?? "") }}
                  folder="about"
                />
              </div>

              <Separator className="bg-slate-100" />

              <div className="grid gap-4 sm:grid-cols-2">
                {([["stat1Value", "stat1Label", "Stat Badge 1"], ["stat2Value", "stat2Label", "Stat Badge 2"]] as const).map(([valKey, labelKey, heading]) => (
                  <div key={heading} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">{heading}</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-xs">Value</Label>
                        <Input className="rounded-lg border-slate-200 focus-visible:ring-primary-400" value={content.hero[valKey]} onChange={(e) => updateHero(valKey, e.target.value)} placeholder="10+" />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">Label</Label>
                        <Input className="rounded-lg border-slate-200 focus-visible:ring-primary-400" value={content.hero[labelKey]} onChange={(e) => updateHero(labelKey, e.target.value)} placeholder="Years Experience" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </CardContent>
          </Card>
        </div>
      )}

      {/* ══════════════ BIOGRAPHY ══════════════ */}
      {activeSection === "biography" && (
        <div className="space-y-5">
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-base"><FileText size={17} className="text-primary-600" /> Biography</CardTitle>
              <CardDescription>Main biography text, mission, background, and motto</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium">Section Heading</Label>
                  <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.biography.sectionHeading} onChange={(e) => updateBio("sectionHeading", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium">Section Subheading</Label>
                  <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.biography.sectionSubheading} onChange={(e) => updateBio("sectionSubheading", e.target.value)} />
                </div>
              </div>

              <Separator className="bg-slate-100" />
              <MarkdownEditor label="Lead Paragraph" value={content.biography.leadParagraph} onChange={(v) => updateBio("leadParagraph", v)} rows={4} placeholder="Opening paragraph — sets the tone for the biography" />
              <MarkdownEditor label="Body Paragraphs" value={content.biography.bodyParagraphs} onChange={(v) => updateBio("bodyParagraphs", v)} rows={5} placeholder="Additional biography content" />
              <Separator className="bg-slate-100" />
              <MarkdownEditor label="Personal Mission" value={content.biography.personalMission} onChange={(v) => updateBio("personalMission", v)} rows={4} />
              <MarkdownEditor label="Background & Expertise" value={content.biography.backgroundExpertise} onChange={(v) => updateBio("backgroundExpertise", v)} rows={4} />
              <Separator className="bg-slate-100" />

              {/* Blockquote */}
              <div className="rounded-xl border border-primary-200 bg-primary-50/40 p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary-700">
                  <Quote size={15} /> Featured Quote
                </div>
                <MarkdownEditor label="Quote Text" value={content.biography.blockquote} onChange={(v) => updateBio("blockquote", v)} rows={3} />
                <div className="space-y-1.5">
                  <Label className="text-sm font-medium">Attribution</Label>
                  <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.biography.quoteAttribution} onChange={(e) => updateBio("quoteAttribution", e.target.value)} placeholder="— Name" />
                </div>
              </div>

              <Separator className="bg-slate-100" />

              {/* Core Motto */}
              <div className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100/60 p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Star size={15} className="text-amber-500" /> Core Motto
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium">Motto Label</Label>
                    <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.biography.coreMotto} onChange={(e) => updateBio("coreMotto", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium">Motto Text</Label>
                    <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.biography.mottoText} onChange={(e) => updateBio("mottoText", e.target.value)} />
                  </div>
                </div>
                <MarkdownEditor label="Motto Description" value={content.biography.mottoDescription} onChange={(v) => updateBio("mottoDescription", v)} rows={3} />
              </div>

            </CardContent>
          </Card>
        </div>
      )}

      {/* ══════════════ TIMELINE ══════════════ */}
      {activeSection === "timeline" && (
        <div className="space-y-5">
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base"><Clock size={17} className="text-primary-600" /> Career Timeline</CardTitle>
                  <CardDescription className="mt-0.5">Key milestones in the professional journey</CardDescription>
                </div>
                <Button size="sm" className="self-start rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm" onClick={addTimelineItem}>
                  <Plus size={14} className="mr-1.5" /> Add Milestone
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {content.timeline.length === 0 && (
                <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-200 py-12 text-slate-400">
                  <Clock size={30} className="mb-3 opacity-40" />
                  <p className="text-sm">No milestones yet</p>
                  <Button variant="link" size="sm" className="text-primary-600" onClick={addTimelineItem}>Add the first milestone</Button>
                </div>
              )}
              {content.timeline.map((item, idx) => (
                <div key={item.id} className="group relative rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex items-start gap-3">
                    <GripVertical size={15} className="mt-1 shrink-0 text-slate-300" />
                    <div className="flex-1 space-y-3 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">#{idx + 1}</span>
                        <select
                          value={item.category}
                          onChange={(e) => updateTimelineItem(item.id, { category: e.target.value })}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-400"
                        >
                          {timelineCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-[110px_1fr]">
                        <div className="space-y-1">
                          <Label className="text-xs font-medium text-slate-500">Year</Label>
                          <Input className="rounded-lg border-slate-200 focus-visible:ring-primary-400" value={item.year} onChange={(e) => updateTimelineItem(item.id, { year: e.target.value })} placeholder="2024" />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs font-medium text-slate-500">Title</Label>
                          <Input className="rounded-lg border-slate-200 focus-visible:ring-primary-400" value={item.title} onChange={(e) => updateTimelineItem(item.id, { title: e.target.value })} placeholder="Milestone title" />
                        </div>
                      </div>
                      <MarkdownEditor label="Description" value={item.description} onChange={(v) => updateTimelineItem(item.id, { description: v })} rows={2} placeholder="Describe this milestone" />
                    </div>
                    <button
                      onClick={() => removeTimelineItem(item.id)}
                      className="shrink-0 rounded-lg p-1.5 text-slate-300 opacity-0 transition-all hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* ══════════════ VALUES & VISION ══════════════ */}
      {activeSection === "values" && (
        <div className="space-y-5">
          {/* Core Values */}
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base"><Heart size={17} className="text-secondary-600" /> Core Values</CardTitle>
                  <CardDescription className="mt-0.5">Principles that guide every decision</CardDescription>
                </div>
                <Button size="sm" className="self-start rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm" onClick={addValueItem}>
                  <Plus size={14} className="mr-1.5" /> Add Value
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {content.values.map((val) => (
                  <div key={val.id} className="group relative rounded-xl border border-slate-200 bg-slate-50/60 p-4 transition-shadow hover:shadow-sm">
                    <div className="space-y-2.5">
                      <div className="space-y-1">
                        <Label className="text-xs font-medium text-slate-500">Name</Label>
                        <Input className="rounded-lg border-slate-200 focus-visible:ring-primary-400" value={val.name} onChange={(e) => updateValueItem(val.id, { name: e.target.value })} placeholder="Value name" />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs font-medium text-slate-500">Description</Label>
                        <Input className="rounded-lg border-slate-200 focus-visible:ring-primary-400" value={val.description} onChange={(e) => updateValueItem(val.id, { description: e.target.value })} placeholder="Short description" />
                      </div>
                    </div>
                    <button
                      onClick={() => removeValueItem(val.id)}
                      className="absolute right-2.5 top-2.5 rounded-lg p-1 text-slate-300 opacity-0 transition-all hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Vision */}
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-base"><Eye size={17} className="text-primary-600" /> Future Vision</CardTitle>
              <CardDescription>Long-term vision and aspirations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Vision Title</Label>
                <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.vision.title} onChange={(e) => updateVision("title", e.target.value)} />
              </div>
              <MarkdownEditor label="Vision Paragraph" value={content.vision.paragraph} onChange={(v) => updateVision("paragraph", v)} rows={3} />
              <Separator className="bg-slate-100" />
              <div className="space-y-2.5">
                <Label className="text-sm font-medium">Vision Bullet Points</Label>
                {content.vision.bullets.map((b, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-6 shrink-0 text-center text-xs font-semibold text-slate-400">{i + 1}.</span>
                    <Input
                      className="rounded-xl border-slate-200 focus-visible:ring-primary-400"
                      value={b}
                      onChange={(e) => { const bullets = [...content.vision.bullets]; bullets[i] = e.target.value; updateVision("bullets", bullets) }}
                    />
                    <button onClick={() => updateVision("bullets", content.vision.bullets.filter((_, j) => j !== i))} className="rounded-lg p-1.5 text-slate-300 hover:bg-red-50 hover:text-red-500">
                      <X size={13} />
                    </button>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="rounded-xl border-dashed text-slate-500 hover:border-primary-300 hover:text-primary-600" onClick={() => updateVision("bullets", [...content.vision.bullets, ""])}>
                  <Plus size={13} className="mr-1.5" /> Add Bullet
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ══════════════ DOWNLOADS ══════════════ */}
      {activeSection === "downloads" && (
        <div className="space-y-5">
          {/* CV */}
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-base"><Download size={17} className="text-primary-600" /> CV / Resume</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <MarkdownEditor label="Description" value={content.downloads.cvDescription} onChange={(v) => updateDownloads("cvDescription", v)} rows={3} />
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">CV File URL</Label>
                <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.downloads.cvFileUrl} onChange={(e) => updateDownloads("cvFileUrl", e.target.value)} placeholder="https://… (link to downloadable PDF)" />
              </div>
              <Separator className="bg-slate-100" />
              <div className="space-y-2.5">
                <Label className="text-sm font-medium">CV Highlights</Label>
                {content.downloads.cvHighlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={h} onChange={(e) => { const hl = [...content.downloads.cvHighlights]; hl[i] = e.target.value; updateDownloads("cvHighlights", hl) }} />
                    <button onClick={() => updateDownloads("cvHighlights", content.downloads.cvHighlights.filter((_, j) => j !== i))} className="rounded-lg p-1.5 text-slate-300 hover:bg-red-50 hover:text-red-500"><X size={13} /></button>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="rounded-xl border-dashed text-slate-500 hover:border-primary-300 hover:text-primary-600" onClick={() => updateDownloads("cvHighlights", [...content.downloads.cvHighlights, ""])}>
                  <Plus size={13} className="mr-1.5" /> Add Highlight
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Press Kit */}
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-base"><FileText size={17} className="text-primary-600" /> Press Kit</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <MarkdownEditor label="Description" value={content.downloads.pressKitDescription} onChange={(v) => updateDownloads("pressKitDescription", v)} rows={3} />
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Press Kit File URL</Label>
                <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={content.downloads.pressKitFileUrl} onChange={(e) => updateDownloads("pressKitFileUrl", e.target.value)} placeholder="https://… (link to press kit)" />
              </div>
              <Separator className="bg-slate-100" />
              <div className="space-y-2.5">
                <Label className="text-sm font-medium">Press Kit Contents</Label>
                {content.downloads.pressKitContents.map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Input className="rounded-xl border-slate-200 focus-visible:ring-primary-400" value={p} onChange={(e) => { const pc = [...content.downloads.pressKitContents]; pc[i] = e.target.value; updateDownloads("pressKitContents", pc) }} />
                    <button onClick={() => updateDownloads("pressKitContents", content.downloads.pressKitContents.filter((_, j) => j !== i))} className="rounded-lg p-1.5 text-slate-300 hover:bg-red-50 hover:text-red-500"><X size={13} /></button>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="rounded-xl border-dashed text-slate-500 hover:border-primary-300 hover:text-primary-600" onClick={() => updateDownloads("pressKitContents", [...content.downloads.pressKitContents, ""])}>
                  <Plus size={13} className="mr-1.5" /> Add Item
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Media Assets */}
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-base"><Download size={17} className="text-primary-600" /> Media Assets</CardTitle>
            </CardHeader>
            <CardContent>
              <MarkdownEditor label="Description" value={content.downloads.mediaDescription} onChange={(v) => updateDownloads("mediaDescription", v)} rows={3} />
            </CardContent>
          </Card>
        </div>
      )}

      {/* ── Floating Save Bar ── */}
      <FloatingSaveBar isDirty={isDirty} saving={saving} onSave={save} />
    </div>
  )
}
