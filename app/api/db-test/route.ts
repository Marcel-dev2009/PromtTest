import { NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"

export async function GET() {
  const { userId } = await auth()
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    // Test the database connection with a simple query
    const result = await db.query(`SELECT version()`)

    // Return success response with the PostgreSQL version
    return NextResponse.json({
      success: true,
      message: "Database connection successful",
      version: result.rows[0].version,
      connectionString: process.env.DATABASE_URL?.replace(/:[^:]*@/, ":****@"), // Hide password
    })
  } catch (error: any) {
    // Return detailed error information
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        code: error.code || "UNKNOWN",
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
        connectionString: process.env.DATABASE_URL?.replace(/:[^:]*@/, ":****@"), // Hide password
      },
      { status: 500 },
    )
  }
}
