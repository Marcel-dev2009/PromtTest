/* eslint-disable react-hooks/purity */
"use client"

import { useState } from "react"
import { Play, Sparkles, ArrowRight, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getVideoThumbnailUrl, toPlayableVideoUrl, toYouTubeEmbedUrl } from "@/lib/tta-video"

interface TTAWelcomeVideoProps {
  onComplete: () => void
  onViewProject?: () => void
  videoUrl?: string
  compact?: boolean
}

export default function TTAWelcomeVideo({ onComplete, onViewProject, videoUrl, compact = false }: TTAWelcomeVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  const playableUrl = toPlayableVideoUrl(videoUrl || "https://www.youtube.com/watch?v=dQw4w9WgXcQ")
  const isCloudinaryVideo = playableUrl.includes("res.cloudinary") && playableUrl.includes("/video/")
  const iframeUrl = toYouTubeEmbedUrl(playableUrl)
  const previewThumbnail = getVideoThumbnailUrl(playableUrl)

  const handlePlay = () => {
    setIsPlaying(true)
  }

  const handleSkip = () => {
    onComplete()
  }

  return (
    <div className={`${compact ? "" : "min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900"} flex flex-col`}>
      {/* Animated background */}
      {!compact && (
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-purple-500/10"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>
      )}

      {/* Main Content */}
      <div className={`flex-1 flex flex-col items-center justify-center px-4 ${compact ? "py-4" : "py-20 pt-28"} relative z-10`}>
        {/* Logo */}
        <div className={`${compact ? "mb-4" : "mb-10"} text-center`}>
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-white shadow-2xl shadow-purple-500/30 p-2">
            <img src="/tta/owohrejoice.comtta.png" alt="The Tech Advantage logo" className="h-full w-full object-contain" />
          </div>
          <h1 className="text-3xl md:text-4xl font-semibold text-white mb-2">The Tech Advantage</h1>
          <p className="text-purple-300 text-base md:text-lg">It was my dream, now it&apos;s their advantage.</p>
        </div>

        {/* Video Player Area */}
        <div className="w-full max-w-4xl mx-auto">
          {!isPlaying ? (
            <div
              className="relative aspect-video bg-purple-900/50 rounded-3xl border border-purple-500/30 overflow-hidden group cursor-pointer"
              onClick={handlePlay}
            >
              {/* Placeholder/Thumbnail */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-800/50 to-cyan-800/50 flex items-center justify-center">
                {previewThumbnail && (
                  <img
                    src={previewThumbnail}
                    alt="Welcome video preview"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-black/45" />
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-6 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300 group-hover:scale-110 transform">
                    <Play className="w-12 h-12 text-white ml-2" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Welcome to TTA</h3>
                  <p className="text-purple-200 max-w-md mx-auto px-4">
                    Watch this short video to learn how to use this portal and find the best tech courses for you!
                  </p>
                </div>
              </div>

              {/* Decorative elements (removed age mention) */}
            </div>
          ) : (
            <div className="relative aspect-video bg-black rounded-3xl overflow-hidden">
              {isCloudinaryVideo ? (
                <video
                  className="w-full h-full"
                  src={playableUrl}
                  autoPlay
                  muted={isMuted}
                  controls
                  playsInline
                />
              ) : iframeUrl ? (
                <iframe
                  className="w-full h-full"
                  src={iframeUrl + "?autoplay=1&mute=1&rel=0&modestbranding=1"}
                  title="TTA Welcome Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-900 text-slate-200">
                  <div className="max-w-md text-center px-6">
                    <p className="mb-3 text-lg font-semibold">Video unavailable right now</p>
                    <p className="text-sm text-slate-400">Continue to registration or view the project story below.</p>
                  </div>
                </div>
              )}

              {/* Video Controls */}
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                {compact && (
                  <button
                    onClick={onComplete}
                    className="p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-8 px-4">
          <div className="bg-purple-900/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/30 text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🎓</span>
            </div>
            <h3 className="text-white font-bold mb-2">Free & Paid Courses</h3>
            <p className="text-purple-200 text-sm">Access both free and premium tech courses</p>
          </div>

          <div className="bg-purple-900/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/30 text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="text-white font-bold mb-2">Easy to Use</h3>
            <p className="text-purple-200 text-sm">Simple navigation designed for everyone</p>
          </div>

          <div className="bg-purple-900/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/30 text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center">
              <span className="text-2xl">⭐</span>
            </div>
            <h3 className="text-white font-bold mb-2">Curated Content</h3>
            <p className="text-purple-200 text-sm">Hand-picked courses, carefully curated</p>
          </div>
        </div>

        {/* Action Buttons */}
        {!compact && (
        <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
          <Button
            onClick={handleSkip}
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-8 py-6 rounded-full text-lg font-bold shadow-lg shadow-purple-500/30 transition-all duration-300 hover:scale-105"
          >
            Continue to Registration
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          {onViewProject && (
            <Button
              onClick={onViewProject}
              variant="outline"
              size="lg"
              className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20 rounded-full bg-transparent"
            >
              Learn About The Project
            </Button>
          )}

          {isPlaying && (
            <Button
              onClick={handleSkip}
              variant="outline"
              size="lg"
              className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20 rounded-full bg-transparent"
            >
              Skip Video
            </Button>
          )}
        </div>
        )}
      </div>

      {/* Footer */}
      {!compact && (
        <div className="py-6 text-center text-purple-400 text-sm">
          <p>
            An Owoh Rejoice personal NYSC CDS Project
          </p>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>
    </div>
  )
}
