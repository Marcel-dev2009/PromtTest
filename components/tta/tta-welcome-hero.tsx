/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import { useState, useEffect, useRef } from "react"
import {
  Sparkles,
  ArrowRight,
  Play,
  Users,
  BookOpen,
  Rocket,
  ChevronDown,
  Star,
  Heart,
  Zap,
  Globe,
  Award,
  X,
  Instagram,
  Facebook,
  FileText,
  Tv,
  Youtube,
  Linkedin,
  Link as LinkIcon,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { getOptimizedCloudinaryUrl, getResponsiveSrcSet } from "@/lib/cloudinary"
import TTAPartnerLogos from "@/components/tta/tta-partner-logos"

type MediaType = 'instagram' | 'facebook' | 'medium' | 'tv' | 'youtube' | 'linkedin' | 'other'

interface FeaturedMedia {
  id: string
  type: MediaType
  title: string
  url: string
  thumbnail: string
  description?: string
}

interface TTAWelcomeHeroProps {
  onContinue: () => void
  onViewProject?: () => void
  heroImage?: string
  featuredMedia?: FeaturedMedia[]
}

export default function TTAWelcomeHero({
  onContinue,
  onViewProject,
  heroImage = "/placeholder.jpg",
  featuredMedia = [],
}: TTAWelcomeHeroProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [activeMedia, setActiveMedia] = useState<FeaturedMedia | null>(null)
  const [scrollY, setScrollY] = useState(0)
  const [resolvedHeroImage, setResolvedHeroImage] = useState(heroImage || "/placeholder.jpg")
  const [didFallback, setDidFallback] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      if (containerRef.current) {
        setScrollY(window.scrollY)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setResolvedHeroImage(heroImage || "/placeholder.jpg")
    setDidFallback(false)
  }, [heroImage])

  // Helper function to get platform icon
  const getMediaIcon = (type: MediaType) => {
    switch (type) {
      case 'instagram': return Instagram
      case 'facebook': return Facebook
      case 'medium': return FileText
      case 'tv': return Tv
      case 'youtube': return Youtube
      case 'linkedin': return Linkedin
      default: return LinkIcon
    }
  }

  // Helper function to get platform color
  const getMediaColor = (type: MediaType) => {
    switch (type) {
      case 'instagram': return 'from-purple-500 via-pink-500 to-orange-500'
      case 'facebook': return 'from-blue-600 to-blue-400'
      case 'medium': return 'from-gray-800 to-gray-600'
      case 'tv': return 'from-red-600 to-red-400'
      case 'youtube': return 'from-red-600 to-red-500'
      case 'linkedin': return 'from-blue-700 to-blue-500'
      default: return 'from-purple-500 to-cyan-500'
    }
  }

  // Helper function to get platform name
  const getMediaPlatformName = (type: MediaType) => {
    switch (type) {
      case 'instagram': return 'Instagram'
      case 'facebook': return 'Facebook'
      case 'medium': return 'Medium'
      case 'tv': return 'TV'
      case 'youtube': return 'YouTube'
      case 'linkedin': return 'LinkedIn'
      default: return 'External Link'
    }
  }

  const features = [
    { icon: BookOpen, label: "Free & Paid Courses", color: "from-emerald-400 to-green-500" },
    { icon: Users, label: "Ages 7-30+", color: "from-blue-400 to-cyan-500" },
    { icon: Rocket, label: "Easy to Navigate", color: "from-orange-400 to-red-500" },
    { icon: Star, label: "Curated Content", color: "from-purple-400 to-pink-500" },
  ]

  const floatingIcons = [
    { Icon: Heart, delay: 0, x: "10%", y: "20%" },
    { Icon: Star, delay: 1, x: "85%", y: "15%" },
    { Icon: Zap, delay: 2, x: "90%", y: "60%" },
    { Icon: Globe, delay: 3, x: "5%", y: "70%" },
    { Icon: Award, delay: 4, x: "80%", y: "80%" },
  ]

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900 overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full bg-purple-500/20 blur-3xl"
          style={{
            left: "-10%",
            top: "-10%",
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full bg-cyan-500/15 blur-3xl"
          style={{
            right: "-10%",
            bottom: "20%",
            transform: `translateY(${scrollY * -0.1}px)`,
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full bg-pink-500/10 blur-3xl"
          style={{
            left: "40%",
            top: "50%",
            transform: `translateY(${scrollY * 0.05}px)`,
          }}
        />

        {/* Floating Icons */}
        {floatingIcons.map(({ Icon, delay, x, y }, index) => (
          <div
            key={index}
            className="absolute text-purple-500/20"
            style={{
              left: x,
              top: y,
              animation: `float ${6 + delay}s ease-in-out infinite`,
              animationDelay: `${delay}s`,
            }}
          >
            <Icon className="w-8 h-8" />
          </div>
        ))}

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col pt-20">
          {/* Skip Intro Button - Fixed Position */}
          <div className="fixed top-24 right-4 z-50">
            <Button
              onClick={() => {
                try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
                onContinue();
              }}
              className="bg-purple-900/80 backdrop-blur-md border-2 border-purple-500/50 text-purple-200 hover:bg-purple-800/80 hover:border-purple-400 rounded-full px-6 py-3 shadow-xl shadow-purple-500/20 transition-all duration-300 hover:scale-105"
            >
              Skip Intro
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Hero Content */}
          <div className="flex-1 flex items-center px-4 py-12">
            <div className="max-w-7xl mx-auto w-full">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content - Hero Image (moved to top/first) */}
                <div
                  className={`order-2 lg:order-1 relative transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
                    }`}
                >
                  {/* Main Image Container */}
                  <div className="relative">
                    {/* Glow Effect */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/30 via-cyan-500/30 to-purple-500/30 rounded-3xl blur-2xl opacity-60" />

                    {/* Image Frame */}
                    <div className="relative rounded-3xl overflow-hidden border-2 border-purple-500/30 shadow-2xl shadow-purple-900/50">
                      {/* Optimized responsive image with robust fallback */}
                      <img
                        src={getOptimizedCloudinaryUrl(resolvedHeroImage, {
                          width: 1920,
                          quality: 'auto:best',
                          format: 'auto',
                          crop: 'limit', // Preserve exact crop from admin
                        })}
                        srcSet={getResponsiveSrcSet(resolvedHeroImage, [640, 768, 1024, 1280, 1536, 1920, 2560], 'limit')}
                        sizes="(max-width: 640px) 640px, (max-width: 1024px) 1024px, (max-width: 1536px) 1536px, 1920px"
                        alt="TTA students learning technology"
                        className="w-full aspect-[3/4] object-cover"
                        loading="eager"
                        onError={() => {
                          if (!didFallback) {
                            setResolvedHeroImage('/placeholder.jpg')
                            setDidFallback(true)
                          }
                        }}
                      />

                      {/* Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 via-transparent to-transparent" />

                      {/* Floating Cards */}
                      <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                        <div className="flex-1 bg-purple-900/80 backdrop-blur-md rounded-2xl p-4 border border-purple-500/30">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                              <BookOpen className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="text-white font-bold">Learn Tech</div>
                              <div className="text-purple-300 text-xs">Start your journey</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 bg-purple-900/80 backdrop-blur-md rounded-2xl p-4 border border-purple-500/30">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                              <Users className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="text-white font-bold">Join 500+</div>
                              <div className="text-purple-300 text-xs">Active learners</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-3xl blur-2xl opacity-40 animate-pulse" />
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-40 animate-pulse delay-1000" />
                  </div>
                </div>

                {/* Right Content - Text and CTA */}
                <div
                  className={`order-1 lg:order-2 space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
                    }`}
                >
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full border border-purple-500/30">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-purple-200 text-sm font-medium">An NYSC CDS Initiative</span>
                  </div>

                  <div className="inline-flex w-fit items-center rounded-xl bg-white px-3 py-2 shadow-lg">
                    <img src="/tta/owohrejoice.comtta.png" alt="The Tech Advantage logo" className="h-10 w-auto object-contain" />
                  </div>

                  {/* Main Heading */}
                  <div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-4">
                      <span className="block">Unlock Your</span>
                      <span className="block bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 text-transparent bg-clip-text bg-[length:200%_100%] animate-gradient">
                        Tech Future
                      </span>
                    </h1>
                    <p className="text-xl text-purple-200 leading-relaxed max-w-lg">
                      Free and premium tech courses designed for learners aged 7-30+. Your journey into
                      technology starts here.
                    </p>
                  </div>

                  {/* Feature Pills */}
                  <div className="flex flex-wrap gap-3">
                    {features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-4 py-2 bg-purple-900/50 backdrop-blur-sm rounded-full border border-purple-500/30 hover:border-purple-400/50 transition-colors group"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div
                          className={`w-6 h-6 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center`}
                        >
                          <feature.icon className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-purple-200 text-sm font-medium">{feature.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      onClick={() => {
                        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
                        onContinue();
                      }}
                      size="lg"
                      className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-8 py-6 rounded-full text-lg font-bold shadow-2xl shadow-purple-500/30 transition-all duration-300 hover:scale-105 hover:shadow-purple-500/50 group"
                    >
                      Get Started Now
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={onViewProject}
                      className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20 bg-transparent px-8 py-6 rounded-full text-lg font-medium group"
                    >
                      <Play className="mr-2 w-5 h-5" />
                      Learn About The Project
                    </Button>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-6 pt-6 border-t border-purple-500/20">
                    <div>
                      <div className="text-3xl font-bold text-white">50+</div>
                      <div className="text-purple-300 text-sm">Curated Courses</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white">7-30+</div>
                      <div className="text-purple-300 text-sm">Age Range</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white">Free</div>
                      <div className="text-purple-300 text-sm">Access Available</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="pb-8 flex justify-center">
            <button
              onClick={() => {
                const videosSection = document.getElementById("videos-section")
                videosSection?.scrollIntoView({ behavior: "smooth" })
              }}
              className="flex flex-col items-center gap-2 text-purple-300 hover:text-white transition-colors group"
            >
              <span className="text-sm">Explore More</span>
              <ChevronDown className="w-6 h-6 animate-bounce" />
            </button>
          </div>
        </section>

        {/* Featured Media Section */}
        {featuredMedia.length > 0 && (
          <section id="videos-section" className="py-20 px-4 bg-purple-950/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto">
              {/* Section Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full border border-purple-500/30 mb-6">
                  <Globe className="w-5 h-5 text-purple-400" />
                  <span className="text-purple-200 text-sm font-medium">Featured Content</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Watch & Learn</h2>
                <p className="text-purple-200 text-lg max-w-2xl mx-auto">
                  Explore our featured content from various platforms to learn more about The Tech Advantage and how it can transform your tech journey.
                </p>
              </div>

              {/* Media Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {featuredMedia.map((media, index) => {
                  const MediaIcon = getMediaIcon(media.type)
                  const gradientColor = getMediaColor(media.type)

                  return (
                    <div
                      key={media.id}
                      className="group relative cursor-pointer"
                      onClick={() => setActiveMedia(media)}
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        animation: "fadeInUp 0.6s ease-out forwards",
                      }}
                    >
                      {/* Media Card */}
                      <div className="relative aspect-[9/16] rounded-2xl overflow-hidden border-2 border-purple-500/30 group-hover:border-purple-400/50 transition-all duration-300 group-hover:scale-[1.02] shadow-lg shadow-purple-900/50">
                        {/* Thumbnail */}
                        <img
                          src={media.thumbnail || "/placeholder.svg"}
                          alt={media.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                          style={{
                            backgroundColor: '#1e1b4b',
                          }}
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-950 via-purple-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                        {/* External Link Icon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
                            <ExternalLink className="w-8 h-8 text-white" />
                          </div>
                        </div>

                        {/* Platform Badge */}
                        <div className="absolute top-3 right-3">
                          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradientColor} flex items-center justify-center`}>
                            <MediaIcon className="w-4 h-4 text-white" />
                          </div>
                        </div>

                        {/* Media Info */}
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="text-white font-bold text-sm mb-1 line-clamp-2">{media.title}</h3>
                          {media.description && (
                            <p className="text-purple-300 text-xs line-clamp-1">{media.description}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* Mission Section */}
        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-purple-900/60 to-purple-800/40 backdrop-blur-md rounded-3xl border border-purple-500/30 p-8 md:p-12 relative overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-cyan-400 rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-white">Our Mission</h2>
                </div>

                <p className="text-purple-100 text-lg leading-relaxed mb-8">
                  The Tech Advantage is a passionate initiative to bring technology education to young boys on the
                  streets, children in primary schools, secondary schools, and basic educational institutions. We
                  believe every child, regardless of their background, deserves access to quality tech education that
                  can transform their future.
                </p>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-purple-800/40 rounded-2xl p-6 border border-purple-500/20">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center mb-4">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Inclusive Access</h3>
                    <p className="text-purple-300 text-sm">
                      Free courses for everyone, premium options for deeper learning
                    </p>
                  </div>
                  <div className="bg-purple-800/40 rounded-2xl p-6 border border-purple-500/20">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Curated Content</h3>
                    <p className="text-purple-300 text-sm">Hand-picked courses suitable for young learners aged 7-18</p>
                  </div>
                  <div className="bg-purple-800/40 rounded-2xl p-6 border border-purple-500/20">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center mb-4">
                      <Rocket className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Easy Navigation</h3>
                    <p className="text-purple-300 text-sm">Simple, intuitive interface designed for young minds</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-2xl flex items-center justify-center shadow-2xl shadow-purple-500/40 animate-bounce-slow">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
              <p className="text-purple-200 text-lg max-w-2xl mx-auto">
                Join hundreds of young learners who are already discovering the power of technology. Your tech adventure
                begins with a single click.
              </p>
            </div>

            <Button
              onClick={() => {
                try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
                onContinue();
              }}
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-12 py-7 rounded-full text-xl font-bold shadow-2xl shadow-purple-500/30 transition-all duration-300 hover:scale-105 hover:shadow-purple-500/50 group"
            >
              Continue to Registration
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Button>

            <p className="mt-6 text-purple-400 text-sm">An Owoh Rejoice personal NYSC CDS Project</p>
          </div>
        </section>
      </div>
      <TTAPartnerLogos />
      {/* Media Modal */}
      {activeMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fadeIn"
          onClick={() => setActiveMedia(null)}
        >
          <div className="relative w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setActiveMedia(null)}
              className="absolute -top-12 right-0 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-purple-300 transition-all backdrop-blur-sm"
              aria-label="Close media"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Media Card */}
            <div className="bg-gradient-to-br from-purple-900/90 to-slate-900/90 backdrop-blur-xl rounded-3xl overflow-hidden border-2 border-purple-500/30 shadow-2xl">
              <div className="p-8 text-center space-y-6">
                {/* Platform Icon */}
                <div className={`w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br ${getMediaColor(activeMedia.type)} flex items-center justify-center shadow-lg`}>
                  {(() => {
                    const MediaIcon = getMediaIcon(activeMedia.type)
                    return <MediaIcon className="w-10 h-10 text-white" />
                  })()}
                </div>

                {/* Message */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">View on {getMediaPlatformName(activeMedia.type)}</h3>
                  <p className="text-purple-300 mb-6">
                    Click the button below to view this content directly on {getMediaPlatformName(activeMedia.type)} where you can also engage with the content!
                  </p>
                </div>

                {/* Action Button */}
                <a
                  href={activeMedia.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r ${getMediaColor(activeMedia.type)} hover:opacity-90 text-white rounded-full text-lg font-bold shadow-2xl shadow-purple-500/30 transition-all duration-300 hover:scale-105 group`}
                >
                  {(() => {
                    const MediaIcon = getMediaIcon(activeMedia.type)
                    return <MediaIcon className="w-6 h-6" />
                  })()}
                  Open on {getMediaPlatformName(activeMedia.type)}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>

                {/* Helper Text */}
                <p className="text-purple-400 text-sm">Opens in a new tab</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-gradient {
          animation: gradient 4s ease infinite;
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  )
}
