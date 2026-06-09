"use client"

import { useState, useEffect, useRef, useCallback, useMemo } from "react"
import {
  Heart, Crown, Star, Sparkles, Code, Globe, Zap, Award, Rocket
} from "lucide-react"
import { getOptimizedCloudinaryUrl, getBlurPlaceholder } from "@/lib/cloudinary"

// ─── Icon map ────────────────────────────────────────────────
const ICON_MAP: Record<string, React.ElementType> = {
  heart: Heart,
  crown: Crown,
  star: Star,
  sparkles: Sparkles,
  code: Code,
  globe: Globe,
  zap: Zap,
  award: Award,
  rocket: Rocket,
}

function DynIcon({ name, className }: { name: string; className?: string }) {
  const Comp = ICON_MAP[name] || Sparkles
  return <Comp className={className} />
}

// ─── Optimised image component with blur-up LQIP ─────────────
function OptimizedImage({
  src,
  alt,
  className,
  width,
  height,
  quality = "auto:good",
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  quality?: "auto:best" | "auto:good" | "auto:eco" | "auto:low"
  priority?: boolean
}) {
  const [loaded, setLoaded] = useState(false)

  // Generate optimised URL (serves WebP/AVIF automatically, progressive)
  const optimizedSrc = useMemo(
    () =>
      getOptimizedCloudinaryUrl(src, {
        width,
        height,
        quality,
        crop: "fill",
        gravity: "face",
      }),
    [src, width, height, quality]
  )

  // Tiny blur placeholder (20px wide, low quality)
  const blurSrc = useMemo(() => getBlurPlaceholder(src), [src])

  // Preload priority images
  useEffect(() => {
    if (!priority || !optimizedSrc) return
    const link = document.createElement("link")
    link.rel = "preload"
    link.as = "image"
    link.href = optimizedSrc
    document.head.appendChild(link)
    return () => {
      document.head.removeChild(link)
    }
  }, [priority, optimizedSrc])

  // Use ref callback to detect if image was already cached
  const imgRefCallback = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth > 0) {
      setLoaded(true)
    }
  }, [])

  return (
    <div className={`relative overflow-hidden ${className || ""}`}>
      {/* Blur placeholder layer */}
      {blurSrc && !loaded && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={blurSrc}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover scale-110 blur-lg"
        />
      )}
      {/* Full image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRefCallback}
        src={optimizedSrc || src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  )
}

// ─── Types ───────────────────────────────────────────────────
export interface IntroSettings {
  enable_intro: boolean
  intro_duration: number
  name: string
  tagline: string
  logo_text: string
  background_video_url: string
  background_image_url: string
  profile_image_url: string
  titles: string[]
  identity_facts: { text: string; icon: string; color: string }[]
  phases: { text: string; icon: string }[]
  show_particles: boolean
  show_video_background: boolean
}

interface CinematicIntroProps {
  settings: IntroSettings
  onComplete: () => void
}

// ─── Static particle seeds (SSR‑safe) ─────────────────────
function makeParticles(count: number) {
  const seed = (i: number) => {
    const x = ((i * 7919 + 1) % 997) / 997
    const y = ((i * 6271 + 3) % 991) / 991
    const z = ((i * 5381 + 7) % 983) / 983
    return { x, y, z }
  }
  return Array.from({ length: count }, (_, i) => {
    const s = seed(i)
    return {
      top: `${s.x * 100}%`,
      left: `${s.y * 100}%`,
      size: s.z * 3 + 1,
      delay: s.x * 6,
      duration: s.z * 6 + 4,
      drift: (s.y - 0.5) * 60,
    }
  })
}

// ─── Main Component ──────────────────────────────────────────
export default function CinematicIntro({ settings, onComplete }: CinematicIntroProps) {
  const {
    intro_duration = 8,
    name,
    tagline,
    logo_text,
    background_video_url,
    background_image_url,
    profile_image_url,
    titles,
    identity_facts,
    phases,
    show_particles,
    show_video_background,
  } = settings

  // ─ Animation state ─────────────────────────────────────
  const [progress, setProgress] = useState(0)
  const [currentPhase, setCurrentPhase] = useState(0)
  const [currentTitle, setCurrentTitle] = useState(0)
  const [currentIdentity, setCurrentIdentity] = useState(0)
  const [stage, setStage] = useState<
    "curtain" | "logo" | "reveal" | "identity" | "finale" | "exit"
  >("curtain")
  const [showSkip, setShowSkip] = useState(false)
  const [typedText, setTypedText] = useState("")
  const [showCursor, setShowCursor] = useState(true)

  const isMounted = useRef(true)
  const startRef = useRef(Date.now())
  const rafRef = useRef<number>(0)
  const durationMs = intro_duration * 1000

  const particles = useMemo(() => makeParticles(show_particles ? 35 : 0), [show_particles])

  // ─ Stage timeline ──────────────────────────────────────
  useEffect(() => {
    isMounted.current = true

    const timers: NodeJS.Timeout[] = []

    // curtain → logo  (0.6s)
    timers.push(setTimeout(() => isMounted.current && setStage("logo"), 600))

    // logo → reveal (2s)
    timers.push(setTimeout(() => isMounted.current && setStage("reveal"), 2000))

    // reveal → identity (4s)
    timers.push(setTimeout(() => isMounted.current && setStage("identity"), 4000))

    // identity → finale (duration - 2s)
    timers.push(setTimeout(() => isMounted.current && setStage("finale"), Math.max(durationMs - 2000, 5000)))

    // finale → exit (duration - 0.5s)
    timers.push(setTimeout(() => isMounted.current && setStage("exit"), Math.max(durationMs - 500, 6500)))

    // complete (duration)
    timers.push(setTimeout(() => isMounted.current && onComplete(), durationMs))

    // show skip after 2s
    timers.push(setTimeout(() => isMounted.current && setShowSkip(true), 2000))

    return () => {
      isMounted.current = false
      timers.forEach(clearTimeout)
      cancelAnimationFrame(rafRef.current)
    }
  }, [durationMs, onComplete])

  // ─ Progress bar RAF ────────────────────────────────────
  useEffect(() => {
    startRef.current = Date.now()
    const tick = () => {
      if (!isMounted.current) return
      const elapsed = Date.now() - startRef.current
      const pct = Math.min((elapsed / durationMs) * 100, 100)
      setProgress(pct)

      // update phase
      if (phases.length) {
        setCurrentPhase(Math.min(Math.floor((pct / 100) * phases.length), phases.length - 1))
      }

      if (pct < 100) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [durationMs, phases.length])

  // ─ Title rotator ───────────────────────────────────────
  useEffect(() => {
    if (!titles.length) return
    const iv = setInterval(() => {
      if (isMounted.current) setCurrentTitle((p) => (p + 1) % titles.length)
    }, 2200)
    return () => clearInterval(iv)
  }, [titles.length])

  // ─ Identity rotator ────────────────────────────────────
  useEffect(() => {
    if (!identity_facts.length) return
    const iv = setInterval(() => {
      if (isMounted.current) setCurrentIdentity((p) => (p + 1) % identity_facts.length)
    }, 2800)
    return () => clearInterval(iv)
  }, [identity_facts.length])

  // ─ Typewriter effect for tagline ───────────────────────
  useEffect(() => {
    if (stage !== "reveal" && stage !== "identity" && stage !== "finale") return
    if (!tagline) return
    let idx = 0
    setTypedText("")
    const iv = setInterval(() => {
      if (!isMounted.current) return
      idx++
      setTypedText(tagline.slice(0, idx))
      if (idx >= tagline.length) clearInterval(iv)
    }, 60)
    return () => clearInterval(iv)
  }, [stage, tagline])

  // ─ Cursor blink ────────────────────────────────────────
  useEffect(() => {
    const iv = setInterval(() => setShowCursor((p) => !p), 520)
    return () => clearInterval(iv)
  }, [])

  const handleSkip = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    onComplete()
  }, [onComplete])

  // ─── Computed classes per stage ─────────────────────────
  const curtainDone = stage !== "curtain"
  const logoVisible = stage !== "curtain"
  const revealVisible = stage === "reveal" || stage === "identity" || stage === "finale" || stage === "exit"
  const identityVisible = stage === "identity" || stage === "finale" || stage === "exit"
  const isExiting = stage === "exit"

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
        isExiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
      style={{ background: "#030014" }}
    >
      {/* ── Background layers ─────────────────────────── */}

      {/* Gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#030014] via-[#0a0025] to-[#120030]" />

      {/* Animated aurora */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-1/2 -left-1/2 h-[200%] w-[200%] animate-[introAurora_20s_ease-in-out_infinite]"
          style={{
            background:
              "radial-gradient(ellipse at 30% 40%, rgba(138,43,226,0.12) 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, rgba(220,20,60,0.08) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(59,130,246,0.06) 0%, transparent 40%)",
          }}
        />
      </div>

      {/* Optional background image with overlay */}
      {background_image_url && !show_video_background && (
        <div className="absolute inset-0">
          <div
            className={`h-full w-full transition-opacity duration-[2000ms] ${
              curtainDone ? "opacity-20" : "opacity-0"
            }`}
          >
            <OptimizedImage
              src={background_image_url}
              alt=""
              className="h-full w-full"
              width={1920}
              quality="auto:eco"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-[#030014]/80 to-transparent" />
        </div>
      )}

      {/* Optional video background */}
      {show_video_background && background_video_url && (
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className={`h-full w-full object-cover transition-opacity duration-[2000ms] ${
              curtainDone ? "opacity-15" : "opacity-0"
            }`}
          >
            <source src={background_video_url} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-[#030014]/80 to-transparent" />
        </div>
      )}

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* ── Particles ───────────────────────────────── */}
      {show_particles && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                top: p.top,
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                background:
                  i % 3 === 0
                    ? "rgba(138,43,226,0.6)"
                    : i % 3 === 1
                    ? "rgba(220,20,60,0.5)"
                    : "rgba(59,130,246,0.5)",
                opacity: 0,
                animation: `introParticle ${p.duration}s ease-in-out ${p.delay}s infinite`,
                // @ts-expect-error css custom property for drift animation
                "--drift": `${p.drift}px`,
              }}
            />
          ))}
        </div>
      )}

      {/* ── Orbital rings (behind content) ───────── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="absolute h-[500px] w-[500px] rounded-full border border-primary-500/10 animate-[introSpin_25s_linear_infinite]"
          style={{ animationDirection: "reverse" }}
        />
        <div className="absolute h-[650px] w-[650px] rounded-full border border-secondary-500/[0.06] animate-[introSpin_35s_linear_infinite]" />
        <div
          className="absolute h-[800px] w-[800px] rounded-full border border-primary-400/[0.04] animate-[introSpin_45s_linear_infinite]"
          style={{ animationDirection: "reverse" }}
        />
      </div>

      {/* ── Main content ──────────────────────────── */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-2xl w-full">

        {/* ─ Curtain split ────────────────────── */}
        <div
          className={`fixed inset-0 z-20 flex transition-transform duration-[1200ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
            curtainDone ? "-translate-y-full" : "translate-y-0"
          }`}
          style={{ background: "linear-gradient(180deg, #030014 0%, #0a0025 100%)" }}
        >
          <div className="m-auto">
            {profile_image_url ? (
              <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-white/20 bg-white/10">
                <OptimizedImage
                  src={profile_image_url}
                  alt={name}
                  className="h-full w-full"
                  width={128}
                  height={128}
                  quality="auto:good"
                  priority
                />
              </div>
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-primary-600 to-secondary-600">
                <span className="text-2xl font-bold text-white">{logo_text}</span>
              </div>
            )}
          </div>
        </div>

        {/* ─ Logo reveal ──────────────────────── */}
        <div
          className={`mb-6 transition-all duration-[1200ms] ease-out ${
            logoVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-75"
          }`}
        >
          <div className="relative mx-auto">
            {/* Profile image or logo letter */}
            {profile_image_url ? (
              <div className="relative">
                <div className="h-28 w-28 md:h-36 md:w-36 rounded-full overflow-hidden border-[3px] border-transparent bg-gradient-to-r from-secondary-500 via-primary-500 to-secondary-500 p-[3px] animate-[introGlow_4s_ease-in-out_infinite]">
                  <OptimizedImage
                    src={profile_image_url}
                    alt={name}
                    className="h-full w-full rounded-full"
                    width={288}
                    height={288}
                    quality="auto:best"
                    priority
                  />
                </div>
                {/* Halo rings */}
                <div className="absolute -inset-3 rounded-full border-2 border-primary-400/20 animate-[introSpin_12s_linear_infinite]" />
                <div className="absolute -inset-5 rounded-full border border-secondary-400/10 animate-[introPulseRing_3s_ease-in-out_infinite]" />
                <div className="absolute -inset-7 rounded-full border border-primary-300/[0.06] animate-[introPulseRing_4s_ease-in-out_infinite_0.5s]" />

                {/* Corner sparkle dots */}
                <div className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-secondary-400 animate-pulse" />
                <div className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full bg-primary-400 animate-pulse" style={{ animationDelay: "1s" }} />
              </div>
            ) : (
              <div className="relative">
                <div className="flex h-28 w-28 md:h-36 md:w-36 items-center justify-center rounded-full bg-gradient-to-r from-secondary-600 via-primary-600 to-secondary-600 text-white shadow-2xl shadow-primary-600/30 animate-[introGlow_4s_ease-in-out_infinite]">
                  <span className="text-4xl md:text-5xl font-bold">{logo_text}</span>
                </div>
                <div className="absolute -inset-3 rounded-full border-2 border-primary-400/20 animate-[introSpin_12s_linear_infinite]" />
                <div className="absolute -inset-5 rounded-full border border-secondary-400/10 animate-[introPulseRing_3s_ease-in-out_infinite]" />
              </div>
            )}
          </div>
        </div>

        {/* ─ Name (cinematic reveal) ──────────── */}
        <div
          className={`transition-all duration-[1000ms] ease-out ${
            logoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-white via-primary-200 to-white bg-clip-text text-transparent">
              {name}
            </span>
          </h1>
        </div>

        {/* ─ Rotating titles ──────────────────── */}
        {titles.length > 0 && (
          <div
            className={`mt-3 h-8 overflow-hidden transition-all duration-700 ${
              revealVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              key={currentTitle}
              className="animate-[introSlideUp_0.6s_ease-out]"
            >
              <span className="text-lg md:text-xl font-medium bg-gradient-to-r from-secondary-400 via-primary-400 to-secondary-400 bg-clip-text text-transparent">
                {titles[currentTitle]}
              </span>
            </div>
          </div>
        )}

        {/* ─ Typewriter tagline ────────────────── */}
        <div
          className={`mt-4 transition-all duration-700 ${
            revealVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-base md:text-lg text-white/60 font-light tracking-wide">
            {typedText}
            <span
              className={`inline-block w-[2px] h-5 bg-primary-400 ml-1 align-middle transition-opacity ${
                showCursor ? "opacity-100" : "opacity-0"
              }`}
            />
          </p>
        </div>

        {/* ─ Identity facts ───────────────────── */}
        {identity_facts.length > 0 && (
          <div
            className={`mt-6 transition-all duration-700 ${
              identityVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
            }`}
          >
            <div
              key={currentIdentity}
              className="flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-xl px-6 py-3 animate-[introSlideUp_0.5s_ease-out]"
            >
              <DynIcon
                name={identity_facts[currentIdentity]?.icon || "star"}
                className="h-6 w-6"
              />
              <span
                className="font-semibold text-sm md:text-base"
                style={{ color: identity_facts[currentIdentity]?.color || "#fff" }}
              >
                {identity_facts[currentIdentity]?.text}
              </span>
            </div>
          </div>
        )}

        {/* ─ Loading phase + progress ─────────── */}
        <div className={`mt-10 w-full max-w-sm transition-all duration-700 ${
          revealVisible ? "opacity-100" : "opacity-0"
        }`}>
          {/* Phase text */}
          {phases.length > 0 && (
            <div className="mb-4 flex items-center justify-center gap-2">
              <DynIcon
                name={phases[currentPhase]?.icon || "sparkles"}
                className="h-4 w-4 text-primary-400 animate-[introSpin_3s_linear_infinite]"
              />
              <span
                key={currentPhase}
                className="text-sm text-white/50 animate-[introFadeIn_0.4s_ease-out]"
              >
                {phases[currentPhase]?.text}
              </span>
            </div>
          )}

          {/* Progress bar */}
          <div className="relative">
            <div className="flex justify-between text-[11px] text-white/30 mb-1.5 font-mono">
              <span>LOADING</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-[3px] rounded-full bg-white/[0.06] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-150 ease-linear"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #DC143C, #8a2be2, #3b82f6)",
                }}
              />
            </div>
            {/* Glow under progress */}
            <div
              className="absolute -bottom-2 left-0 h-3 rounded-full blur-md transition-all duration-150"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, rgba(220,20,60,0.3), rgba(138,43,226,0.3))",
              }}
            />
          </div>
        </div>

        {/* ─ Finale burst ─────────────────────── */}
        {stage === "finale" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="h-4 w-4 rounded-full bg-gradient-to-r from-secondary-500 to-primary-500 animate-[introExpand_1.5s_ease-out_forwards]" />
          </div>
        )}
      </div>

      {/* ── Skip button ──────────────────────── */}
      {showSkip && stage !== "exit" && stage !== "finale" && (
        <button
          onClick={handleSkip}
          className="fixed bottom-6 right-6 z-30 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm text-white/50 backdrop-blur-md transition-all hover:bg-white/[0.08] hover:text-white/80 hover:border-white/20"
        >
          <span>Skip</span>
          <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none">
            <path d="M1 1l10 5-10 5V1z" fill="currentColor" />
          </svg>
        </button>
      )}

      {/* ── Inline keyframe styles ────────────── */}
      <style jsx>{`
        @keyframes introAurora {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(3%, -2%) rotate(2deg); }
          50% { transform: translate(-2%, 3%) rotate(-1deg); }
          75% { transform: translate(1%, -3%) rotate(3deg); }
        }
        @keyframes introSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes introGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(138,43,226,0.3), 0 0 60px rgba(138,43,226,0.1); }
          50% { box-shadow: 0 0 30px rgba(220,20,60,0.4), 0 0 80px rgba(220,20,60,0.15); }
        }
        @keyframes introPulseRing {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.05); opacity: 0.6; }
        }
        @keyframes introSlideUp {
          from { transform: translateY(16px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes introFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes introExpand {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(120); opacity: 0; }
        }
        @keyframes introParticle {
          0% { opacity: 0; transform: translateY(0) translateX(0); }
          20% { opacity: 0.7; }
          80% { opacity: 0.5; }
          100% { opacity: 0; transform: translateY(-80px) translateX(var(--drift, 0px)); }
        }
      `}</style>
    </div>
  )
}
