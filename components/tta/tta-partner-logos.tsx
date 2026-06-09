/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

type Partner = { id: string; name: string; logo_url: string }

export default function TTAPartnerLogos() {
  const [partners, setPartners] = useState<Partner[]>([])
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    ;(async () => {
      try {
        const res = await fetch("/api/tta/partners", { cache: "no-store" })
        if (res.ok) {
          const json = await res.json()
          setPartners(json.data || [])
        }
      } catch {
        // ignore
      }
    })()
  }, [])

  if (!isClient) return null

  // Double the partners for seamless infinite scroll
  const duplicatedPartners = [...partners, ...partners]

  return (
    <section className="py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-10">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Our Partners</h3>
          <p className="text-purple-300">Organizations helping us bring tech education to young minds</p>
        </div>
      </div>

      {/* Scrolling Logo Band */}
      <div className="relative">
        {/* Gradient overlays for seamless effect */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-purple-950 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-purple-950 to-transparent z-10" />

        {/* Scrolling container */}
        <div className="flex overflow-hidden">
          <div
            className="flex items-center gap-12 py-6"
            style={{
              animation: "scroll 30s linear infinite",
            }}
          >
            {duplicatedPartners.map((partner, index) => (
              <div key={`${partner.id}-${index}`} className="flex-shrink-0 group">
                <div className="w-40 h-20 bg-purple-900/50 backdrop-blur-sm rounded-2xl border border-purple-500/30 flex items-center justify-center p-4 transition-all duration-300 hover:bg-purple-800/50 hover:border-purple-400/50 hover:scale-105">
                  <Image
                    src={partner.logo_url || "/placeholder.svg"}
                    alt={partner.name}
                    width={120}
                    height={60}
                    className="max-h-full w-auto object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  )
}
