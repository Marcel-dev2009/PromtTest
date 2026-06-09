/* eslint-disable @typescript-eslint/no-explicit-any */
import { db } from "@/lib/db"

export type SiteContentRow = {
  key: string
  content: unknown
  updated_at?: string
}

export type JsonValue =
  | null
  | boolean
  | number
  | string
  | JsonValue[]
  | { [key: string]: JsonValue }

export async function getSiteContent<T = JsonValue>(key: string): Promise<T | null> {
  try {
    const result = await db.query(
      `SELECT key, content, updated_at
       FROM site_content
       WHERE key = $1
       LIMIT 1`,
      [key]
    )
    const row = result.rows[0] as SiteContentRow | undefined
    return row ? (row.content as T) : null
  } catch (e) {
    console.error("getSiteContent error", e)
    return null
  }
}

export async function upsertSiteContent(key: string, content: JsonValue) {
  await db.query(
    `INSERT INTO site_content (key, content)
     VALUES ($1, $2)
     ON CONFLICT (key) DO UPDATE SET
       content = EXCLUDED.content,
       updated_at = NOW()`,
    [key, JSON.stringify(content)]
  )
}

export async function listSiteContentKeys(): Promise<string[]> {
  try {
    const result = await db.query(`SELECT key FROM site_content ORDER BY key ASC`)
    return result.rows.map((r: any) => r.key)
  } catch (e) {
    console.error("listSiteContentKeys error", e)
    return []
  }
}