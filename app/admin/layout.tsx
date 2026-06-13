"use client"

import type React from "react"
import { RedirectToSignIn, UserButton } from "@clerk/nextjs"
import { Show } from "@clerk/nextjs"
import { Inter } from "next/font/google"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  Menu, X, LayoutDashboard, Link2, BarChart3, ChevronRight,
  FolderKanban, Mic, FileText, Play, Settings, User,
  GraduationCap, Sliders, Globe, ShoppingBag,
} from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import BrandLogo from "@/components/ui/brand-logo"

const inter = Inter({ subsets: ["latin"] })

type NavGroup = {
  label: string
  items: { href: string; icon: React.ReactNode; label: string; badge?: string }[]
}

const navGroups: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { href: "/admin", icon: <LayoutDashboard size={18} />, label: "Dashboard" },
      { href: "/admin/analytics", icon: <BarChart3 size={18} />, label: "Analytics" },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/admin/projects", icon: <FolderKanban size={18} />, label: "Projects" },
      // { href: "/admin/recognitions", icon: <Trophy size={18} />, label: "Recognitions" },
      { href: "/admin/speaking", icon: <Mic size={18} />, label: "Speaking" },
      { href: "/admin/about", icon: <User size={18} />, label: "About Page" },
    ],
  },
  {
    label: "Site",
    items: [
      { href: "/admin/pages", icon: <FileText size={18} />, label: "Pages & Sections" },
      { href: "/admin/intro", icon: <Play size={18} />, label: "Intro Animation" },
      { href: "/admin/urls", icon: <Link2 size={18} />, label: "URL Management" },
      { href: "/admin/product-status", icon: <ShoppingBag size={18} />, label: "Product Status" },
    ],
  },
  {
    label: "TTA Academy",
    items: [
      { href: "/admin/tta", icon: <GraduationCap size={18} />, label: "TTA Dashboard" },
      { href: "/admin/tta/settings", icon: <Sliders size={18} />, label: "TTA Settings" },
    ],
  },
  {
    label: "System",
    items: [
      { href: "/admin/settings", icon: <Settings size={18} />, label: "Settings" },
    ],
  },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <>
      <Show when="signed-in">
        <div className={`min-h-screen bg-slate-50 ${inter.className}`}>
          {/* Mobile header */}
          <div className="fixed top-0 left-0 right-0 z-40 flex h-14 items-center border-b border-slate-200/80 bg-white/80 backdrop-blur-md px-4 md:hidden">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="mr-3 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="flex items-center gap-2">
              <Link href="/" className="inline-flex items-center" aria-label="Go to homepage">
                <BrandLogo variant="gradient" width={2967} height={704} className="h-5 w-auto" />
              </Link>
              <Badge variant="secondary" className="h-5 rounded-full px-2 text-[10px] font-semibold">
                Admin
              </Badge>
            </div>
            <div className="ml-auto">
              <UserButton />
            </div>
          </div>

          <div className="flex min-h-screen pt-14 md:pt-0">
            {/* Desktop sidebar */}
            <aside className="fixed bottom-0 left-0 top-0 z-30 hidden w-[260px] border-r border-slate-200/80 bg-white md:flex md:flex-col">
              <div className="flex h-14 shrink-0 items-center gap-3 border-b border-slate-200/80 px-5">
                <Link href="/" className="inline-flex items-center" aria-label="Go to homepage">
                  <BrandLogo variant="gradient" width={2967} height={704} className="h-6 w-auto" />
                </Link>
                <Badge variant="secondary" className="h-5 rounded-full px-2 text-[10px] font-semibold">
                  Admin
                </Badge>
                <div className="ml-auto">
                  <UserButton />
                </div>
              </div>
              <ScrollArea className="flex-1 px-3 py-3">
                <AdminNavLinks />
              </ScrollArea>
              <div className="shrink-0 border-t border-slate-200/80 p-3">
                <SidebarLink href="/" icon={<Globe size={18} />}>
                  View Website
                </SidebarLink>
              </div>
            </aside>

            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
              <div className="fixed inset-0 z-50 md:hidden" onClick={() => setSidebarOpen(false)}>
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
                <aside
                  className="absolute bottom-0 left-0 top-0 w-[280px] bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-200"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex h-14 shrink-0 items-center gap-3 border-b border-slate-200/80 px-5">
                    <Link href="/" className="inline-flex items-center" aria-label="Go to homepage">
                      <BrandLogo variant="gradient" width={2967} height={704} className="h-6 w-auto" />
                    </Link>
                    <Badge variant="secondary" className="h-5 rounded-full px-2 text-[10px] font-semibold">
                      Admin
                    </Badge>
                    <button onClick={() => setSidebarOpen(false)} className="ml-auto rounded-lg p-1 hover:bg-slate-100">
                      <X size={18} className="text-slate-400" />
                    </button>
                  </div>
                  <ScrollArea className="flex-1 px-3 py-3">
                    <AdminNavLinks onNavClick={() => setSidebarOpen(false)} />
                  </ScrollArea>
                  <div className="shrink-0 border-t border-slate-200/80 p-3">
                    <SidebarLink href="/" icon={<Globe size={18} />} onClick={() => setSidebarOpen(false)}>
                      View Website
                    </SidebarLink>
                  </div>
                </aside>
              </div>
            )}

            {/* Main content */}
            <main className="flex-1 overflow-y-auto md:ml-[260px]">
              <div className="mx-auto max-w-7xl p-4 md:p-6 lg:p-8">{children}</div>
            </main>
          </div>
        </div>
      </Show>
      <Show when="signed-out">
        <RedirectToSignIn />
      </Show>
    </>
  )
}

function AdminNavLinks({ onNavClick }: { onNavClick?: () => void } = {}) {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin"
    return pathname === href || pathname.startsWith(href + "/")
  }

  return (
    <div className="space-y-4">
      {navGroups.map((group, gi) => (
        <div key={group.label}>
          {gi > 0 && <Separator className="mb-3" />}
          <div className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {group.label}
          </div>
          <div className="space-y-0.5">
            {group.items.map((link) => (
              <SidebarLink
                key={link.href}
                href={link.href}
                icon={link.icon}
                active={isActive(link.href)}
                badge={link.badge}
                onClick={onNavClick}
              >
                {link.label}
              </SidebarLink>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function SidebarLink({
  href,
  children,
  icon,
  active = false,
  badge,
  onClick,
}: {
  href: string
  children: React.ReactNode
  icon?: React.ReactNode
  active?: boolean
  badge?: string
  onClick?: () => void
}) {
  return (
    <Link
      href={href}
      className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
        active
          ? "bg-gradient-to-r from-primary-50 to-secondary-50 text-primary-700 shadow-sm ring-1 ring-primary-100"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      }`}
      onClick={onClick}
    >
      <span className={`shrink-0 ${active ? "text-primary-600" : "text-slate-400 group-hover:text-slate-600"}`}>
        {icon}
      </span>
      <span className="flex-1">{children}</span>
      {badge && (
        <Badge variant="secondary" className="h-5 text-[10px] px-1.5">
          {badge}
        </Badge>
      )}
      {active && <ChevronRight size={14} className="text-primary-400" />}
    </Link>
  )
}
