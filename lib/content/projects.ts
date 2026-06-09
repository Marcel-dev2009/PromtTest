/* eslint-disable @typescript-eslint/no-explicit-any */
import { db } from "@/lib/db"

export interface Project {
  id: string
  slug: string
  title: string
  description: string
  full_description?: string
  overview_markdown?: string
  featured_writeup?: string
  category: string
  type: string
  status: string
  client?: string
  duration?: string
  year?: string
  image_url?: string
  image_public_id?: string
  link?: string
  external_link?: string
  github_link?: string
  code_link?: string
  team?: string[]
  featured: boolean
  showcase_featured: boolean
  related_slugs?: string[]
  created_at: string
  updated_at: string
  tags?: string[]
  gallery?: { image_url: string; image_public_id?: string; position: number }[]
}

export async function getFeaturedProjects(limit = 6): Promise<Project[]> {
  const result = await db.query(
    `SELECT * FROM projects 
     WHERE featured = true 
     ORDER BY created_at DESC 
     LIMIT $1`,
    [limit]
  )
  return result.rows
}

export async function getShowcaseProjects(limit = 6): Promise<Project[]> {
  const result = await db.query(
    `SELECT * FROM projects 
     WHERE showcase_featured = true 
     ORDER BY created_at DESC 
     LIMIT $1`,
    [limit]
  )
  return result.rows
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const result = await db.query(
    `SELECT * FROM projects WHERE slug = $1`,
    [slug]
  )
  const project = result.rows[0]
  if (!project) return null

  // Guard table existence
  const [regTags, regTagBase, regGallery] = await Promise.all([
    db.query(`SELECT to_regclass('public.project_project_tags') AS reg`),
    db.query(`SELECT to_regclass('public.project_tags') AS reg`),
    db.query(`SELECT to_regclass('public.project_gallery') AS reg`),
  ])

  const hasTags = !!regTags.rows[0].reg && !!regTagBase.rows[0].reg
  const hasGallery = !!regGallery.rows[0].reg

  const [tagRows, galleryRows] = await Promise.all([
    hasTags
      ? db.query(
          `SELECT pt.name 
           FROM project_project_tags ppt 
           JOIN project_tags pt ON pt.id = ppt.tag_id 
           WHERE ppt.project_id = $1`,
          [project.id]
        ).then(r => r.rows)
      : Promise.resolve([]),

    hasGallery
      ? db.query(
          `SELECT image_url, image_public_id, position 
           FROM project_gallery 
           WHERE project_id = $1 
           ORDER BY position ASC`,
          [project.id]
        ).then(r => r.rows)
      : Promise.resolve([]),
  ])

  return {
    ...project,
    tags: tagRows.map((t: any) => t.name),
    gallery: galleryRows,
  }
}

export async function listProjects(offset = 0, limit = 20): Promise<Project[]> {
  const result = await db.query(
    `SELECT * FROM projects 
     ORDER BY created_at DESC 
     OFFSET $1 
     LIMIT $2`,
    [offset, limit]
  )
  const projects = result.rows

  // Guard table existence once for all projects
  const [regTags, regGallery] = await Promise.all([
    db.query(`SELECT to_regclass('public.project_project_tags') AS reg`),
    db.query(`SELECT to_regclass('public.project_gallery') AS reg`),
  ])

  const hasTags = !!regTags.rows[0].reg
  const hasGallery = !!regGallery.rows[0].reg

  const withMeta: Project[] = await Promise.all(
    projects.map(async (project: any) => {
      const [tagRows, galleryRows] = await Promise.all([
        hasTags
          ? db.query(
              `SELECT pt.name 
               FROM project_project_tags ppt 
               JOIN project_tags pt ON pt.id = ppt.tag_id 
               WHERE ppt.project_id = $1`,
              [project.id]
            ).then(r => r.rows)
          : Promise.resolve([]),

        hasGallery
          ? db.query(
              `SELECT image_url, image_public_id, position 
               FROM project_gallery 
               WHERE project_id = $1 
               ORDER BY position ASC`,
              [project.id]
            ).then(r => r.rows)
          : Promise.resolve([]),
      ])

      return {
        ...project,
        tags: tagRows.map((t: any) => t.name),
        gallery: galleryRows,
      }
    })
  )

  return withMeta
}