/* eslint-disable @typescript-eslint/no-explicit-any */
import { db } from "@/lib/db"

export type RecognitionType = "award" | "certification" | "press"

export interface Recognition {
  id: string
  slug: string
  type: RecognitionType
  title: string
  category: string
  year?: string
  date?: string
  publication?: string
  image_url?: string
  image_public_id?: string
  description: string
  long_description?: string[]
  link?: string
  blog_post?: string
  verification_link?: string
  expiry_date?: string
  excerpt?: string[]
  is_featured: boolean
  created_at: string
  updated_at: string
}

export async function getFeaturedRecognitions(limit = 6): Promise<Recognition[]> {
  const result = await db.query(
    `SELECT * FROM recognitions
     WHERE is_featured = true
     ORDER BY COALESCE(year, to_char(created_at, 'YYYY'))::text DESC
     LIMIT $1`,
    [limit]
  )
  return result.rows.map((r: any) => ({ ...r, featured: r.is_featured }))
}

export async function getRecognitionBySlug(slug: string): Promise<Recognition | null> {
  const result = await db.query(
    `SELECT * FROM recognitions WHERE slug = $1`,
    [slug]
  )
  const rec = result.rows[0]
  return rec ? ({ ...rec, featured: rec.is_featured } as any) : null
}

export async function listRecognitions(offset = 0, limit = 20): Promise<Recognition[]> {
  const result = await db.query(
    `SELECT * FROM recognitions
     ORDER BY COALESCE(year, to_char(created_at, 'YYYY'))::text DESC, created_at DESC
     OFFSET $1 LIMIT $2`,
    [offset, limit]
  )
  return result.rows.map((r: any) => ({ ...r, featured: r.is_featured }))
}