import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'
export const revalidate = 0

interface SearchResult {
  type: 'project' | 'recognition' | 'speaking' | 'course' | 'page'
  title: string
  description: string
  category?: string
  href: string
  metadata?: string
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('q')

    if (!query || query.trim().length === 0) {
      return NextResponse.json({ results: [] })
    }

    const searchTerm = `%${query.trim()}%`
    const results: SearchResult[] = []

    // Search Projects
    try {
      const { rows } = await db.query(
        `SELECT id, slug, title, description, category, status
         FROM projects
         WHERE (title ILIKE $1 OR description ILIKE $1)
           AND status != 'draft'
         LIMIT 10`,
        [searchTerm],
      )
      for (const row of rows) {
        results.push({
          type: 'project',
          title: row.title,
          description: (row.description?.substring(0, 150) ?? '') + '…',
          category: row.category,
          href: `/projects/${row.slug ?? row.id}`,
          metadata: row.category,
        })
      }
    } catch (error) {
      console.error('Error searching projects:', error)
    }

    // Search Recognitions
    try {
      const { rows } = await db.query(
        `SELECT id, slug, title, description, category
         FROM recognitions
         WHERE title ILIKE $1 OR description ILIKE $1
         LIMIT 10`,
        [searchTerm],
      )
      for (const row of rows) {
        results.push({
          type: 'recognition',
          title: row.title,
          description: (row.description?.substring(0, 150) ?? '') + '…',
          category: row.category,
          href: `/recognitions/${row.slug}`,
          metadata: row.category,
        })
      }
    } catch (error) {
      console.error('Error searching recognitions:', error)
    }

    // Search Speaking Engagements
    try {
      const { rows } = await db.query(
        `SELECT id, slug, title, event, description
         FROM speaking_engagements
         WHERE title ILIKE $1 OR event ILIKE $1 OR description ILIKE $1
         LIMIT 10`,
        [searchTerm],
      )
      for (const row of rows) {
        results.push({
          type: 'speaking',
          title: row.title,
          description: (row.description?.substring(0, 150) ?? row.event) + '…',
          href: `/speaking/${row.slug}`,
          metadata: row.event,
        })
      }
    } catch (error) {
      console.error('Error searching speaking:', error)
    }

    // Search TTA Courses
    try {
      const { rows } = await db.query(
        `SELECT id, title, description, category
         FROM tta_courses
         WHERE (title ILIKE $1 OR description ILIKE $1)
           AND is_active = true
         LIMIT 10`,
        [searchTerm],
      )
      for (const row of rows) {
        results.push({
          type: 'course',
          title: row.title,
          description: (row.description?.substring(0, 150) ?? '') + '…',
          href: '/tta',
          metadata: row.category ?? '',
        })
      }
    } catch (error) {
      console.error('Error searching TTA courses:', error)
    }

    // Sort: title matches ranked first
    const q = query.toLowerCase()
    const sorted = results.sort((a, b) => {
      const aTitle = a.title.toLowerCase().includes(q)
      const bTitle = b.title.toLowerCase().includes(q)
      if (aTitle && !bTitle) return -1
      if (!aTitle && bTitle) return 1
      return 0
    })

    return NextResponse.json({ results: sorted.slice(0, 20), query: query.trim() })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json({ error: 'Search failed', results: [] }, { status: 500 })
  }
}
