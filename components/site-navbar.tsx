/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ExternalLink, Sparkles, BookOpen, MessageSquare, Mic, Search, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMobile } from "@/hooks/use-mobile"
import { MusicToggle } from "@/components/ui/music-toggle"
import BrandLogo from "@/components/ui/brand-logo"

// Navigation links with dropdown menus
const navigationItems = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Projects",
    href: "/projects",
  },
  {
    name: "Recognitions",
    href: "/recognitions",
  },
  {
    name: "Speaking",
    href: "/speaking",
  },
  {
    name: "Blog",
    href: "https://medium.com/@owohrejoice",
    isExternal: true,
  },
  {
    name: "TTA",
    href: "/tta",
  },
  {
    name: "Contact",
    href: "/contact",
  },
]

export default function SiteNavbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  // Handle scroll events to change navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  // Handle search
  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    
    if (query.trim().length < 2) {
      setSearchResults([])
      return
    }

    setIsSearching(true)

    try {
      // Search through navigation items
      const navResults = navigationItems
        .filter(item => 
          item.name.toLowerCase().includes(query.toLowerCase())
        )
        .map(item => ({
          type: 'page',
          title: item.name,
          description: '',
          href: item.href,
          isExternal: item.isExternal
        }))

      // Search database content
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
      const data = await response.json()
      
      // Combine navigation and database results
      const allResults = [...navResults, ...(data.results || [])]
      setSearchResults(allResults)
    } catch (error) {
      console.error('Search error:', error)
      // Fallback to just navigation results
      const navResults = navigationItems
        .filter(item => 
          item.name.toLowerCase().includes(query.toLowerCase())
        )
        .map(item => ({
          type: 'page',
          title: item.name,
          description: '',
          href: item.href,
          isExternal: item.isExternal
        }))
      setSearchResults(navResults)
    } finally {
      setIsSearching(false)
    }
  }

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // ESC to close search
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false)
        setSearchQuery("")
        setSearchResults([])
      }
      // Cmd/Ctrl + K to open search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsSearchOpen(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSearchOpen])

  // Toggle dropdown menu
  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null)
    } else {
      setActiveDropdown(name)
    }
  }

  // Check if a link is active
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen ? "bg-slate-950/90 backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      {/* Top border gradient - visible when scrolled */}
      <div
        className={`absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-secondary-700 via-primary-700 to-secondary-700 transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center" aria-label="Go to homepage">
            <BrandLogo
              variant="white"
              width={2967}
              height={704}
              priority
              className="h-8 w-auto transition-transform duration-300 group-hover:scale-[1.03] md:h-9"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex space-x-1">
              {navigationItems.map((item) => (
                <li key={item.name} className="relative">
                  <Link
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    className={`relative flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive(item.href) ? "text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.name}
                    {item.isExternal && <ExternalLink className="ml-1 h-3 w-3" />}
                    {isActive(item.href) && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-secondary-700 to-primary-700"
                        layoutId="navbar-indicator"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA Button & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white backdrop-blur-sm transition-colors hover:bg-white/10"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>

            <MusicToggle />

            <Button asChild className="hidden bg-gradient-to-r from-secondary-700 to-primary-700 text-white md:flex">
              <Link href="/my-vault" className="flex items-center gap-1">
                <span>Visit My Vault</span>
                {/* <ExternalLink className="h-4 w-4" /> */}
              </Link>
            </Button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white backdrop-blur-sm transition-colors hover:bg-white/10 md:hidden"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Now with scrolling */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100vh - 5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-20 z-40 overflow-hidden bg-slate-950/95 backdrop-blur-lg md:hidden"
          >
            <div className="container mx-auto h-full max-w-7xl px-4 pb-8 pt-4 sm:px-6 lg:px-8">
              <div className="flex h-full flex-col overflow-y-auto">
                <nav className="space-y-6">
                  <div className="space-y-2">
                    {navigationItems.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          target={item.isExternal ? "_blank" : undefined}
                          rel={item.isExternal ? "noopener noreferrer" : undefined}
                          className={`flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-lg font-medium text-white transition-colors hover:bg-white/10 ${
                            isActive(item.href) ? "border-secondary-700/50 bg-white/10" : ""
                          }`}
                        >
                          <span>{item.name}</span>
                          {item.isExternal && <ExternalLink className="h-4 w-4" />}
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="pt-4"
                  >
                    <Button
                      asChild
                      className="w-full bg-gradient-to-r from-secondary-700 to-primary-700 py-6 text-base text-white"
                    >
                      <Link href="/my-vault" className="flex items-center justify-center gap-2">
                        <span>Visit my Vault</span>
                        {/* <ExternalLink className="h-5 w-5" /> */}
                      </Link>
                    </Button>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-secondary-700/20 to-primary-700/20">
                        <Sparkles className="h-6 w-6 text-secondary-400" />
                      </div>
                      <h3 className="text-xl font-bold text-white">Ready to collaborate?</h3>
                      <p className="mt-2 text-sm text-slate-300">
                        Let&apos;s work together to create innovative solutions for global challenges.
                      </p>
                      <div className="mt-4 flex space-x-3">
                        <Link
                          href="/contact"
                          className="flex items-center gap-1 text-sm font-medium text-secondary-400 transition-colors hover:text-white"
                        >
                          <MessageSquare className="h-4 w-4" />
                          <span>Message</span>
                        </Link>
                        <Link
                          href="/speaking"
                          className="flex items-center gap-1 text-sm font-medium text-secondary-400 transition-colors hover:text-white"
                        >
                          <Mic className="h-4 w-4" />
                          <span>Speaking</span>
                        </Link>
                        <Link
                          href="https://medium.com/@owohrejoice"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-sm font-medium text-secondary-400 transition-colors hover:text-white"
                        >
                          <BookOpen className="h-4 w-4" />
                          <span>Blog</span>
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </nav>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/90 pt-32 backdrop-blur-md"
            onClick={() => {
              setIsSearchOpen(false)
              setSearchQuery("")
              setSearchResults([])
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for pages, projects, or topics... (Cmd/Ctrl+K)"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pl-12 text-lg text-white backdrop-blur-sm focus:border-secondary-700 focus:outline-none focus:ring-2 focus:ring-secondary-700/50"
                  autoFocus
                />
                <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                <button
                  className="absolute right-4 top-3.5 text-slate-400 hover:text-white"
                  onClick={() => {
                    setIsSearchOpen(false)
                    setSearchQuery("")
                    setSearchResults([])
                  }}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Search Results */}
              {searchQuery.trim().length >= 2 && (
                <div className="mt-4 max-h-96 overflow-y-auto rounded-xl border border-white/10 bg-slate-900/90 backdrop-blur-sm">
                  {isSearching ? (
                    <div className="p-8 text-center">
                      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-secondary-700"></div>
                      <p className="mt-4 text-sm text-slate-400">Searching...</p>
                    </div>
                  ) : searchResults.length > 0 ? (
                    <div className="divide-y divide-white/5">
                      {searchResults.map((result, index) => (
                        <Link
                          key={index}
                          href={result.href}
                          target={result.isExternal ? "_blank" : undefined}
                          rel={result.isExternal ? "noopener noreferrer" : undefined}
                          className="block p-4 transition-colors hover:bg-white/5"
                          onClick={() => {
                            setIsSearchOpen(false)
                            setSearchQuery("")
                            setSearchResults([])
                          }}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-medium text-white">{result.title}</h3>
                                {result.isExternal && (
                                  <ExternalLink className="h-4 w-4 text-slate-400" />
                                )}
                              </div>
                              {result.description && (
                                <p className="mt-1 text-sm text-slate-400 line-clamp-2">
                                  {result.description}
                                </p>
                              )}
                              <div className="mt-2 flex items-center gap-2">
                                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                                  result.type === 'project' ? 'bg-blue-500/10 text-blue-400' :
                                  result.type === 'recognition' ? 'bg-yellow-500/10 text-yellow-400' :
                                  result.type === 'speaking' ? 'bg-purple-500/10 text-purple-400' :
                                  result.type === 'course' ? 'bg-green-500/10 text-green-400' :
                                  'bg-slate-500/10 text-slate-400'
                                }`}>
                                  {result.type === 'project' ? 'Project' :
                                   result.type === 'recognition' ? 'Recognition' :
                                   result.type === 'speaking' ? 'Speaking' :
                                   result.type === 'course' ? 'Course' :
                                   'Page'}
                                </span>
                                {result.metadata && (
                                  <span className="text-xs text-slate-500">• {result.metadata}</span>
                                )}
                              </div>
                            </div>
                            <ArrowRight className="mt-1 h-5 w-5 flex-shrink-0 text-slate-400" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-sm text-slate-400">No results found for `${searchQuery}`</p>
                      <p className="mt-2 text-xs text-slate-500">Try searching with different keywords</p>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4 text-center text-sm text-slate-400">
                Press <kbd className="rounded bg-white/10 px-2 py-1 text-xs">ESC</kbd> to close • 
                <kbd className="ml-2 rounded bg-white/10 px-2 py-1 text-xs">↑↓</kbd> to navigate
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
