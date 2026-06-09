"use client"

import { useEffect, useState, useMemo } from "react"
import Link from "next/link"
import { Plus, Search, FolderKanban, Star, ExternalLink, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type ProjectRow = {
  id: string; title: string; slug: string; category: string; status: string;
  image_url?: string; featured: boolean; showcase_featured: boolean; year?: string; tags?: string[]
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectRow[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

  useEffect(() => {
    fetch("/api/projects").then(r => r.json()).then(j => { setProjects(j.data || []); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  const categories = useMemo(() => [...new Set(projects.map(p => p.category).filter(Boolean))], [projects])
  const statuses = useMemo(() => [...new Set(projects.map(p => p.status).filter(Boolean))], [projects])

  const filtered = useMemo(() => {
    let result = projects
    if (search) {
      const s = search.toLowerCase()
      result = result.filter(p => p.title.toLowerCase().includes(s) || p.category?.toLowerCase().includes(s) || p.slug.toLowerCase().includes(s))
    }
    if (statusFilter !== "all") result = result.filter(p => p.status === statusFilter)
    if (categoryFilter !== "all") result = result.filter(p => p.category === categoryFilter)
    return result
  }, [projects, search, statusFilter, categoryFilter])

  if (loading) return (
    <div className="space-y-4">
      <div className="h-8 w-48 bg-slate-200 rounded animate-pulse" />
      <div className="space-y-3">{[1,2,3,4].map(i => <div key={i} className="h-20 bg-slate-100 rounded-xl animate-pulse" />)}</div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
          <p className="text-sm text-slate-500 mt-0.5">{projects.length} projects &middot; {projects.filter(p=>p.featured||p.showcase_featured).length} featured</p>
        </div>
        <Button asChild className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm">
          <Link href="/admin/projects/create"><Plus size={16} className="mr-1.5" />New Project</Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input placeholder="Search projects..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
        <div className="flex gap-2">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[160px]"><Filter size={14} className="mr-1.5 text-slate-400" /><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {statuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results count */}
      {(search || statusFilter !== "all" || categoryFilter !== "all") && (
        <p className="text-xs text-slate-500">{filtered.length} of {projects.length} projects shown</p>
      )}

      {/* Project Cards */}
      <div className="space-y-2">
        {filtered.map(p => (
          <Link
            key={p.id}
            href={`/admin/projects/${p.id}`}
            className="group flex items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200/60 hover:ring-slate-300 hover:shadow-sm transition-all"
          >
            {p.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image_url} alt="" className="h-14 w-14 rounded-lg object-cover ring-1 ring-slate-200 shrink-0" />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-slate-100 text-slate-400 shrink-0">
                <FolderKanban size={22} />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-primary-600">{p.title}</p>
                {(p.featured || p.showcase_featured) && <Star size={13} className="shrink-0 text-amber-400 fill-amber-400" />}
              </div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                <Badge variant="outline" className="text-[10px] h-5">{p.category}</Badge>
                <Badge
                  className={`text-[10px] h-5 ${
                    p.status === "Completed" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                    p.status === "In Progress" ? "bg-blue-50 text-blue-700 border-blue-200" :
                    "bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                  variant="outline"
                >{p.status}</Badge>
                {p.year && <span className="text-[10px] text-slate-400">{p.year}</span>}
              </div>
            </div>
            <ExternalLink size={14} className="shrink-0 text-slate-300 group-hover:text-primary-500" />
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="rounded-xl bg-white p-12 text-center ring-1 ring-slate-200/60">
            <FolderKanban size={40} className="mx-auto text-slate-300 mb-3" />
            <p className="text-sm font-medium text-slate-500">{search ? "No projects match your search" : "No projects yet"}</p>
            {!search && <p className="text-xs text-slate-400 mt-1">Create your first project to get started</p>}
          </div>
        )}
      </div>
    </div>
  )
}
