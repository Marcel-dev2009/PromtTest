import { Pool } from "pg"
import { cache } from "react"

export const createServerDbClient = cache(() => {
  const connectionString = process.env.DATABASE_URL

  if (!connectionString) {
    throw new Error("Missing DATABASE_URL environment variable")
  }

  return new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  })
})

export const getClientDbClient = () => {
  if (typeof window === "undefined") {
    throw new Error("getClientDbClient should only be called from client components")
  }

  return {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    query: async (text: string, params?: any[]) => {
      const response = await fetch("/api/db", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text, params }),
      })

      if (!response.ok) {
        throw new Error("Database query failed")
      }

      return response.json()
    },
  }
}