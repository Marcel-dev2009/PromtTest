/* eslint-disable @typescript-eslint/no-explicit-any */
import { db } from "@/lib/db"

export interface SiteSettings {
  id: string
  site_title: string | null
  tagline: string | null
  background_music_url: string | null
  background_music_public_id: string | null
  music_volume: number
  music_autoplay: boolean
  music_loop: boolean
  enable_music: boolean
  updated_at: string
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const result = await db.query(`SELECT * FROM site_settings LIMIT 1`)
  return result.rows.length ? result.rows[0] : null
}

export async function updateSiteSettings(data: Partial<SiteSettings>) {
  const keys = Object.keys(data).filter(k => k !== 'id' && (data as any)[k] !== undefined)
  if (!keys.length) return

  const sets: string[] = []
  const values: any[] = []

  keys.forEach((k, i) => {
    sets.push(`${k} = $${i + 1}`)
    values.push((data as any)[k])
  })

  await db.query(
    `UPDATE site_settings 
     SET ${sets.join(', ')}, updated_at = NOW() 
     WHERE id = (SELECT id FROM site_settings LIMIT 1)`,
    values
  )
}