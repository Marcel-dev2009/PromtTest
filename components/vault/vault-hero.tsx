"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function VaultHero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 md:py-28">
      {/* Background elements */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `url('/subtle-grid-pattern.png')`,
          backgroundSize: "30px 30px",
        }}
      />

      <div className="absolute -left-20 -top-20 h-[40rem] w-[40rem] rounded-full bg-purple-900/20 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-[35rem] w-[35rem] rounded-full bg-cyan-900/20 blur-3xl" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-purple-600/20 to-cyan-600/20 backdrop-blur-sm">
              <Sparkles className="h-7 w-7 text-purple-400" />
            </div>

            <h1 className="mb-6 bg-gradient-to-r from-white to-white/80 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl">
              Welcome to My Vault
            </h1>

            <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 sm:text-xl">
              Discover premium digital and physical products designed to help you excel in today&apos;s digital landscape and
              transform your career.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0"
          >
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-secondary-600 to-primary-600 text-white border-none"
            >
              <Link href="/my-vault/store">Browse All Products</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-purple-500/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            >
              <a href="#featured-products">Featured Products</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
