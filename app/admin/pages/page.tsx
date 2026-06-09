"use client"

import { useEffect, useMemo, useState, useCallback } from "react"
import { useToast } from "@/components/ui/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ImageUploader, type UploadedImage } from "@/components/ui/image-uploader"
import { Save, LayoutDashboard, Clock, Home, Search, ExternalLink } from "lucide-react"

/* ── Types ── */

type ComingSoonRow = {
  route: string
  enabled: boolean
  title?: string | null
  description?: string | null
  estimated_date?: string | null
  show_notify_me?: boolean | null
  updated_at?: string | null
}

type HeroContent = {
  headline?: string
  subheadline?: string
  ctaText?: string
  ctaLink?: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
  profileImage?: string
}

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

export default function AdminPagesContentPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)

  const [comingSoonRows, setComingSoonRows] = useState<ComingSoonRow[]>([])
  const [comingSoonSearch, setComingSoonSearch] = useState("")
  const [savingRoute, setSavingRoute] = useState<string | null>(null)

  const [hero, setHero] = useState<HeroContent>({})
  const [heroSaving, setHeroSaving] = useState(false)
  const [heroIsDirty, setHeroIsDirty] = useState(false)
  const [profileImg, setProfileImg] = useState<UploadedImage | null>(null)

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      try {
        const [csRes, heroRes] = await Promise.all([
          fetch("/api/coming-soon", { cache: "no-store" }),
          fetch("/api/site-content?key=home.hero", { cache: "no-store" }),
        ])
        const csJson   = await csRes.json()
        const heroJson = await heroRes.json()
        setComingSoonRows(Array.isArray(csJson.data) ? csJson.data : [])
        const heroData = (heroJson.data as HeroContent) || {}
        setHero(heroData)
        if (heroData.profileImage) setProfileImg({ url: heroData.profileImage, public_id: "" })
      } catch (e) {
        console.error(e)
        toast({ title: "Failed to load", description: "Could not load page settings." })
      } finally {
        setLoading(false)
      }
    })()
  }, [toast])

  /* Dirty-aware hero setter */
  const patchHero = useCallback((updater: (h: HeroContent) => HeroContent) => {
    setHero(prev => updater(prev))
    setHeroIsDirty(true)
  }, [])

  const filteredComingSoon = useMemo(() => {
    const s = comingSoonSearch.trim().toLowerCase()
    if (!s) return comingSoonRows
    return comingSoonRows.filter((r) => {
      const hay = `${r.route} ${r.title ?? ""} ${r.description ?? ""}`.toLowerCase()
      return hay.includes(s)
    })
  }, [comingSoonRows, comingSoonSearch])

  const updateComingSoon = (route: string, patch: Partial<ComingSoonRow>) => {
    setComingSoonRows((rows) => rows.map((r) => (r.route === route ? { ...r, ...patch } : r)))
  }

  const saveComingSoon = async (route: string) => {
    const row = comingSoonRows.find((r) => r.route === route)
    if (!row) return
    setSavingRoute(route)
    try {
      const res = await fetch("/api/coming-soon", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          route: row.route,
          enabled: !!row.enabled,
          title: row.title ?? null,
          description: row.description ?? null,
          estimated_date: row.estimated_date ?? null,
          show_notify_me: row.show_notify_me ?? true,
        }),
      })
      if (!res.ok) throw new Error("Failed")
      const json = await res.json()
      if (Array.isArray(json.data)) setComingSoonRows(json.data)
      toast({ title: "Saved", description: `${route} updated.` })
    } catch (e) {
      console.error(e)
      toast({ title: "Save failed", description: `Could not update ${route}.` })
    } finally {
      setSavingRoute(null)
    }
  }

  const saveHero = useCallback(async () => {
    setHeroSaving(true)
    try {
      const res = await fetch("/api/site-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "home.hero", content: hero }),
      })
      if (!res.ok) throw new Error("Failed")
      setHeroIsDirty(false)
      toast({ title: "Saved", description: "Home hero updated." })
    } catch (e) {
      console.error(e)
      toast({ title: "Save failed", description: "Could not update home hero." })
    } finally {
      setHeroSaving(false)
    }
  }, [hero, toast])

  /* ── Loading skeleton ── */
  if (loading) return (
    <div className="mx-auto max-w-5xl space-y-5 px-4">
      <Skeleton className="h-8 w-52 rounded-lg" />
      <Skeleton className="h-11 w-full rounded-xl" />
      <Skeleton className="h-72 w-full rounded-2xl" />
    </div>
  )

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-28 px-2 sm:px-4">

      {/* ── Page header ── */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2.5">
          <LayoutDashboard size={20} className="text-primary-600" />
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">Pages & Content</h1>
        </div>
        <p className="text-xs text-slate-500 sm:text-sm">
          Control Coming Soon pages and the Home Hero section
        </p>
      </div>

      <Tabs defaultValue="coming-soon" className="w-full">
        <TabsList className="flex gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
          <TabsTrigger
            value="coming-soon"
            className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary-600 data-[state=active]:to-secondary-600 data-[state=active]:text-white data-[state=active]:shadow-sm sm:text-sm"
          >
            <Clock size={14} /> Coming Soon
          </TabsTrigger>
          <TabsTrigger
            value="home-hero"
            className="flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary-600 data-[state=active]:to-secondary-600 data-[state=active]:text-white data-[state=active]:shadow-sm sm:text-sm"
          >
            <Home size={14} /> Home Hero
            {heroIsDirty && <span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-amber-400" />}
          </TabsTrigger>
        </TabsList>

        {/* ══ COMING SOON ══ */}
        <TabsContent value="coming-soon" className="mt-5">
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Clock size={17} className="text-primary-600" /> Coming Soon Controls
                  </CardTitle>
                  <CardDescription className="mt-0.5">
                    Toggle coming-soon mode per route and customise the message shown
                  </CardDescription>
                </div>
                <Badge variant="outline" className="self-start rounded-lg border-primary-200 bg-primary-50 text-primary-700 sm:self-auto">
                  {filteredComingSoon.length} route{filteredComingSoon.length !== 1 ? "s" : ""}
                </Badge>
              </div>

              <div className="relative mt-3 max-w-sm">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  value={comingSoonSearch}
                  onChange={(e) => setComingSoonSearch(e.target.value)}
                  placeholder="Search routes (e.g. /projects)"
                  className="rounded-xl border-slate-200 pl-8 text-sm focus-visible:ring-primary-400"
                />
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <div className="overflow-x-auto rounded-b-2xl">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50/80">
                      <TableHead className="w-[200px] pl-5 text-xs font-semibold text-slate-500">Route</TableHead>
                      <TableHead className="w-[110px] text-xs font-semibold text-slate-500">Enabled</TableHead>
                      <TableHead className="text-xs font-semibold text-slate-500">Title</TableHead>
                      <TableHead className="w-[150px] text-xs font-semibold text-slate-500">Est. Date</TableHead>
                      <TableHead className="w-[130px] text-xs font-semibold text-slate-500">Notify Me</TableHead>
                      <TableHead className="w-[110px] pr-5 text-xs font-semibold text-slate-500"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredComingSoon.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="py-12 text-center text-sm text-slate-400">
                          No routes found
                        </TableCell>
                      </TableRow>
                    )}
                    {filteredComingSoon.map((row) => (
                      <>
                        <TableRow key={row.route} className="border-b-0 hover:bg-slate-50/60">
                          <TableCell className="pl-5 font-mono text-xs text-slate-700">{row.route}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Switch
                                checked={!!row.enabled}
                                onCheckedChange={(v) => updateComingSoon(row.route, { enabled: v })}
                                className="data-[state=checked]:bg-primary-600"
                              />
                              <span className={`text-xs font-medium ${row.enabled ? "text-primary-700" : "text-slate-400"}`}>
                                {row.enabled ? "On" : "Off"}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Input
                              value={row.title ?? ""}
                              onChange={(e) => updateComingSoon(row.route, { title: e.target.value })}
                              placeholder="Coming Soon"
                              className="rounded-lg border-slate-200 text-sm focus-visible:ring-primary-400"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              value={row.estimated_date ?? ""}
                              onChange={(e) => updateComingSoon(row.route, { estimated_date: e.target.value })}
                              placeholder="Q2 2026"
                              className="rounded-lg border-slate-200 text-sm focus-visible:ring-primary-400"
                            />
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Switch
                                checked={row.show_notify_me ?? true}
                                onCheckedChange={(v) => updateComingSoon(row.route, { show_notify_me: v })}
                                className="data-[state=checked]:bg-primary-600"
                              />
                              <span className="text-xs text-slate-500">
                                {(row.show_notify_me ?? true) ? "Shown" : "Hidden"}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="pr-5">
                            <Button
                              size="sm"
                              onClick={() => saveComingSoon(row.route)}
                              disabled={savingRoute === row.route}
                              className="rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 px-3 text-xs text-white shadow-sm hover:shadow-md"
                            >
                              <Save size={11} className="mr-1" />
                              {savingRoute === row.route ? "Saving…" : "Save"}
                            </Button>
                          </TableCell>
                        </TableRow>
                        <TableRow key={`${row.route}-desc`} className="border-b border-slate-100">
                          <TableCell colSpan={6} className="bg-slate-50/40 pb-4 pl-5 pt-2 pr-5">
                            <div className="space-y-1.5">
                              <Label className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Description</Label>
                              <Textarea
                                value={row.description ?? ""}
                                onChange={(e) => updateComingSoon(row.route, { description: e.target.value })}
                                placeholder="Describe what's coming on this page…"
                                rows={2}
                                className="rounded-xl border-slate-200 text-sm focus-visible:ring-primary-400"
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      </>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ══ HOME HERO ══ */}
        <TabsContent value="home-hero" className="mt-5">
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Home size={17} className="text-primary-600" /> Home Page — Hero Section
                  </CardTitle>
                  <CardDescription className="mt-0.5">
                    Edit the headline, subheadline, CTAs, and profile image for the home page hero
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <Button variant="outline" size="sm" className="h-8 rounded-xl text-xs" onClick={() => window.open("/", "_blank")}>
                    <ExternalLink size={12} className="mr-1.5" /> Preview
                  </Button>
                  <Button
                    size="sm"
                    className="h-8 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 text-xs text-white shadow-sm hover:shadow-md"
                    onClick={saveHero}
                    disabled={heroSaving}
                  >
                    <Save size={12} className="mr-1.5" />
                    {heroSaving ? "Saving…" : "Save Hero"}
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5">

              {/* Headline */}
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Headline</Label>
                <Input
                  value={hero.headline ?? ""}
                  onChange={(e) => patchHero((h) => ({ ...h, headline: e.target.value }))}
                  placeholder="Your name or tagline"
                  className="rounded-xl border-slate-200 focus-visible:ring-primary-400"
                />
              </div>

              {/* Subheadline */}
              <div className="space-y-1.5">
                <Label className="text-sm font-medium">Subheadline</Label>
                <Textarea
                  value={hero.subheadline ?? ""}
                  onChange={(e) => patchHero((h) => ({ ...h, subheadline: e.target.value }))}
                  rows={4}
                  placeholder="A short compelling paragraph below the headline"
                  className="rounded-xl border-slate-200 focus-visible:ring-primary-400"
                />
              </div>

              <Separator className="bg-slate-100" />

              {/* Profile Image */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Profile Image</Label>
                <ImageUploader
                  value={profileImg}
                  onChange={(img) => {
                    setProfileImg(img)
                    patchHero((h) => ({ ...h, profileImage: img?.url ?? "" }))
                  }}
                  folder="site"
                />
                {hero.profileImage && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={hero.profileImage}
                    alt="Profile preview"
                    className="mt-2 h-20 w-20 rounded-full object-cover ring-2 ring-primary-200 shadow-sm"
                  />
                )}
              </div>

              <Separator className="bg-slate-100" />

              {/* CTA buttons */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Call-to-Action Buttons</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-3 rounded-xl border border-primary-100 bg-primary-50/40 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-primary-600">Primary CTA</p>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-medium">Button Text</Label>
                      <Input
                        value={hero.ctaText ?? ""}
                        onChange={(e) => patchHero((h) => ({ ...h, ctaText: e.target.value }))}
                        placeholder="Explore My Work"
                        className="rounded-lg border-slate-200 focus-visible:ring-primary-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-medium">Button Link</Label>
                      <Input
                        value={hero.ctaLink ?? ""}
                        onChange={(e) => patchHero((h) => ({ ...h, ctaLink: e.target.value }))}
                        placeholder="/projects"
                        className="rounded-lg border-slate-200 focus-visible:ring-primary-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">Secondary CTA</p>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-medium">Button Text</Label>
                      <Input
                        value={hero.secondaryCtaText ?? ""}
                        onChange={(e) => patchHero((h) => ({ ...h, secondaryCtaText: e.target.value }))}
                        placeholder="About Me"
                        className="rounded-lg border-slate-200 focus-visible:ring-primary-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-medium">Button Link</Label>
                      <Input
                        value={hero.secondaryCtaLink ?? ""}
                        onChange={(e) => patchHero((h) => ({ ...h, secondaryCtaLink: e.target.value }))}
                        placeholder="/about"
                        className="rounded-lg border-slate-200 focus-visible:ring-primary-400"
                      />
                    </div>
                  </div>
                </div>
              </div>

            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* ── Floating Save Bar (hero only) ── */}
      <FloatingSaveBar isDirty={heroIsDirty} saving={heroSaving} onSave={saveHero} />
    </div>
  )
}
