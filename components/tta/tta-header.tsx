"use client"

import Link from "next/link"
import { Sparkles, Home, Users } from "lucide-react"

export default function TTAHeader() {
  return (
    <header className="sticky top-0 z-50 bg-purple-950/80 backdrop-blur-lg border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/tta" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">TTA</h1>
              <p className="text-[10px] text-purple-300 -mt-1">The Tech Advantage</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-purple-200 hover:text-white transition-colors text-sm"
            >
              <Home className="w-4 h-4" />
              Main Site
            </Link>
            <Link
              href="/tta/admin"
              className="flex items-center gap-2 text-purple-200 hover:text-white transition-colors text-sm"
            >
              <Users className="w-4 h-4" />
              Admin
            </Link>
          </nav>

          {/* Mobile Menu */}
          <div className="flex md:hidden items-center gap-4">
            <Link href="/" className="text-purple-200 hover:text-white">
              <Home className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
