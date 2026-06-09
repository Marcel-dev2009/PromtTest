import type { Metadata } from "next"
import Link from "next/link"
import ComingSoon from "@/components/coming-soon"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getComingSoonPage } from "@/lib/content/coming-soon"
import { listSpeaking } from "@/lib/content/speaking"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Speaking Engagements | Owoh Rejoice",
  description:
    "Explore Owoh Rejoice's speaking engagements, workshops, and presentations on technology, leadership, and innovation.",
}

export default async function SpeakingPage() {
  const comingSoon = await getComingSoonPage("/speaking")
  if (comingSoon.enabled) {
    return (
      <ComingSoon
        title={comingSoon.title ?? undefined}
        description={comingSoon.description ?? undefined}
        estimatedDate={comingSoon.estimated_date ?? undefined}
        showNotifyMe={comingSoon.show_notify_me ?? undefined}
      />
    )
  }

  const engagements = await listSpeaking(0, 500)

  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-24 md:py-28">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">Speaking</h1>
            <p className="mt-6 text-lg text-slate-300">Talks, workshops, panels, and presentations.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <Badge className="bg-white/10 text-white">Total: {engagements.length}</Badge>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {engagements.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-slate-600">No engagements yet.</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {engagements.map((e) => (
                <Card key={e.slug} className="h-full">
                  <CardContent className="p-5">
                    <div className="mb-2 flex flex-wrap gap-2">
                      {e.event_type && <Badge variant="secondary">{e.event_type}</Badge>}
                      {e.date && <Badge variant="outline">{new Date(e.date).toLocaleDateString()}</Badge>}
                      {e.location && <Badge variant="outline">{e.location}</Badge>}
                      {e.is_virtual && <Badge variant="outline">Virtual</Badge>}
                      {e.status && <Badge variant="outline">{e.status}</Badge>}
                    </div>

                    <h3 className="line-clamp-2 text-lg font-semibold text-slate-900">{e.title}</h3>
                    {e.event && <p className="mt-1 text-sm font-medium text-slate-700">{e.event}</p>}
                    <p className="mt-3 line-clamp-3 text-sm text-slate-600">{e.description}</p>

                    <div className="mt-4">
                      <Button asChild variant="outline" className="w-full">
                        <Link href={`/speaking/${e.slug}`}>View Details</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
