"use client"

import { useEffect, useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import {
  BarChart3, Eye, Download, ShoppingCart, Users,
  Clock, RefreshCw, ToggleLeft, FileText, TrendingUp,
} from "lucide-react"
import { products } from "@/data/vault-data"

/* ── Types ── */

interface ProductStat {
  product_id: string
  product_title: string
  views: number
  download_clicks: number
  format_selects: number
  purchase_clicks: number
  last_activity: string | null
}

interface Interaction {
  id: string
  product_id: string
  product_title: string
  action: string
  format_selected: string | null
  user_name: string | null
  user_email: string | null
  created_at: string
}

interface Lead {
  id: string
  product_id: string
  product_title: string
  name: string
  email: string
  phone: string
  how_heard: string | null
  format_selected: string | null
  created_at: string
}

const ACTION_LABELS: Record<string, { label: string; color: string }> = {
  view:           { label: "View",            color: "bg-blue-100 text-blue-700" },
  download_click: { label: "Download Click",  color: "bg-green-100 text-green-700" },
  format_select:  { label: "Format Select",   color: "bg-purple-100 text-purple-700" },
  purchase_click: { label: "Purchase Click",  color: "bg-amber-100 text-amber-700" },
}

function fmt(dt: string | null) {
  if (!dt) return "—"
  return new Date(dt).toLocaleString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  })
}

/* ── Modal toggle component ── */

function ModalToggle() {
  const [enabled, setEnabled] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [loaded, setLoaded]   = useState(false)

  useEffect(() => {
    fetch("/api/site-content?key=settings.download-modal", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => {
        setEnabled(j?.data?.enabled !== false)
        setLoaded(true)
      })
      .catch(() => setLoaded(true))
  }, [])

  const toggle = async (val: boolean) => {
    setEnabled(val)
    setSaving(true)
    try {
      await fetch("/api/site-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "settings.download-modal", content: { enabled: val } }),
      })
    } catch {}
    finally { setSaving(false) }
  }

  if (!loaded) return <Skeleton className="h-8 w-44 rounded-xl" />

  return (
    <div className="flex items-center gap-3">
      <Switch
        checked={enabled}
        onCheckedChange={toggle}
        disabled={saving}
        className="data-[state=checked]:bg-primary-600"
      />
      <div>
        <p className="text-sm font-medium text-slate-800">
          Lead Capture Modal{" "}
          <Badge
            className={`ml-1 text-[10px] font-semibold ${
              enabled ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
            }`}
          >
            {enabled ? "ON" : "OFF"}
          </Badge>
        </p>
        <p className="text-xs text-slate-500">
          {enabled
            ? "Users must fill in their details before downloading"
            : "Users proceed straight to checkout after choosing a format"}
        </p>
      </div>
    </div>
  )
}

/* ── Main page ── */

export default function ProductStatusPage() {
  const [stats, setStats]               = useState<ProductStat[]>([])
  const [interactions, setInteractions] = useState<Interaction[]>([])
  const [leads, setLeads]               = useState<Lead[]>([])
  const [loading, setLoading]           = useState(true)
  const [activeProduct, setActiveProduct] = useState<string | null>(null)
  const [activeTab, setActiveTab]       = useState<"activity" | "leads">("activity")

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [statsRes, interRes, leadsRes] = await Promise.all([
        fetch("/api/product-interactions", { cache: "no-store" }),
        activeProduct
          ? fetch(`/api/product-interactions?productId=${activeProduct}`, { cache: "no-store" })
          : fetch("/api/product-interactions", { cache: "no-store" }),
        activeProduct
          ? fetch(`/api/product-leads?productId=${activeProduct}`, { cache: "no-store" })
          : fetch("/api/product-leads", { cache: "no-store" }),
      ])
      const statsJson  = await statsRes.json()
      const interJson  = await interRes.json()
      const leadsJson  = await leadsRes.json()
      setStats(Array.isArray(statsJson.data) ? statsJson.data : [])
      setInteractions(Array.isArray(interJson.data) ? interJson.data : [])
      setLeads(Array.isArray(leadsJson.data) ? leadsJson.data : [])
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }, [activeProduct])

  useEffect(() => { load() }, [load])

  // Merge static products with live stats
  const allProducts = products.map((p) => {
    const s = stats.find((st) => st.product_id === p.id)
    return {
      id: p.id,
      title: p.title,
      type: p.type,
      category: p.category,
      views:           s ? Number(s.views)           : 0,
      download_clicks: s ? Number(s.download_clicks) : 0,
      format_selects:  s ? Number(s.format_selects)  : 0,
      purchase_clicks: s ? Number(s.purchase_clicks) : 0,
      last_activity:   s?.last_activity ?? null,
    }
  })

  const selectedProduct = activeProduct ? allProducts.find((p) => p.id === activeProduct) : null
  const displayedInteractions = activeProduct
    ? interactions
    : interactions.slice(0, 50)
  const displayedLeads = activeProduct ? leads : leads.slice(0, 50)

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-12 px-2 sm:px-4">

      {/* ── Header ── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <BarChart3 size={20} className="text-primary-600" />
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">Product Status</h1>
            <p className="text-xs text-slate-500">Monitor activity, leads, and settings for all vault products</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="self-start rounded-xl text-xs sm:self-auto"
          onClick={load}
          disabled={loading}
        >
          <RefreshCw size={13} className={`mr-1.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* ── Modal toggle ── */}
      <Card className="rounded-2xl border-slate-200 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <ToggleLeft size={17} className="text-primary-600" /> Download Lead Capture
          </CardTitle>
          <CardDescription>
            Control whether users see the information form before downloading a product
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ModalToggle />
        </CardContent>
      </Card>

      {/* ── Product overview grid ── */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-slate-500 uppercase tracking-wider">All Products</h2>
        {loading ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-36 rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {allProducts.map((p) => (
              <button
                key={p.id}
                onClick={() => setActiveProduct(activeProduct === p.id ? null : p.id)}
                className={`rounded-2xl border p-4 text-left transition-all shadow-sm hover:shadow-md ${
                  activeProduct === p.id
                    ? "border-primary-300 bg-gradient-to-br from-primary-50 to-secondary-50 ring-1 ring-primary-200"
                    : "border-slate-200 bg-white hover:border-primary-200"
                }`}
              >
                <div className="mb-3 flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900 leading-snug">{p.title}</p>
                  <Badge className="shrink-0 text-[10px] bg-slate-100 text-slate-600 capitalize">{p.type}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <StatPill icon={<Eye size={11} />} label="Views" value={p.views} color="text-blue-600" />
                  <StatPill icon={<Download size={11} />} label="Downloads" value={p.download_clicks} color="text-green-600" />
                  <StatPill icon={<TrendingUp size={11} />} label="Formats" value={p.format_selects} color="text-purple-600" />
                  <StatPill icon={<ShoppingCart size={11} />} label="Purchases" value={p.purchase_clicks} color="text-amber-600" />
                </div>
                {p.last_activity && (
                  <p className="mt-2.5 flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock size={10} /> Last activity: {fmt(p.last_activity)}
                  </p>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Detail panel ── */}
      {selectedProduct && (
        <Card className="rounded-2xl border-primary-200 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">{selectedProduct.title}</CardTitle>
              <button
                onClick={() => setActiveProduct(null)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Clear filter ✕
              </button>
            </div>
          </CardHeader>
          <CardContent className="space-y-1 pb-2">
            <div className="flex gap-1 overflow-x-auto">
              {(["activity", "leads"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activeTab === t
                      ? "bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  {t === "activity" ? "Activity Log" : "Lead Captures"}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* ── Activity log ── */}
      {activeTab === "activity" && (
        <Card className="rounded-2xl border-slate-200 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock size={16} className="text-primary-600" />
              {selectedProduct ? `Activity — ${selectedProduct.title}` : "Recent Activity (all products)"}
            </CardTitle>
            <CardDescription>{displayedInteractions.length} event{displayedInteractions.length !== 1 ? "s" : ""}</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="space-y-2 p-4">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-10 rounded-lg" />)}</div>
            ) : displayedInteractions.length === 0 ? (
              <div className="py-16 text-center text-sm text-slate-400">
                No activity recorded yet. Activity is tracked when users view or interact with products.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/80">
                      <th className="py-2.5 pl-5 pr-3 text-left text-xs font-semibold text-slate-500">Product</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500">Action</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500">Format</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500">User</th>
                      <th className="py-2.5 pl-3 pr-5 text-left text-xs font-semibold text-slate-500">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {displayedInteractions.map((row) => {
                      const meta = ACTION_LABELS[row.action] ?? { label: row.action, color: "bg-slate-100 text-slate-600" }
                      return (
                        <tr key={row.id} className="hover:bg-slate-50/60">
                          <td className="py-2.5 pl-5 pr-3 text-xs font-medium text-slate-700 max-w-[160px] truncate">
                            {row.product_title ?? row.product_id}
                          </td>
                          <td className="px-3 py-2.5">
                            <span className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold ${meta.color}`}>
                              {meta.label}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 text-xs text-slate-500">{row.format_selected ?? "—"}</td>
                          <td className="px-3 py-2.5 text-xs text-slate-500">{row.user_name ?? row.user_email ?? "—"}</td>
                          <td className="py-2.5 pl-3 pr-5 text-xs text-slate-400 whitespace-nowrap">{fmt(row.created_at)}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ── Leads table ── */}
      {activeTab === "leads" && (
        <Card className="rounded-2xl border-slate-200 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Users size={16} className="text-primary-600" />
              {selectedProduct ? `Leads — ${selectedProduct.title}` : "All Leads"}
            </CardTitle>
            <CardDescription>{displayedLeads.length} lead{displayedLeads.length !== 1 ? "s" : ""} captured</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="space-y-2 p-4">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-10 rounded-lg" />)}</div>
            ) : displayedLeads.length === 0 ? (
              <div className="py-16 text-center text-sm text-slate-400">
                No leads captured yet. Enable the Lead Capture Modal above to start collecting user details.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/80">
                      <th className="py-2.5 pl-5 pr-3 text-left text-xs font-semibold text-slate-500">Name</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500">Email</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500">Phone</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500">Product</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500">Format</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500">How Heard</th>
                      <th className="py-2.5 pl-3 pr-5 text-left text-xs font-semibold text-slate-500">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {displayedLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50/60">
                        <td className="py-2.5 pl-5 pr-3 text-xs font-medium text-slate-800">{lead.name}</td>
                        <td className="px-3 py-2.5 text-xs text-slate-600">{lead.email}</td>
                        <td className="px-3 py-2.5 text-xs text-slate-600">{lead.phone}</td>
                        <td className="px-3 py-2.5 text-xs text-slate-500 max-w-[140px] truncate">{lead.product_title}</td>
                        <td className="px-3 py-2.5">
                          {lead.format_selected ? (
                            <span className="inline-flex rounded-md bg-primary-50 px-2 py-0.5 text-[11px] font-semibold text-primary-700">
                              {lead.format_selected}
                            </span>
                          ) : "—"}
                        </td>
                        <td className="px-3 py-2.5 text-xs text-slate-500">{lead.how_heard ?? "—"}</td>
                        <td className="py-2.5 pl-3 pr-5 text-xs text-slate-400 whitespace-nowrap">{fmt(lead.created_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* ── Summary stats (all products, no filter) ── */}
      {!selectedProduct && !loading && stats.length > 0 && (
        <Card className="rounded-2xl border-slate-200 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <FileText size={16} className="text-primary-600" /> Overall Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Total Views",     icon: <Eye size={16} />,          value: stats.reduce((a, s) => a + Number(s.views), 0),           color: "text-blue-600 bg-blue-50" },
                { label: "Download Clicks", icon: <Download size={16} />,     value: stats.reduce((a, s) => a + Number(s.download_clicks), 0), color: "text-green-600 bg-green-50" },
                { label: "Format Selects",  icon: <TrendingUp size={16} />,   value: stats.reduce((a, s) => a + Number(s.format_selects), 0),  color: "text-purple-600 bg-purple-50" },
                { label: "Purchase Clicks", icon: <ShoppingCart size={16} />, value: stats.reduce((a, s) => a + Number(s.purchase_clicks), 0), color: "text-amber-600 bg-amber-50" },
              ].map((s) => (
                <div key={s.label} className={`rounded-xl p-4 ${s.color.split(" ")[1]}`}>
                  <div className={`mb-1.5 ${s.color.split(" ")[0]}`}>{s.icon}</div>
                  <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                  <p className="text-xs font-medium text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function StatPill({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5">
      <span className={color}>{icon}</span>
      <span className="text-[11px] font-medium text-slate-500">{label}</span>
      <span className="ml-auto text-xs font-bold text-slate-800">{value}</span>
    </div>
  )
}
