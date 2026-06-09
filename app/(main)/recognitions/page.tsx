import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import ComingSoon from "@/components/coming-soon"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getComingSoonPage } from "@/lib/content/coming-soon"
import { listRecognitions } from "@/lib/content/recognitions"

export const dynamic = "force-dynamic"
export const revalidate = 0

export const metadata: Metadata = {
  title: "Awards & Recognitions | Owoh Rejoice",
  description: "Explore Owoh Rejoice's awards, certifications, press coverage, and professional recognitions.",
}

export default async function RecognitionsPage() {
  const comingSoon = await getComingSoonPage("/recognitions")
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

  const recognitions = await listRecognitions(0, 500)
  const awards = recognitions.filter((r) => r.type === "award")
  const certifications = recognitions.filter((r) => r.type === "certification")
  const press = recognitions.filter((r) => r.type === "press")

  const Section = ({ title, items }: { title: string; items: any[] }) => (
    <section className="py-14">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">{title}</h2>
            <p className="mt-1 text-slate-600">{items.length} item{items.length === 1 ? "" : "s"}</p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-slate-600">No items yet.</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((r) => (
              <Card key={r.slug} className="overflow-hidden">
                <div className="relative aspect-[16/9] bg-slate-50">
                  <Image
                    src={r.image_url || "/placeholder.svg"}
                    alt={r.title}
                    fill
                    className="object-contain p-6"
                  />
                </div>
                <CardContent className="p-5">
                  <div className="mb-2 flex flex-wrap gap-2">
                    <Badge variant="secondary">{r.type}</Badge>
                    {r.year && <Badge variant="outline">{r.year}</Badge>}
                    {r.category && <Badge variant="outline">{r.category}</Badge>}
                    {r.publication && <Badge variant="outline">{r.publication}</Badge>}
                  </div>
                  <h3 className="line-clamp-2 text-lg font-semibold text-slate-900">{r.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">{r.description}</p>
                  <div className="mt-4">
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/recognitions/${r.slug}`}>View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )

  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-slate-900 py-24 md:py-28">
        <div className="absolute inset-0 bg-[url('/subtle-grid-pattern.png')] bg-repeat opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800/90" />
        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">Awards & Recognitions</h1>
            <p className="mt-6 text-lg text-slate-300">Awards, certifications, and press coverage.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <Badge className="bg-white/10 text-white">Awards: {awards.length}</Badge>
              <Badge className="bg-white/10 text-white">Certifications: {certifications.length}</Badge>
              <Badge className="bg-white/10 text-white">Press: {press.length}</Badge>
            </div>
          </div>
        </div>
      </section>

      <Section title="Awards" items={awards} />
      <div className="border-t border-slate-100" />
      <Section title="Certifications" items={certifications} />
      <div className="border-t border-slate-100" />
      <Section title="Press" items={press} />
    </main>
  )
}
