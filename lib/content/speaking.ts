import { db } from "@/lib/db"

export type DbSpeakingEngagement = {
  id: string
  slug: string
  title: string
  event: string
  event_type: string | null
  date: string | null
  location: string | null
  is_virtual: boolean
  status: string | null
  description: string
  long_description: string[] | null
  audience: string | null
  topics: string[] | null
  tags: string[] | null
  featured: boolean
  access_type: string | null
  event_url: string | null
}

export type DbSpeakingMedia = {
  id: string
  speaking_id: string
  media_type: string
  url: string
  title: string | null
  thumbnail: string | null
  duration: number | null
  is_primary: boolean
  file_size: number | null
  file_type: string | null
  position: number
}

export type DbSpeakingEngagementWithMedia = DbSpeakingEngagement & { media: DbSpeakingMedia[] }

export async function listFeaturedSpeaking(limit = 3): Promise<DbSpeakingEngagement[]> {
  const result = await db.query(
    `SELECT * FROM speaking_engagements
     WHERE featured = true
     ORDER BY date DESC NULLS LAST
     LIMIT $1`,
    [limit]
  )
  return result.rows
}

export async function listSpeaking(offset = 0, limit = 20): Promise<DbSpeakingEngagement[]> {
  const result = await db.query(
    `SELECT * FROM speaking_engagements
     ORDER BY date DESC NULLS LAST
     OFFSET $1 LIMIT $2`,
    [offset, limit]
  )
  return result.rows
}

export async function getSpeakingBySlug(slug: string): Promise<DbSpeakingEngagementWithMedia | null> {
  const result = await db.query(
    `SELECT * FROM speaking_engagements WHERE slug = $1`,
    [slug]
  )
  const engagement = result.rows[0]
  if (!engagement) return null

  const mediaResult = await db.query(
    `SELECT * FROM speaking_media
     WHERE speaking_id = $1
     ORDER BY position ASC`,
    [engagement.id]
  )

  return { ...engagement, media: mediaResult.rows }
}