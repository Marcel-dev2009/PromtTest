import { db } from "@/lib/db"
import { comingSoonConfig, comingSoonRoutes } from "@/lib/coming-soon-routes"

export type ComingSoonPage = {
  route: string
  enabled: boolean
  title?: string | null
  description?: string | null
  estimated_date?: string | null
  show_notify_me?: boolean | null
  updated_at?: string | null
}

function normalizeRoute(route: string): string {
  if (!route) return "/"
  const trimmed = route.trim()
  if (trimmed === "/") return "/"
  return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed
}

function fallbackForRoute(route: string): ComingSoonPage {
  const normalizedRoute = normalizeRoute(route)
  const cfg = comingSoonConfig[normalizedRoute] || {}
  const enabled = comingSoonRoutes.includes(normalizedRoute)
  return {
    route: normalizedRoute,
    enabled,
    title: cfg.title ?? null,
    description: cfg.description ?? null,
    estimated_date: cfg.estimatedDate ?? null,
    show_notify_me: cfg.showNotifyMe ?? true,
    updated_at: null,
  }
}

export async function getComingSoonPage(route: string): Promise<ComingSoonPage> {
  const normalizedRoute = normalizeRoute(route)
  try {
    const rows = (await db.query(`
      SELECT route, enabled, title, description, estimated_date, show_notify_me, updated_at
      FROM coming_soon_pages
      WHERE route = ${normalizedRoute}
      LIMIT 1
    `)) as unknown as ComingSoonPage[]
    if (rows && rows.length) return rows[0]
  } catch (e) {
    // If table isn't migrated yet, fall back to static config.
    console.error("getComingSoonPage error", e)
  }
  return fallbackForRoute(normalizedRoute)
}

export async function listComingSoonPages(): Promise<ComingSoonPage[]> {
  const knownRoutes = new Set<string>([...comingSoonRoutes, ...Object.keys(comingSoonConfig)])
  try {
    const rows = (await db.query(`
      SELECT route, enabled, title, description, estimated_date, show_notify_me, updated_at
      FROM coming_soon_pages
      ORDER BY route ASC
    `)) as unknown as ComingSoonPage[]
    const dbRoutes = new Set(rows.map((r) => r.route))

    const out: ComingSoonPage[] = [...rows]
    for (const route of knownRoutes) {
      if (!dbRoutes.has(route)) out.push(fallbackForRoute(route))
    }

    out.sort((a, b) => a.route.localeCompare(b.route))
    return out
  } catch (e) {
    console.error("listComingSoonPages error", e)
    return [...knownRoutes].sort().map((route) => fallbackForRoute(route))
  }
}

export async function upsertComingSoonPage(route: string, data: Partial<Omit<ComingSoonPage, "route" | "updated_at">>) {
  const normalizedRoute = normalizeRoute(route)
  const enabled = data.enabled ?? false
  const title = data.title ?? null
  const description = data.description ?? null
  const estimated_date = data.estimated_date ?? null
  const show_notify_me = data.show_notify_me ?? true

  await db.query(`
    INSERT INTO coming_soon_pages (route, enabled, title, description, estimated_date, show_notify_me)
    VALUES (${normalizedRoute}, ${enabled}, ${title}, ${description}, ${estimated_date}, ${show_notify_me})
    ON CONFLICT (route) DO UPDATE SET
      enabled = EXCLUDED.enabled,
      title = EXCLUDED.title,
      description = EXCLUDED.description,
      estimated_date = EXCLUDED.estimated_date,
      show_notify_me = EXCLUDED.show_notify_me,
      updated_at = NOW()
  `)
}
