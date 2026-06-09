import { getUrlStats, getAllUrls } from "@/lib/db"
import { listProjects } from "@/lib/content/projects"
// import { listRecognitions } from "@/lib/content/recognitions"
import { listSpeaking } from "@/lib/content/speaking"
import Link from "next/link"
import {
  FolderKanban, /*Trophy,*/ Mic, Link2, ArrowUpRight,
  Plus, TrendingUp, Eye, Star
} from "lucide-react"

export default async function AdminDashboard() {
  const [stats, allUrls, projects, speaking] = await Promise.all([
    getUrlStats(),
    getAllUrls(),
    listProjects(0, 100),
    listSpeaking(0, 100),
  ])
  // const recognitions = await listRecognitions(0, 100)

  const recentProjects = projects.slice(0, 4)
  // const recentRecognitions = recognitions.slice(0, 4)
  const recentSpeaking = speaking.slice(0, 4)
  const topUrls = [...allUrls].sort((a: any, b: any) => b.click_count - a.click_count).slice(0, 5)

  const featuredProjects = projects.filter((p: any) => p.featured || p.showcase_featured).length
  // const featuredRecognitions = recognitions.filter((r: any) => r.is_featured).length
  const featuredSpeaking = speaking.filter((s: any) => s.featured).length

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">Welcome back. Here&apos;s an overview of your portfolio.</p>
      </div>

      {/* Stats Grid — 3 cards now that Recognitions is hidden */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard
          label="Projects"
          value={projects.length}
          sub={`${featuredProjects} featured`}
          icon={<FolderKanban size={20} />}
          href="/admin/projects"
          gradient="from-primary-500 to-primary-700"
        />
        {/* <StatCard
          label="Recognitions"
          value={recognitions.length}
          sub={`${featuredRecognitions} featured`}
          icon={<Trophy size={20} />}
          href="/admin/recognitions"
          gradient="from-amber-500 to-orange-600"
        /> */}
        <StatCard
          label="Speaking"
          value={speaking.length}
          sub={`${featuredSpeaking} featured`}
          icon={<Mic size={20} />}
          href="/admin/speaking"
          gradient="from-secondary-500 to-secondary-700"
        />
        <StatCard
          label="Short URLs"
          value={stats.totalUrls}
          sub={`${stats.totalClicks} total clicks`}
          icon={<Link2 size={20} />}
          href="/admin/urls"
          gradient="from-primary-600 to-secondary-600"
        />
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2">
        <QuickAction href="/admin/projects/create" label="New Project" icon={<FolderKanban size={14} />} />
        {/* <QuickAction href="/admin/recognitions/create" label="New Recognition" icon={<Trophy size={14} />} /> */}
        <QuickAction href="/admin/speaking/create" label="New Speaking" icon={<Mic size={14} />} />
        <QuickAction href="/admin/urls/create" label="New URL" icon={<Link2 size={14} />} />
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ContentCard title="Recent Projects" viewAllHref="/admin/projects" emptyText="No projects yet">
          {recentProjects.map((p: any) => (
            <Link
              key={p.id}
              href={`/admin/projects/${p.id}`}
              className="group flex items-center gap-3 rounded-lg p-3 hover:bg-slate-50 transition-colors"
            >
              {p.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image_url} alt="" className="h-10 w-10 rounded-lg object-cover ring-1 ring-slate-200" />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                  <FolderKanban size={18} />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-900 truncate group-hover:text-primary-600">{p.title}</p>
                <p className="text-xs text-slate-500">{p.category} &middot; {p.status}</p>
              </div>
              {(p.featured || p.showcase_featured) && <Star size={14} className="shrink-0 text-amber-400 fill-amber-400" />}
              <ArrowUpRight size={14} className="shrink-0 text-slate-300 group-hover:text-primary-500" />
            </Link>
          ))}
        </ContentCard>

        {/* Recent Recognitions — commented out
        <ContentCard title="Recent Recognitions" viewAllHref="/admin/recognitions" emptyText="No recognitions yet">
          {recentRecognitions.map((r: any) => (
            <Link key={r.id} href={`/admin/recognitions/${r.id}`} className="group flex items-center gap-3 rounded-lg p-3 hover:bg-slate-50 transition-colors">
              {r.image_url ? (
                <img src={r.image_url} alt="" className="h-10 w-10 rounded-lg object-cover ring-1 ring-slate-200" />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-500"><Trophy size={18} /></div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-900 truncate group-hover:text-primary-600">{r.title}</p>
                <p className="text-xs text-slate-500 capitalize">{r.type} &middot; {r.category}</p>
              </div>
              {r.is_featured && <Star size={14} className="shrink-0 text-amber-400 fill-amber-400" />}
              <ArrowUpRight size={14} className="shrink-0 text-slate-300 group-hover:text-primary-500" />
            </Link>
          ))}
        </ContentCard>
        */}

        <ContentCard title="Recent Speaking" viewAllHref="/admin/speaking" emptyText="No speaking engagements yet">
          {recentSpeaking.map((s: any) => (
            <Link
              key={s.id}
              href={`/admin/speaking/${s.id}`}
              className="group flex items-center gap-3 rounded-lg p-3 hover:bg-slate-50 transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary-50 text-secondary-500">
                <Mic size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-900 truncate group-hover:text-primary-600">{s.title}</p>
                <p className="text-xs text-slate-500">{s.event} &middot; {s.date || 'TBA'}</p>
              </div>
              {s.featured && <Star size={14} className="shrink-0 text-amber-400 fill-amber-400" />}
              <ArrowUpRight size={14} className="shrink-0 text-slate-300 group-hover:text-primary-500" />
            </Link>
          ))}
        </ContentCard>

        <ContentCard title="Top Performing URLs" viewAllHref="/admin/urls" emptyText="No URLs yet">
          {topUrls.map((url: any) => (
            <div key={url.id} className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-50 transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                <TrendingUp size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-900 truncate">/{url.slug}</p>
                <p className="text-xs text-slate-500 truncate">{url.destination_url}</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-slate-600">
                <Eye size={12} />{url.click_count}
              </div>
            </div>
          ))}
        </ContentCard>
      </div>
    </div>
  )
}

function StatCard({
  label, value, sub, icon, href, gradient,
}: {
  label: string; value: number; sub: string; icon: React.ReactNode; href: string; gradient: string
}) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200/60 hover:shadow-md hover:ring-slate-300 transition-all"
    >
      <div className={`absolute top-0 right-0 h-20 w-20 rounded-bl-[40px] bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-opacity`} />
      <div className={`mb-3 inline-flex rounded-lg bg-gradient-to-br ${gradient} p-2 text-white shadow-sm`}>{icon}</div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
    </Link>
  )
}

function QuickAction({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-primary-50 hover:text-primary-700 hover:ring-primary-200 transition-all"
    >
      <Plus size={12} className="text-slate-400" />{icon}{label}
    </Link>
  )
}

function ContentCard({
  title, viewAllHref, emptyText, children,
}: {
  title: string; viewAllHref: string; emptyText: string; children: React.ReactNode
}) {
  const childArray = Array.isArray(children) ? children : [children]
  const hasContent = childArray.some(Boolean)
  return (
    <div className="rounded-xl bg-white shadow-sm ring-1 ring-slate-200/60">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
        <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
        <Link
          href={viewAllHref}
          className="flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700"
        >
          View all <ArrowUpRight size={12} />
        </Link>
      </div>
      <div className="p-2">
        {hasContent ? children : (
          <div className="py-8 text-center text-sm text-slate-400">{emptyText}</div>
        )}
      </div>
    </div>
  )
}
