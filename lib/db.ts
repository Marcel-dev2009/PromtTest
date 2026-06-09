/* eslint-disable @typescript-eslint/no-explicit-any */
import { createServerDbClient } from "./supabase"

export const db = createServerDbClient()

// Function to execute a raw parameterized query
export async function executeQuery(queryText: string, params: any[] = []) {
  try {
    const result = await db.query(queryText, params)
    return { success: true, data: result.rows }
  } catch (error: any) {
    console.error("Database query error:", error)
    return { success: false, error: error.message }
  }
}

// Function to get a single URL by slug
export async function getUrlBySlug(slug: string) {
  try {
    const result = await db.query(
      `SELECT * FROM short_urls 
       WHERE slug = $1 AND is_active = true`,
      [slug]
    )
    return result.rows.length > 0 ? result.rows[0] : null
  } catch (error) {
    console.error("Error getting URL by slug:", error)
    return null
  }
}

// Function to increment click count
export async function incrementClickCount(slug: string) {
  try {
    await db.query(
      `UPDATE short_urls 
       SET click_count = click_count + 1 
       WHERE slug = $1`,
      [slug]
    )
    return true
  } catch (error) {
    console.error("Error incrementing click count:", error)
    return false
  }
}

// Function to get all URLs
export async function getAllUrls() {
  try {
    const result = await db.query(
      `SELECT * FROM short_urls 
       ORDER BY created_at DESC`
    )
    return result.rows
  } catch (error) {
    console.error("Error getting all URLs:", error)
    return []
  }
}

// Function to create a new URL
export async function createUrl(data: {
  slug: string
  destination_url: string
  title?: string
  description?: string
}) {
  try {
    const result = await db.query(
      `INSERT INTO short_urls (slug, destination_url, title, description)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [data.slug, data.destination_url, data.title || null, data.description || null]
    )
    return { success: true, data: result.rows[0] }
  } catch (error: any) {
    console.error("Error creating URL:", error)
    return { success: false, error: error.message }
  }
}

// Function to update an existing URL
export async function updateUrl(
  id: string,
  data: {
    slug?: string
    destination_url?: string
    title?: string
    description?: string
    is_active?: boolean
  }
) {
  try {
    const fields: string[] = ['updated_at = NOW()']
    const values: any[] = []
    let paramIndex = 1

    if (data.slug !== undefined) {
      fields.push(`slug = $${paramIndex}`)
      values.push(data.slug)
      paramIndex++
    }
    if (data.destination_url !== undefined) {
      fields.push(`destination_url = $${paramIndex}`)
      values.push(data.destination_url)
      paramIndex++
    }
    if (data.title !== undefined) {
      fields.push(`title = $${paramIndex}`)
      values.push(data.title)
      paramIndex++
    }
    if (data.description !== undefined) {
      fields.push(`description = $${paramIndex}`)
      values.push(data.description)
      paramIndex++
    }
    if (data.is_active !== undefined) {
      fields.push(`is_active = $${paramIndex}`)
      values.push(data.is_active)
      paramIndex++
    }

    values.push(id)

    const result = await db.query(
      `UPDATE short_urls 
       SET ${fields.join(', ')} 
       WHERE id = $${paramIndex} 
       RETURNING *`,
      values
    )

    if (result.rows.length === 0) {
      return { success: false, error: "URL not found or update failed" }
    }

    return { success: true, data: result.rows[0] }
  } catch (error: any) {
    console.error("Error updating URL:", error)
    return { success: false, error: error.message }
  }
}

// Function to delete a URL
export async function deleteUrl(id: string) {
  try {
    await db.query(
      `DELETE FROM short_urls WHERE id = $1`,
      [id]
    )
    return { success: true }
  } catch (error: any) {
    console.error("Error deleting URL:", error)
    return { success: false, error: error.message }
  }
}

// Function to get URL statistics
export async function getUrlStats() {
  try {
    const totalUrls = await db.query(`SELECT COUNT(*) as count FROM short_urls`)
    const activeUrls = await db.query(`SELECT COUNT(*) as count FROM short_urls WHERE is_active = true`)
    const totalClicks = await db.query(`SELECT SUM(click_count) as total FROM short_urls`)

    return {
      totalUrls: parseInt(totalUrls.rows[0].count || '0'),
      activeUrls: parseInt(activeUrls.rows[0].count || '0'),
      totalClicks: parseInt(totalClicks.rows[0].total || '0'),
    }
  } catch (error) {
    console.error("Error getting URL stats:", error)
    return { totalUrls: 0, activeUrls: 0, totalClicks: 0 }
  }
}

// Function to get a URL by ID
export async function getUrlById(id: string) {
  try {
    const result = await db.query(
      `SELECT * FROM short_urls WHERE id = $1`,
      [id]
    )
    return result.rows.length > 0 ? result.rows[0] : null
  } catch (error) {
    console.error("Error getting URL by ID:", error)
    return null
  }
}