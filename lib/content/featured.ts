import { db } from "@/lib/db"
import { getFeaturedRecognitions } from "@/lib/content/recognitions"
import { listFeaturedSpeaking } from "@/lib/content/speaking"

export interface FeaturedItem {
  id: string
  slug: string
  title: string
  type: 'recognition' | 'project' | 'speaking'
  category?: string
  description?: string
  image_url?: string | null
  date?: string | null
}

export async function getFeaturedProjects(limit = 6) {
  const result = await db.query(
    `SELECT id, slug, title, description, image_url, featured, showcase_featured 
     FROM projects 
     WHERE featured = true 
     ORDER BY updated_at DESC 
     LIMIT $1`,
    [limit]
  )
  return result.rows
}

export async function getAllFeatured(opts?: { recognitions?: number; projects?: number; speaking?: number }) {
  const recLimit = opts?.recognitions ?? 3
  const projLimit = opts?.projects ?? 6
  const speakLimit = opts?.speaking ?? 3

  const [recognitions, projects, speaking] = await Promise.all([
    getFeaturedRecognitions(recLimit),
    getFeaturedProjects(projLimit),
    listFeaturedSpeaking(speakLimit),
  ])

  return {
    recognitions,
    projects,
    speaking,
  }
}