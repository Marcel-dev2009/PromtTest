"use client"

import { useState, useEffect } from "react"
import {
  Users,
  BookOpen,
  Building2,
  Plus,
  Search,
  Download,
  BarChart3,
  Clock,
  CheckCircle,
  ArrowUpRight,
  RefreshCw,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
// Removed extra TTAHeader navigation per requirements
// Helpers for derived display values
function deriveAgeRange(age?: number | null): string | null {
  if (age == null) return null
  if (age >= 30) return '30+'
  if (age >= 27) return '27-30 years'
  if (age >= 23) return '23-26 years'
  if (age >= 19) return '19-22 years'
  if (age >= 17) return '17-18 years'
  if (age >= 14) return '14-16 years'
  if (age >= 11) return '11-13 years'
  if (age >= 7) return '7-10 years'
  return String(age)
}

interface SortableThProps { label: string; col: string; disableSort?: boolean }
function SortableTh({ label, col, disableSort }: SortableThProps) {
  const ctx = (globalThis as any)._ttaAdminCtx as undefined | { sortBy: string; sortDir: string; setSortBy: any; setSortDir: any; fetchData: any }
  if (!ctx || disableSort) return <th className="text-left p-4 text-purple-300 font-medium">{label}</th>
  const active = ctx.sortBy === col
  return (
    <th className="text-left p-4 text-purple-300 font-medium">
      <button
        type="button"
        onClick={() => {
          if (active) {
            ctx.setSortDir((d: string) => (d === 'asc' ? 'desc' : 'asc'))
          } else {
            ctx.setSortBy(col)
            ctx.setSortDir('desc')
          }
          ctx.fetchData()
        }}
        className="inline-flex items-center gap-1 hover:text-white"
      >
        <span>{label}</span>
        {active && <span className="text-xs">{ctx.sortDir === 'asc' ? '▲' : '▼'}</span>}
      </button>
    </th>
  )
}

type Tab = "dashboard" | "courses" | "registrations" | "partners" | "settings"

interface Registration {
  id: string
  name?: string | null
  full_name?: string | null
  phone: string
  email?: string | null
  school?: string | null
  age?: number | null
  age_range?: string | null
  heard_about?: string | null
  hear_about_us?: string | null
  has_card: boolean
  guardian_name?: string | null
  guardian_phone?: string | null
  visit_count?: number | null
  visits?: number | null
  created_at?: string
  registered_at?: string
  last_visit?: string | null
}

interface Course {
  id: string
  title: string
  description: string
  category: string
  age_group: string
  difficulty: string
  duration: string
  free_url: string | null
  paid_url: string | null
  thumbnail: string
  provider: string
  is_active: boolean
}

interface Partner {
  id: string
  name: string
  logo: string
  website: string | null
  is_active: boolean
}

export default function TTAAdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard")
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(20)
  const [total, setTotal] = useState(0)
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const [sourceFilter, setSourceFilter] = useState<string>('')
  const [hasCardFilter, setHasCardFilter] = useState<string>('')
  const [dateStart, setDateStart] = useState<string>('')
  const [dateEnd, setDateEnd] = useState<string>('')
  const [courses, setCourses] = useState<Course[]>([])
  const [partners, setPartners] = useState<Partner[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<'last_visit'|'created_at'|'name'|'phone'|'email'|'school'|'age'|'visits'|'has_card'|'heard_about'>('last_visit')
  const [sortDir, setSortDir] = useState<'asc'|'desc'>('desc')
  const [recent, setRecent] = useState<any[]>([])

  // Modal states
  const [showCourseModal, setShowCourseModal] = useState(false)
  const [showPartnerModal, setShowPartnerModal] = useState(false)
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null)

  // Stats
  const [stats, setStats] = useState({
    totalRegistrations: 0,
    todayRegistrations: 0,
    totalCourses: 0,
    totalPartners: 0,
    cardHolders: 0,
    returningVisitors: 0,
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const qs = new URLSearchParams({ page: String(page), limit: String(limit), search: searchQuery, sort_by: sortBy, sort_dir: sortDir })
      if (sourceFilter) qs.set('source', sourceFilter)
      if (hasCardFilter) qs.set('has_card', hasCardFilter)
      if (dateStart) qs.set('date_start', dateStart)
      if (dateEnd) qs.set('date_end', dateEnd)

      const [coursesRes, partnersRes, visitorsRes, recentRes] = await Promise.all([
        fetch("/api/tta/courses", { cache: "no-store" }),
        fetch("/api/tta/partners", { cache: "no-store" }),
        fetch(`/api/tta/visitors?${qs.toString()}`, { cache: "no-store" }),
        fetch(`/api/tta/visitors?${new URLSearchParams({ page: '1', limit: '5', sort_by: 'created_at', sort_dir: 'desc' }).toString()}`, { cache: "no-store" }),
      ])

      const coursesJson = coursesRes.ok ? await coursesRes.json() : { data: [] }
      const partnersJson = partnersRes.ok ? await partnersRes.json() : { data: [] }
      const visitorsJson = visitorsRes.ok ? await visitorsRes.json() : { data: [], stats: { total: 0, returning: 0 } }
      const recentJson = recentRes.ok ? await recentRes.json() : { data: [] }

      setCourses(coursesJson.data || [])
      setPartners(partnersJson.data || [])
      setRegistrations(visitorsJson.data || [])
      setTotal(visitorsJson.stats?.total || 0)
      setRecent(recentJson.data || [])

      const today = new Date().toDateString()
      const todayRegistrations = (visitorsJson.data || []).filter((v: any) => new Date(v.created_at).toDateString() === today).length
      const cardHolders = (visitorsJson.data || []).filter((v: any) => v.has_card).length
      setStats({
        totalRegistrations: visitorsJson.stats?.total || 0,
        todayRegistrations,
        totalCourses: (coursesJson.data || []).length,
        totalPartners: (partnersJson.data || []).length,
        cardHolders,
        returningVisitors: visitorsJson.stats?.returning || 0,
      })
    } finally {
      setIsLoading(false)
    }
  }

  const tabs = [
    { id: "dashboard" as Tab, label: "Dashboard", icon: BarChart3 },
    { id: "courses" as Tab, label: "Courses", icon: BookOpen },
    { id: "registrations" as Tab, label: "Registrations", icon: Users },
    { id: "partners" as Tab, label: "Partners", icon: Building2 },
    { id: "settings" as Tab, label: "Settings", icon: Settings },
  ]

  const uploadToCloudinary = async (file: File, folder = "tta") => {
    const signRes = await fetch("/api/cloudinary/sign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folder }),
    })
    const { signature, timestamp, apiKey, cloudName } = await signRes.json()

    const formData = new FormData()
    formData.append("file", file)
    formData.append("api_key", apiKey)
    formData.append("timestamp", String(timestamp))
    formData.append("signature", signature)
    formData.append("folder", folder)

    const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, {
      method: "POST",
      body: formData,
    })
    const data = await uploadRes.json()
    return data.secure_url as string
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900">

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">TTA Admin Portal</h1>
            <p className="text-purple-300">Manage courses, registrations, and partners</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchData}
              className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20 bg-transparent"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 bg-purple-900/50 backdrop-blur-sm rounded-2xl p-2 border border-purple-500/30">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id ? "bg-purple-500 text-white" : "text-purple-300 hover:bg-purple-800/50"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <StatCard label="Total Registrations" value={stats.totalRegistrations} icon={Users} color="purple" />
              <StatCard label="Today" value={stats.todayRegistrations} icon={Clock} color="cyan" />
              <StatCard label="Card Holders" value={stats.cardHolders} icon={CheckCircle} color="green" />
              <StatCard label="Returning" value={stats.returningVisitors} icon={ArrowUpRight} color="orange" />
              <StatCard label="Courses" value={stats.totalCourses} icon={BookOpen} color="blue" />
              <StatCard label="Partners" value={stats.totalPartners} icon={Building2} color="pink" />
            </div>

            {/* Recent Activity */}
            <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Recent Registrations</h3>
              {recent.length === 0 ? (
                <div className="text-center py-12 text-purple-400">
                  <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No recent registrations</p>
                </div>
              ) : (
                <ul className="divide-y divide-purple-500/20">
                  {recent.map((v:any) => (
                    <li key={v.id} className="py-3 flex items-center justify-between">
                      <div>
                        <div className="text-white font-medium">{v.name || '-'}</div>
                        <div className="text-purple-300 text-sm">{v.phone} • {v.email || '-'} • {v.school || '-'}</div>
                      </div>
                      <div className="text-purple-400 text-sm">{new Date(v.created_at).toLocaleString()}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === "courses" && (
          <div className="space-y-6">
            {/* Actions Bar */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
                <Input
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
                />
              </div>
              <Button
                onClick={() => {
                  setEditingCourse(null)
                  setShowCourseModal(true)
                }}
                className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Course
              </Button>
            </div>

            {/* Courses List */}
            <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 overflow-hidden">
              {courses.length === 0 ? (
                <div className="text-center py-12 text-purple-400">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="mb-4">No courses added yet</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {courses
                    .filter((c) =>
                      [c.title, c.description, c.category].filter(Boolean).join(" ").toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map((course) => (
                      <div
                        key={course.id}
                        className="bg-purple-800/50 rounded-2xl border border-purple-500/20 overflow-hidden hover:border-purple-400/50 transition-all"
                      >
                        {course.thumbnail && (
                          <div className="h-32 overflow-hidden">
                            <img
                              src={course.thumbnail}
                              alt={course.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="p-4">
                          <h4 className="text-white font-bold text-lg mb-1">{course.title}</h4>
                          <p className="text-purple-300 text-sm mb-2 line-clamp-2">{course.description}</p>
                          <div className="flex items-center gap-2 mb-3 text-xs text-purple-400">
                            {course.category && <span className="px-2 py-1 bg-purple-700/50 rounded">{course.category}</span>}
                            {course.provider && <span className="px-2 py-1 bg-purple-700/50 rounded">{course.provider}</span>}
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setEditingCourse(course)
                                setShowCourseModal(true)
                              }}
                              className="flex-1 border-purple-500/50 text-purple-200 hover:bg-purple-500/20"
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={async () => {
                                if (confirm("Delete this course?")) {
                                  await fetch(`/api/tta/courses/${course.id}`, { method: "DELETE" })
                                  await fetchData()
                                }
                              }}
                              className="border-red-500/50 text-red-300 hover:bg-red-500/20"
                            >
                              Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Registrations Tab */}
        {activeTab === "registrations" && (
          <div className="space-y-6">
            {/* Actions Bar */}
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
                <Input
                  placeholder="Search by name, phone, or school..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
                />
              </div>
              <Button
                variant="outline"
                className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20 bg-transparent"
                onClick={() => {
                  const csv = [
                    ["Name", "Phone", "Email", "Age", "School", "Source", "Card", "Visits", "Registered", "Last Visit"].join(","),
                    ...registrations.map((r) =>
                      [
                        r.full_name || "-",
                        r.phone,
                        r.email || "-",
                        r.age_range || (r as any).age || "-",
                        r.school || "-",
                        r.hear_about_us || (r as any).heard_about || "-",
                        r.has_card ? "Yes" : "No",
                        r.visit_count || (r as any).visits || 1,
                        new Date(r.registered_at || (r as any).created_at).toISOString(),
                        new Date((r as any).last_visit || r.registered_at || (r as any).created_at).toISOString(),
                      ].join(",")
                    ),
                  ].join("\n")
                  const blob = new Blob([csv], { type: "text/csv" })
                  const url = URL.createObjectURL(blob)
                  const a = document.createElement("a")
                  a.href = url
                  a.download = `tta-registrations-${Date.now()}.csv`
                  a.click()
                  URL.revokeObjectURL(url)
                }}
              >
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
              <div className="flex items-center gap-2">
                <span className="text-purple-300 text-sm">Page</span>
                <Button variant="outline" size="sm" disabled={page<=1} onClick={() => { setPage((p)=>Math.max(1,p-1)); fetchData() }} className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20">Prev</Button>
                <span className="text-purple-300 text-sm">{page} / {totalPages}</span>
                <Button variant="outline" size="sm" disabled={page>=totalPages} onClick={() => { setPage((p)=>Math.min(totalPages,p+1)); fetchData() }} className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20">Next</Button>
                <select value={limit} onChange={(e)=>{ setLimit(parseInt(e.target.value)); setPage(1); fetchData() }} className="h-9 px-2 bg-purple-800/50 border border-purple-500/30 text-white rounded-md">
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>
            </div>

            {/* Registrations Table */}
            <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-purple-500/20">
                      <SortableTh label="#" col="rownum" disableSort />
                      <SortableTh label="Name" col="name" />
                      <SortableTh label="Phone" col="phone" />
                      <SortableTh label="Email" col="email" />
                      <SortableTh label="School" col="school" />
                      <SortableTh label="Age Range" col="age" />
                      <SortableTh label="Source" col="heard_about" />
                      <SortableTh label="Card" col="has_card" />
                      <SortableTh label="Guardian" col="guardian_name" disableSort />
                      <SortableTh label="Visits" col="visits" />
                      <SortableTh label="Registered" col="created_at" />
                      <SortableTh label="Last Visit" col="last_visit" />
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.length === 0 ? (
                      <tr>
                        <td colSpan={12} className="text-center py-12 text-purple-400">
                          <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>No registrations yet</p>
                        </td>
                      </tr>
                    ) : (
                      registrations
                        .map((r, idx) => (
                          <tr key={r.id} className="border-b border-purple-500/10">
                            <td className="p-4 text-purple-100">{(page-1)*limit + idx + 1}</td>
                            <td className="p-4 text-purple-100">{(r as any).full_name || r.name || "-"}</td>
                            <td className="p-4 text-purple-100">{r.phone}</td>
                            <td className="p-4 text-purple-100">{(r as any).email || "-"}</td>
                            <td className="p-4 text-purple-100">{(r as any).school || "-"}</td>
                            <td className="p-4 text-purple-100">{(r as any).age_range || deriveAgeRange((r as any).age) || "-"}</td>
                            <td className="p-4 text-purple-100">{(r as any).heard_about || (r as any).hear_about_us || "-"}</td>
                            <td className="p-4 text-purple-100">{r.has_card ? "Yes" : "No"}</td>
                            <td className="p-4 text-purple-100">{(r as any).guardian_name ? `${(r as any).guardian_name}${(r as any).guardian_phone ? ' / ' + (r as any).guardian_phone : ''}` : '-'}</td>
                            <td className="p-4 text-purple-100">{(r as any).visit_count || (r as any).visits || 1}</td>
                            <td className="p-4 text-purple-100">{new Date((r as any).created_at || (r as any).registered_at).toLocaleString()}</td>
                            <td className="p-4 text-purple-100">{new Date((r as any).last_visit || (r as any).created_at).toLocaleString()}</td>
                          </tr>
                        ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Partners Tab */}
        {activeTab === "partners" && (
          <div className="space-y-6">
            {/* Actions Bar */}
            <div className="flex justify-end">
              <Button
                onClick={() => {
                  setEditingPartner(null)
                  setShowPartnerModal(true)
                }}
                className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Partner
              </Button>
            </div>

            {/* Partners Grid */}
            <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 p-6">
              {partners.length === 0 ? (
                <div className="text-center py-12 text-purple-400">
                  <Building2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="mb-4">No partners added yet</p>
                  <Button
                    onClick={() => setShowPartnerModal(true)}
                    variant="outline"
                    className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20"
                  >
                    Add Your First Partner
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {partners.map((partner) => (
                    <div
                      key={partner.id}
                      className="bg-purple-800/50 rounded-2xl border border-purple-500/20 p-4 hover:border-purple-400/50 transition-all"
                    >
                      <div className="h-24 flex items-center justify-center mb-3">
                        <img
                          src={(partner as any).logo_url || partner.logo}
                          alt={partner.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <h4 className="text-white font-bold text-center mb-3">{partner.name}</h4>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingPartner(partner)
                            setShowPartnerModal(true)
                          }}
                          className="flex-1 border-purple-500/50 text-purple-200 hover:bg-purple-500/20"
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={async () => {
                            if (confirm("Delete this partner?")) {
                              await fetch(`/api/tta/partners/${partner.id}`, { method: "DELETE" })
                              await fetchData()
                            }
                          }}
                          className="border-red-500/50 text-red-300 hover:bg-red-500/20"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 p-8 text-center">
              <Settings className="w-16 h-16 mx-auto mb-4 text-purple-400" />
              <h3 className="text-2xl font-bold text-white mb-3">TTA Settings</h3>
              <p className="text-purple-300 mb-6 max-w-md mx-auto">
                All TTA settings including launch date, welcome videos, featured media, and more can be managed from the dedicated settings page.
              </p>
              <a
                href="/admin/tta/settings"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-medium transition-all duration-200"
              >
                Go to TTA Settings
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Course Modal */}
      {showCourseModal && (
        <CourseModal
          course={editingCourse}
          onClose={() => {
            setShowCourseModal(false)
            setEditingCourse(null)
          }}
          onSave={async (course) => {
            const payload: any = {
              title: course.title,
              category: course.category || null,
              level: course.difficulty || null,
              description: course.description || null,
              free_url: (course as any).free_url || (course as any).freeUrl || null,
              paid_url: (course as any).paid_url || (course as any).paidUrl || null,
              thumbnail: (course as any).thumbnail || null,
              provider: (course as any).provider || null,
              duration: (course as any).duration || null,
            }
            if (course.age_group) {
              const m = String(course.age_group).match(/(\d+)\s*-\s*(\d+)/)
              if (m) { payload.age_min = Number(m[1]); payload.age_max = Number(m[2]) }
            }
            try {
              if (editingCourse?.id) {
                await fetch(`/api/tta/courses/${editingCourse.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
              } else {
                await fetch('/api/tta/courses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
              }
              await fetchData()
            } finally {
              setShowCourseModal(false)
              setEditingCourse(null)
            }
          }}
          onUpload={uploadToCloudinary}
        />
      )}

      {/* Partner Modal */}
      {showPartnerModal && (
        <PartnerModal
          partner={editingPartner}
          onClose={() => {
            setShowPartnerModal(false)
            setEditingPartner(null)
          }}
          onSave={async (partner) => {
            const payload: any = {
              name: partner.name,
              logo_url: (partner as any).logo,
              website_url: (partner as any).website || null,
            }
            try {
              if (editingPartner?.id) {
                await fetch(`/api/tta/partners/${editingPartner.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
              } else {
                await fetch('/api/tta/partners', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
              }
              await fetchData()
            } finally {
              setShowPartnerModal(false)
              setEditingPartner(null)
            }
          }}
          onUpload={uploadToCloudinary}
        />
      )}
    </div>
  )
}

function sortableHeader(key: 'last_visit'|'created_at'|'name'|'phone'|'email'|'school'|'age'|'visits'|'has_card'|'heard_about', label: string) {
  // This helper relies on closure variables; must be defined within component to access state
  // As a workaround for this static helper, we render a non-interactive span; headers updated inline where needed
  return <th className="text-left p-4 text-purple-300 font-medium">{label}</th>
}

// Stat Card Component
function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string
  value: number
  icon: any
  color: string
}) {
  const colorClasses: Record<string, string> = {
    purple: "from-purple-500 to-purple-600",
    cyan: "from-cyan-500 to-cyan-600",
    green: "from-green-500 to-green-600",
    orange: "from-orange-500 to-orange-600",
    blue: "from-blue-500 to-blue-600",
    pink: "from-pink-500 to-pink-600",
  }

  return (
    <div className="bg-purple-900/50 backdrop-blur-sm rounded-2xl border border-purple-500/30 p-4">
      <div
        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center mb-3`}
      >
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-purple-400 text-sm">{label}</div>
    </div>
  )
}

// Course Modal Component
function CourseModal({
  course,
  onClose,
  onSave,
  onUpload,
}: {
  course: Course | null
  onClose: () => void
  onSave: (course: Partial<Course>) => void
  onUpload: (file: File, folder?: string) => Promise<string>
}) {
  const [formData, setFormData] = useState({
    title: course?.title || "",
    description: (course as any)?.description || "",
    category: (course as any)?.category || "",
    age_group: `${(course as any)?.age_min ?? ""}-${(course as any)?.age_max ?? ""}`,
    difficulty: (course as any)?.level || "Beginner",
    duration: (course as any)?.duration || "",
    free_url: (course as any)?.free_url || "",
    paid_url: (course as any)?.paid_url || "",
    thumbnail: (course as any)?.thumbnail || "",
    provider: (course as any)?.provider || "",
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-purple-900 rounded-3xl border border-purple-500/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-purple-500/20">
          <h3 className="text-xl font-bold text-white">{course ? "Edit Course" : "Add New Course"}</h3>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <Label className="text-purple-200">Course Title</Label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Python for Kids"
                className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
              />
            </div>

            <div className="col-span-2 space-y-2">
              <Label className="text-purple-200">Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief description of the course..."
                className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400 min-h-[100px]"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-purple-200">Category</Label>
              <CategorySelect value={formData.category} onChange={(v) => setFormData({ ...formData, category: v })} />
            </div>

            <div className="space-y-2">
              <Label className="text-purple-200">Age Group</Label>
              <Input
                value={formData.age_group}
                onChange={(e) => setFormData({ ...formData, age_group: e.target.value })}
                placeholder="e.g., 7-10"
                className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-purple-200">Difficulty</Label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                className="w-full h-10 px-3 bg-purple-800/50 border border-purple-500/30 text-white rounded-md"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label className="text-purple-200">Duration</Label>
              <Input
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="e.g., 4 weeks"
                className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-purple-200">Free URL (Optional)</Label>
              <Input
                value={formData.free_url}
                onChange={(e) => setFormData({ ...formData, free_url: e.target.value })}
                placeholder="https://..."
                className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-purple-200">Paid URL (Optional)</Label>
              <Input
                value={formData.paid_url}
                onChange={(e) => setFormData({ ...formData, paid_url: e.target.value })}
                placeholder="https://..."
                className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-purple-200">Provider</Label>
              <Input
                value={formData.provider}
                onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
                placeholder="e.g., Codecademy"
                className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-purple-200">Thumbnail URL</Label>
              <Input
                value={formData.thumbnail}
                onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                placeholder="https://..."
                className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
              />
              <div className="flex gap-2">
                <input id="courseThumbUpload" type="file" accept="image/*" className="hidden" onChange={async (e) => {
                  const file = e.target.files?.[0]
                  if (!file) return
                  const url = await onUpload(file, "tta/courses")
                  setFormData((prev) => ({ ...prev, thumbnail: url }))
                }} />
                <Button type="button" variant="outline" className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20" onClick={() => document.getElementById("courseThumbUpload")?.click()}>
                  Upload Image
                </Button>
              </div>
              {formData.thumbnail && (
                <div className="mt-2 rounded-xl border border-purple-500/20 bg-purple-800/30 p-2">
                  <img src={formData.thumbnail} alt="Thumbnail preview" className="max-h-48 w-full object-contain rounded-lg" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-purple-500/20 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20 bg-transparent"
          >
            Cancel
          </Button>
          <Button
            onClick={() => onSave(formData)}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            {course ? "Update Course" : "Add Course"}
          </Button>
        </div>
      </div>
    </div>
  )
}

function CategorySelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [options, setOptions] = useState<string[]>([])
  const [newCat, setNewCat] = useState("")
  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch("/api/tta/categories", { cache: "no-store" })
        if (res.ok) {
          const json = await res.json()
          setOptions((json.data || []).map((c: any) => c.name))
        }
      } catch {}
    })()
  }, [])

  return (
    <div className="flex items-center gap-2">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-10 px-3 bg-purple-800/50 border border-purple-500/30 text-white rounded-md"
      >
        <option value="">Select category</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      <Input
        placeholder="New category"
        value={newCat}
        onChange={(e) => setNewCat(e.target.value)}
        className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
      />
      <Button
        type="button"
        variant="outline"
        className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20"
        onClick={async () => {
          if (!newCat.trim()) return
          await fetch('/api/tta/categories', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: newCat.trim() }) })
          setNewCat("")
          const res = await fetch("/api/tta/categories")
          const json = await res.json()
          setOptions((json.data || []).map((c: any) => c.name))
          onChange(newCat.trim())
        }}
      >
        Add
      </Button>
    </div>
  )
}

// Partner Modal Component
function PartnerModal({
  partner,
  onClose,
  onSave,
  onUpload,
}: {
  partner: Partner | null
  onClose: () => void
  onSave: (partner: Partial<Partner>) => void
  onUpload: (file: File, folder?: string) => Promise<string>
}) {
  const [formData, setFormData] = useState({
    name: partner?.name || "",
    logo: (partner as any)?.logo_url || "",
    website: partner?.website || "",
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-purple-900 rounded-3xl border border-purple-500/30 w-full max-w-md">
        <div className="p-6 border-b border-purple-500/20">
          <h3 className="text-xl font-bold text-white">{partner ? "Edit Partner" : "Add New Partner"}</h3>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <Label className="text-purple-200">Partner Name</Label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Microsoft"
              className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-purple-200">Logo URL</Label>
            <Input
              value={formData.logo}
              onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
              placeholder="https://..."
              className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
            />
            <div className="flex gap-2">
              <input id="partnerLogoUpload" type="file" accept="image/*" className="hidden" onChange={async (e) => {
                const file = e.target.files?.[0]
                if (!file) return
                const url = await onUpload(file, "tta/partners")
                setFormData((prev) => ({ ...prev, logo: url }))
              }} />
              <Button type="button" variant="outline" className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20" onClick={() => document.getElementById("partnerLogoUpload")?.click()}>
                Upload Image
              </Button>
            </div>
            {formData.logo && (
              <div className="mt-2 rounded-xl border border-purple-500/20 bg-purple-800/30 p-2">
                <img src={formData.logo} alt="Logo preview" className="max-h-40 w-full object-contain rounded-lg" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-purple-200">Website (Optional)</Label>
            <Input
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              placeholder="https://..."
              className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400"
            />
          </div>
        </div>

        <div className="p-6 border-t border-purple-500/20 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20 bg-transparent"
          >
            Cancel
          </Button>
          <Button
            onClick={() => onSave(formData)}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            {partner ? "Update Partner" : "Add Partner"}
          </Button>
        </div>
      </div>
    </div>
  )
}
