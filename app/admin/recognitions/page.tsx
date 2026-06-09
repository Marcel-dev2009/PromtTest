"use client"

import { useEffect, useState, useMemo } from "react"
import Link from "next/link"
import { Plus, Search, Trophy, Star, ExternalLink, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type RecRow = { id: string; title: string; slug: string; type: string; category: string; year?: string; image_url?: string; is_featured: boolean }

export default function AdminRecognitionsPage() {
  const [items, setItems] = useState<RecRow[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")

  useEffect(() => {
    fetch("/api/recognitions").then(r => r.json()).then(j => { setItems(j.data || []); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let result = items
    if (search) { const s = search.toLowerCase(); result = result.filter(r => r.title.toLowerCase().includes(s) || r.category?.toLowerCase().includes(s)) }
    if (typeFilter !== "all") result = result.filter(r => r.type === typeFilter)
    return result
  }, [items, search, typeFilter])

  const typeColors: Record<string, string> = { award: "bg-amber-50 text-amber-700 border-amber-200", certification: "bg-blue-50 text-blue-700 border-blue-200", press: "bg-emerald-50 text-emerald-700 border-emerald-200" }

  if (loading) return <div className="space-y-4"><div className="h-8 w-48 bg-slate-200 rounded animate-pulse" /><div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-20 bg-slate-100 rounded-xl animate-pulse" />)}</div></div>

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Recognitions</h1>
          <p className="text-sm text-slate-500 mt-0.5">{items.length} recognitions &middot; {items.filter(r=>r.is_featured).length} featured</p>
        </div>
        <Button asChild className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm">
          <Link href="/admin/recognitions/create"><Plus size={16} className="mr-1.5" />New Recognition</Link>
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input placeholder="Search recognitions..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[160px]"><Filter size={14} className="mr-1.5 text-slate-400" /><SelectValue placeholder="Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="award">Awards</SelectItem>
            <SelectItem value="certification">Certifications</SelectItem>
            <SelectItem value="press">Press</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        {filtered.map(r => (
          <Link key={r.id} href={`/admin/recognitions/${r.id}`} className="group flex items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200/60 hover:ring-slate-300 hover:shadow-sm transition-all">
            {r.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={r.image_url} alt="" className="h-14 w-14 rounded-lg object-cover ring-1 ring-slate-200 shrink-0" />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-amber-50 text-amber-500 shrink-0"><Trophy size={22} /></div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-primary-600">{r.title}</p>
                {r.is_featured && <Star size={13} className="shrink-0 text-amber-400 fill-amber-400" />}
              </div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                <Badge variant="outline" className={`text-[10px] h-5 capitalize ${typeColors[r.type] || ""}`}>{r.type}</Badge>
                <Badge variant="outline" className="text-[10px] h-5">{r.category}</Badge>
                {r.year && <span className="text-[10px] text-slate-400">{r.year}</span>}
              </div>
            </div>
            <ExternalLink size={14} className="shrink-0 text-slate-300 group-hover:text-primary-500" />
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="rounded-xl bg-white p-12 text-center ring-1 ring-slate-200/60">
            <Trophy size={40} className="mx-auto text-slate-300 mb-3" />
            <p className="text-sm font-medium text-slate-500">{search ? "No recognitions match your search" : "No recognitions yet"}</p>
          </div>
        )}
      </div>
    </div>
  )
}
