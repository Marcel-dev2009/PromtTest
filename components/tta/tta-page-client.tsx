/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import Confetti from "react-confetti"
import TTAWelcomeVideo from "@/components/tta/tta-welcome-video"
import TTAWelcomeHero from "@/components/tta/tta-welcome-hero"
import TTACountdown from "@/components/tta/tta-countdown"
import TTAPartnerLogos from "@/components/tta/tta-partner-logos"
import TTACourseList from "@/components/tta/tta-course-list"
import TTARegistrationForm from "@/components/tta/tta-registration-form"
import TTALiveStage from "@/components/tta/tta-live-stage"
import TTABottomNav from "@/components/tta/tta-bottom-nav"

export default function TTAPageClient() {
  const searchParams = useSearchParams()
  const mode = searchParams.get("mode")

  const [introDone, setIntroDone] = useState(false)
  const [settings, setSettings] = useState<any>(null)
  const [settingsLoaded, setSettingsLoaded] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formKey, setFormKey] = useState(0)
  const [skipForm, setSkipForm] = useState(false)
  const [isLaunched, setIsLaunched] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const [pendingScrollTarget, setPendingScrollTarget] = useState<string | null>(null)

  const launchDate = useMemo(() => {
    // Use launch_date from settings if available, otherwise use hardcoded date
    if (settings?.launch_date) {
      return new Date(settings.launch_date)
    }
    return new Date("2025-12-08T09:00:00.000Z")
  }, [settings])

  // Track window size for confetti
  useEffect(() => {
    const updateSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }
    updateSize()
    window.addEventListener("resize", updateSize)
    return () => window.removeEventListener("resize", updateSize)
  }, [])

  // Check if launch time has been reached
  useEffect(() => {
    const checkLaunchStatus = () => {
      const now = new Date()
      const hasLaunched = now >= launchDate
      
      if (hasLaunched && !isLaunched) {
        setIsLaunched(true)
        setShowConfetti(true)
        // Stop confetti after 10 seconds
        setTimeout(() => setShowConfetti(false), 10000)
      } else if (!hasLaunched) {
        setIsLaunched(false)
      }
    }

    checkLaunchStatus()
    const interval = setInterval(checkLaunchStatus, 1000)
    return () => clearInterval(interval)
  }, [launchDate, isLaunched])

  // Check localStorage for returning visitor
  useEffect(() => {
    try {
      const hasRegistered = localStorage.getItem('tta_registered')
      if (hasRegistered === 'true') {
        setSkipForm(true)
        setFormSubmitted(true)
      }
    } catch {}
  }, [])

  // Fetch settings
  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch("/api/tta/settings", { cache: "no-store" })
        const json = await res.json()
        setSettings(json.data || null)
      } catch {}
      finally {
        setSettingsLoaded(true)
      }
    })()
  }, [])

  useEffect(() => {
    if (!settingsLoaded) return
    const hash = typeof window !== "undefined" ? window.location.hash : ""
    if (hash === "#tta-registration") {
      setIntroDone(true)
      setPendingScrollTarget("tta-registration")
    }
    if (hash === "#tta-courses") {
      setIntroDone(true)
      setPendingScrollTarget("tta-courses")
    }
  }, [settingsLoaded])

  useEffect(() => {
    if (!introDone || !pendingScrollTarget) return
    const id = window.setTimeout(() => {
      const section = document.getElementById(pendingScrollTarget)
      section?.scrollIntoView({ behavior: "smooth", block: "start" })
      setPendingScrollTarget(null)
    }, 80)
    return () => window.clearTimeout(id)
  }, [introDone, pendingScrollTarget])

  const goToRegistration = () => {
    setIntroDone(true)
    setPendingScrollTarget("tta-registration")
  }

  const goToProjectStory = () => {
    window.open("/tta/project-story", "_self")
  }

  const hasCourseAccess = formSubmitted || skipForm

  if (mode === "stage") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900">
        <TTALiveStage launchDate={launchDate} showCourses={false} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900">
      {/* Confetti Animation */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
          gravity={0.3}
        />
      )}

      {/* Show loading state until settings are fetched to prevent flash */}
      {!settingsLoaded ? (
        <div className="min-h-screen flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
            <p className="text-purple-300">Loading...</p>
          </div>
        </div>
      ) : !introDone ? (
        // Check welcome_mode first for image/video hero selection
        settings?.welcome_mode === 'image' ? (
          <TTAWelcomeHero 
            onContinue={goToRegistration}
            onViewProject={goToProjectStory}
            heroImage={settings.hero_image_url || undefined}
            featuredMedia={settings.featured_media || []}
          />
        ) : settings?.welcome_video_enabled !== false ? (
          <TTAWelcomeVideo onComplete={goToRegistration} onViewProject={goToProjectStory} videoUrl={settings?.welcome_video_url || undefined} />
        ) : (
          <div className="pt-28">
            <TTACountdown launchDate={launchDate} />
          </div>
        )
      ) : (
        <>
          <TTABottomNav
            onStoryPage={() => window.open("/tta/project-story", "_self")}
            onArchive={() => window.open("/tta/project-story#tta-content-archive", "_self")}
            onCourses={() => document.getElementById("tta-courses")?.scrollIntoView({ behavior: "smooth" })}
            onPortal={() => document.getElementById("tta-registration")?.scrollIntoView({ behavior: "smooth" })}
            onPartner={() => window.open("/contact#contact-form", "_self")}
          />

          {/* Registration section */}
          <section id="tta-registration" className="py-16 pb-32">
            <div className="max-w-5xl mx-auto px-4">
              {!formSubmitted ? (
                <TTARegistrationForm 
                  key={formKey} 
                  onComplete={() => { 
                    setFormSubmitted(true); 
                    try { 
                      localStorage.setItem('tta_registered', 'true'); 
                      window.scrollTo({ top: 0, behavior: 'smooth' }); 
                    } catch {} 
                  }} 
                  helpVideoUrl={settings?.help_video_url || undefined} 
                />
              ) : (
                <div className="flex flex-col gap-4 mt-8">
                  {skipForm ? (
                    <div className="p-6 bg-purple-900/50 backdrop-blur-sm rounded-2xl border border-purple-500/30">
                      <p className="text-purple-200 text-center mb-4">
                        Welcome back! You&apos;ve already registered. View the countdown below or register someone else.
                      </p>
                      <button
                        onClick={() => { 
                          setSkipForm(false); 
                          setFormSubmitted(false); 
                          setFormKey(k => k + 1);
                          try { localStorage.removeItem('tta_registered'); } catch {}
                        }}
                        className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:from-purple-600 hover:to-cyan-600 font-medium"
                      >
                        Register Another Person
                      </button>
                    </div>
                  ) : (
                    <div className="p-6 bg-purple-900/50 backdrop-blur-sm rounded-2xl border border-purple-500/30">
                      <p className="text-purple-200 text-center mb-4">
                        Submission successful! You can register another person or view the countdown below.
                      </p>
                      <button
                        onClick={() => { 
                          setFormSubmitted(false); 
                          setFormKey(k => k + 1);
                        }}
                        className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:from-purple-600 hover:to-cyan-600 font-medium"
                      >
                        Register Another Person
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
          {/* Show countdown only after successful submission and before launch */}
          {hasCourseAccess && !isLaunched && (
            <div className="pt-8">
              <TTACountdown launchDate={launchDate} />
            </div>
          )}
          {/* Courses: visible after launch only for registered/returning visitors */}
          {hasCourseAccess && isLaunched && <TTACourseList reveal={true} />}

          {!hasCourseAccess && isLaunched && (
            <div className="mx-auto mt-6 max-w-5xl px-4">
              <div className="rounded-2xl border border-purple-500/30 bg-purple-900/40 p-6 text-center backdrop-blur-sm">
                <h3 className="text-xl font-semibold text-white">Fill the form to unlock courses</h3>
                <p className="mt-2 text-purple-200">
                  First-time visitors need to complete registration before accessing the courses list.
                </p>
              </div>
            </div>
          )}
          {/* Partners - below courses after launch, below countdown before launch */}
          <TTAPartnerLogos />
        </>
      )}
    </div>
  )
}
