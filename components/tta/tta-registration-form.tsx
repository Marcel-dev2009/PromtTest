/* eslint-disable react-hooks/immutability */
"use client"

import { useState } from "react"
import { User, Phone, Users, CreditCard, School, Calendar, Sparkles, CheckCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toPlayableVideoUrl } from "@/lib/tta-video"
// Using Neon-backed API routes instead of Supabase

interface TTARegistrationFormProps {
  onComplete: () => void
  helpVideoUrl?: string
}

const hearAboutOptions = [
  "Social Media",
  "Friend or Family",
  "School",
  "Church",
  "Event/Conference",
  "Flyer/Card",
  "Other",
]

const ageRanges = [
  "7-10 years",
  "11-13 years",
  "14-16 years",
  "17-18 years",
  "19-22 years",
  "23-26 years",
  "27-30 years",
  "30+",
]

export default function TTARegistrationForm({ onComplete, helpVideoUrl }: TTARegistrationFormProps) {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    ageRange: "",
    school: "",
    grade: "",
    hearAboutUs: "",
    hasCard: "",
    parentName: "",
    parentPhone: "",
  })

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    try {
      const payload = {
        name: formData.fullName,
        phone: formData.phone,
        email: formData.email || null,
        heard_about: formData.hearAboutUs,
        has_card: formData.hasCard === "yes",
        age: normalizeAge(formData.ageRange),
        school: formData.school || null,
        guardian_name: formData.parentName || null,
        guardian_phone: formData.parentPhone || null,
        notes: null,
      }

      const res = await fetch("/api/tta/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        console.error("Registration error:", await res.text())
      } else {
        const json = await res.json()
        const id = json?.data?.id
        if (id) {
          try {
            document.cookie = `tta_vid=${id}; path=/; max-age=${60 * 60 * 24 * 365}`
          } catch {}
        }
      }
    } catch (e) {
      console.error("Submission error:", e)
    }

    setIsSubmitting(false)
    onComplete()
  }

  function normalizeAge(range: string): number | null {
    // Convert selected age range to a representative minimum age
    // "7-10 years" -> 7, "30+" -> 30
    if (!range) return null
    if (range.includes("+")) {
      const base = parseInt(range)
      return isNaN(base) ? null : base
    }
    const m = range.match(/(\d+)-(\d+)/)
    if (m) {
      const min = parseInt(m[1])
      return isNaN(min) ? null : min
    }
    return null
  }

  const isStep1Valid = formData.fullName && formData.phone && formData.ageRange
  const isStep2Valid = formData.hearAboutUs && formData.hasCard
  const [showHelpVideo, setShowHelpVideo] = useState(false)

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-purple-900/50 backdrop-blur-sm rounded-3xl border border-purple-500/30 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-cyan-600 p-6 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Join the Waitlist</h2>
          <p className="text-white/80">Register now to get notified when we launch!</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 py-6 px-4 border-b border-purple-500/20">
          <div className={`flex items-center gap-2 ${step >= 1 ? "text-purple-300" : "text-purple-500"}`}>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 1 ? "bg-purple-500 text-white" : "bg-purple-800 text-purple-400"}`}
            >
              {step > 1 ? <CheckCircle className="w-5 h-5" /> : "1"}
            </div>
            <span className="hidden sm:inline text-sm font-medium">Your Info</span>
          </div>
          <div className="w-12 h-1 bg-purple-800 rounded-full overflow-hidden">
            <div className={`h-full bg-purple-500 transition-all duration-500 ${step > 1 ? "w-full" : "w-0"}`} />
          </div>
          <div className={`flex items-center gap-2 ${step >= 2 ? "text-purple-300" : "text-purple-500"}`}>
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 2 ? "bg-purple-500 text-white" : "bg-purple-800 text-purple-400"}`}
            >
              {step > 2 ? <CheckCircle className="w-5 h-5" /> : "2"}
            </div>
            <span className="hidden sm:inline text-sm font-medium">Additional</span>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6 md:p-8">
          {step === 1 && (
            <div className="space-y-6">
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-purple-200 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Full Name <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400 h-12 rounded-xl"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-purple-200 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone Number <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400 h-12 rounded-xl"
                />
              </div>

              {/* Email (Optional) */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-purple-200 flex items-center gap-2">
                  <span>📧</span>
                  Email (Optional)
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400 h-12 rounded-xl"
                />
              </div>

              {/* Age Range */}
              <div className="space-y-2">
                <Label className="text-purple-200 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Age Range <span className="text-red-400">*</span>
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  {ageRanges.map((age) => (
                    <button
                      key={age}
                      type="button"
                      onClick={() => handleChange("ageRange", age)}
                      className={`p-4 rounded-xl border text-center transition-all duration-200 ${
                        formData.ageRange === age
                          ? "bg-purple-500 border-purple-400 text-white"
                          : "bg-purple-800/50 border-purple-500/30 text-purple-200 hover:bg-purple-700/50"
                      }`}
                    >
                      {age}
                    </button>
                  ))}
                </div>
              </div>

              {/* School (Optional) */}
              <div className="space-y-2">
                <Label htmlFor="school" className="text-purple-200 flex items-center gap-2">
                  <School className="w-4 h-4" />
                  School Name (Optional)
                </Label>
                <Input
                  id="school"
                  placeholder="Enter your school name"
                  value={formData.school}
                  onChange={(e) => handleChange("school", e.target.value)}
                  className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400 h-12 rounded-xl"
                />
              </div>

              <div className="flex gap-3">
                <Button
                onClick={() => { setStep(2); try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {} }}
                disabled={!isStep1Valid}
                className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white h-14 rounded-xl text-lg font-bold disabled:opacity-50"
              >
                Continue
                </Button>
                {helpVideoUrl && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowHelpVideo(true)}
                    className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20 h-14 rounded-xl"
                  >
                    How it works
                  </Button>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              {/* How did you hear about us */}
              <div className="space-y-2">
                <Label className="text-purple-200 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  How did you hear about us? <span className="text-red-400">*</span>
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  {hearAboutOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleChange("hearAboutUs", option)}
                      className={`p-3 rounded-xl border text-sm transition-all duration-200 ${
                        formData.hearAboutUs === option
                          ? "bg-purple-500 border-purple-400 text-white"
                          : "bg-purple-800/50 border-purple-500/30 text-purple-200 hover:bg-purple-700/50"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Has Card */}
              <div className="space-y-2">
                <Label className="text-purple-200 flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  Do you have a TTA card? <span className="text-red-400">*</span>
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleChange("hasCard", "yes")}
                    className={`p-4 rounded-xl border text-center transition-all duration-200 ${
                      formData.hasCard === "yes"
                        ? "bg-green-500 border-green-400 text-white"
                        : "bg-purple-800/50 border-purple-500/30 text-purple-200 hover:bg-purple-700/50"
                    }`}
                  >
                    Yes, I have a card
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChange("hasCard", "no")}
                    className={`p-4 rounded-xl border text-center transition-all duration-200 ${
                      formData.hasCard === "no"
                        ? "bg-purple-500 border-purple-400 text-white"
                        : "bg-purple-800/50 border-purple-500/30 text-purple-200 hover:bg-purple-700/50"
                    }`}
                  >
                    No, I don&apos;t
                  </button>
                </div>
              </div>

              {/* Parent/Guardian Info (Optional) */}
              <div className="p-4 bg-purple-800/30 rounded-xl border border-purple-500/20">
                <h4 className="text-purple-200 font-medium mb-4 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Parent/Guardian Info (Optional)
                </h4>
                <div className="space-y-4">
                  <Input
                    placeholder="Parent/Guardian Name"
                    value={formData.parentName}
                    onChange={(e) => handleChange("parentName", e.target.value)}
                    className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400 h-12 rounded-xl"
                  />
                  <Input
                    placeholder="Parent/Guardian Phone"
                    type="tel"
                    value={formData.parentPhone}
                    onChange={(e) => handleChange("parentPhone", e.target.value)}
                    className="bg-purple-800/50 border-purple-500/30 text-white placeholder:text-purple-400 h-12 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => { setStep(1); try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {} }}
                  variant="outline"
                  className="flex-1 border-purple-500/50 text-purple-200 hover:bg-purple-500/20 h-14 rounded-xl"
                >
                  Back
                </Button>
                <Button
                  onClick={async () => { await handleSubmit(); try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {} }}
                  disabled={!isStep2Valid || isSubmitting}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white h-14 rounded-xl text-lg font-bold disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Joining...
                    </>
                  ) : (
                    "Join Waitlist"
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Help Video Dialog */}
      <HelpVideoDialog open={showHelpVideo} onClose={() => setShowHelpVideo(false)} url={helpVideoUrl} />
    </div>
  )
}

// Lightweight help video dialog
function HelpVideoDialog({ open, onClose, url }: { open: boolean; onClose: () => void; url?: string }) {
  if (!open) return null
  const playableUrl = url ? toPlayableVideoUrl(url) : ""
  const iframeSrc = playableUrl
    ? `${playableUrl}${playableUrl.includes("?") ? "&" : "?"}rel=0&modestbranding=1&playsinline=1`
    : ""

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-3xl rounded-2xl border border-purple-500/30 bg-slate-900 p-4">
        <div className="aspect-video w-full overflow-hidden rounded-xl">
          {playableUrl ? (
            playableUrl.includes("res.cloudinary") ? (
              <video className="h-full w-full" src={playableUrl} controls playsInline />
            ) : (
              <iframe
                className="h-full w-full"
                src={iframeSrc}
                title="How to use TTA"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )
          ) : (
            <div className="h-full w-full flex items-center justify-center text-purple-300">No help video configured</div>
          )}
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="outline" className="border-purple-500/50 text-purple-200 hover:bg-purple-500/20" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  )
}
