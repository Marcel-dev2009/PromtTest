import { NextResponse } from 'next/server'

let cheerCount = 0
const connections = new Set<{ id: string; controller: ReadableStreamDefaultController<any> }>()

function secondsUntil(dateIso?: string | null): number {
  if (!dateIso) return 0
  const target = new Date(dateIso).getTime()
  const now = Date.now()
  return Math.max(0, Math.floor((target - now) / 1000))
}

export async function GET(req: Request) {
  // Fetch launch date from settings for countdown sync
  let launch: string | null = null
  try {
    const settingsRes = await fetch(new URL(req.url).origin + '/api/tta/settings')
    if (settingsRes.ok) {
      const { data } = await settingsRes.json()
      launch = data?.launch_date || null
    }
  } catch {}

  const id = crypto.randomUUID()

  const stream = new ReadableStream({
    start(controller) {
      connections.add({ id, controller })
      // Immediately send a hello frame
      controller.enqueue(`event: stats\ndata: ${JSON.stringify({ viewerCount: connections.size, cheerCount, secondsRemaining: secondsUntil(launch), reveal: secondsUntil(launch) === 0 })}\n\n`)
      const interval = setInterval(() => {
        const secs = secondsUntil(launch)
        const payload = { viewerCount: connections.size, cheerCount, secondsRemaining: secs, reveal: secs === 0 }
        controller.enqueue(`event: stats\ndata: ${JSON.stringify(payload)}\n\n`)
        if (secs === 0) {
          // After reveal keep sending updated cheer/view counts for a short while
        }
      }, 1000)
      ;(controller as any)._interval = interval
    },
    cancel() {
      connections.forEach(c => { if (c.id === id) connections.delete(c) })
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    }
  })
}

export async function POST(req: Request) {
  // Allow posting { type: 'cheer' }
  try {
    const body = await req.json().catch(() => ({}))
    if (body?.type === 'cheer') {
      cheerCount++
      // Broadcast updated stats immediately
      const payload = `event: stats\ndata: ${JSON.stringify({ viewerCount: connections.size, cheerCount, secondsRemaining: 0, reveal: true })}\n\n`
      connections.forEach(c => c.controller.enqueue(payload))
      return NextResponse.json({ success: true, cheerCount })
    }
    return NextResponse.json({ success: false })
  } catch {
    return NextResponse.json({ success: false }, { status: 400 })
  }
}
