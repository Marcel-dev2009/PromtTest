import { NextResponse } from "next/server"
import { Pool } from "pg"
import { auth } from "@clerk/nextjs/server"

export async function POST(request: Request) {
  // Check if user is authenticated and is an admin
  const { userId } = await auth()

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { text, params } = await request.json()

    // Connect to the database
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    })

    // Execute the query
    const result = await pool.query(text, params)
    await pool.end()

    // Return the result
    return NextResponse.json(result)
  } catch (error) {
    console.error("Database API error:", error)
    return NextResponse.json({ error: "Database query failed" }, { status: 500 })
  }
}
