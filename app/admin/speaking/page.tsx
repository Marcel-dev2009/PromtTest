"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Plus, Search, Mic2, Star, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"

const typeColors: Record<string, string> = {
  keynote: "bg-purple-100 text-purple-700",
  panel: "bg-blue-100 text-blue-700",
  workshop: "bg-amber-100 text-amber-700",
  fireside: "bg-orange-100 text-orange-700",
  webinar: "bg-emerald-100 text-emerald-700",
  talk: "bg-teal-100 text-teal-700",
  conference: "bg-indigo-100 text-indigo-700",
}

type SpeakingItem = {
  id: string
  title: string
  event: string
  event_type?: string
  date?: string
  location?: string
  status?: string
  is_featured?: boolean
  image_url?: string
  [key: string]: string | boolean | undefined
}

export default function AdminSpeakingPage() {
  const [items, setItems] = useState<SpeakingItem[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")

  useEffect(() => {
    fetch("/api/speaking")
      .then(r => r.json())
      .then(json => setItems(json.data || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const types = useMemo(() => [...new Set(items.map(i => i.event_type).filter((t): t is string => !!t))], [items])

  const filtered = useMemo(() => {
    let f = items
    if (search) {
      const q = search.toLowerCase()
      f = f.filter(i => i.title?.toLowerCase().includes(q) || i.event?.toLowerCase().includes(q) || i.location?.toLowerCase().includes(q))
    }
    if (typeFilter !== "all") f = f.filter(i => i.event_type === typeFilter)
    return f
  }, [items, search, typeFilter])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Speaking Engagements</h1>
          <p className="text-sm text-slate-500">{items.length} engagement{items.length !== 1 ? "s" : ""}</p>
        </div>
        <Button asChild className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm">
          <Link href="/admin/speaking/create"><Plus size={16} className="mr-1.5" />New Engagement</Link>
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input className="pl-9" placeholder="Search by title, event, location..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {types.map(t => <SelectItem key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400">
          <Mic2 size={48} strokeWidth={1} />
          <p className="mt-3 text-sm">No speaking engagements found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(item => (
            <Link key={item.id} href={`/admin/speaking/${item.id}`} className="group block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-sm">
              <div className="flex items-start gap-4">
                {item.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image_url} alt="" className="h-16 w-16 rounded-lg object-cover ring-1 ring-slate-200 shrink-0" />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                    <Mic2 size={24} className="text-slate-400" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-slate-900 group-hover:text-primary-600 transition-colors truncate">{item.title}</h3>
                    {item.is_featured && <Star size={14} className="text-amber-500 fill-amber-500 shrink-0" />}
                    {item.event_type && <Badge variant="secondary" className={`text-[10px] px-1.5 py-0 ${typeColors[item.event_type] || "bg-slate-100 text-slate-600"}`}>{item.event_type}</Badge>}
                    {item.status && <Badge variant="outline" className="text-[10px] px-1.5 py-0">{item.status}</Badge>}
                  </div>
                  <p className="text-sm text-slate-600 mt-0.5">{item.event}</p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-slate-400">
                    {item.date && <span className="flex items-center gap-1"><Calendar size={12} />{item.date}</span>}
                    {item.location && <span className="flex items-center gap-1"><MapPin size={12} />{item.location}</span>}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
