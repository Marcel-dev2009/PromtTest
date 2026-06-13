/* eslint-disable react-hooks/immutability */
"use client"

import { useState, useEffect } from "react"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Download, ChevronRight, Loader2, CheckCircle2, FileText } from "lucide-react"
import type { Product } from "@/data/vault-data"
import { getDownloadFormats } from "@/data/vault-data"

interface DownloadModalProps {
  product: Product
  open: boolean
  onOpenChange: (open: boolean) => void
  onComplete: (format: string) => void
}

type Step = "format" | "lead" | "submitting" | "done"

function trackInteraction(
  productId: string,
  productTitle: string,
  action: string,
  extra?: { formatSelected?: string; userName?: string; userEmail?: string },
) {
  fetch("/api/product-interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, productTitle, action, ...extra }),
  }).catch(() => {})
}

export default function DownloadModal({ product, open, onOpenChange, onComplete }: DownloadModalProps) {
  const [step, setStep] = useState<Step>("format")
  const [selectedFormat, setSelectedFormat] = useState<string>("")
  const [modalEnabled, setModalEnabled] = useState<boolean | null>(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [howHeard, setHowHeard] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const formats = getDownloadFormats(product)

  // Reset state when dialog opens
  useEffect(() => {
    if (open) {
      setStep("format")
      setSelectedFormat("")
      setName("")
      setEmail("")
      setPhone("")
      setHowHeard("")
      setErrors({})
      fetchModalSetting()
    }
  }, [open])

  async function fetchModalSetting() {
    try {
      const res = await fetch("/api/site-content?key=settings.download-modal", { cache: "no-store" })
      const json = await res.json()
      setModalEnabled(json?.data?.enabled !== false)
    } catch {
      setModalEnabled(true)
    }
  }

  function handleFormatSelect(fmt: string) {
    setSelectedFormat(fmt)
    trackInteraction(product.id, product.title, "format_select", { formatSelected: fmt })

    if (modalEnabled === false) {
      onComplete(fmt)
      onOpenChange(false)
    } else {
      setStep("lead")
    }
  }

  function validate() {
    const errs: Record<string, string> = {}
    if (!name.trim()) errs.name = "Name is required"
    if (!email.trim()) errs.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email address"
    if (!phone.trim()) errs.phone = "Phone number is required"
    return errs
  }

  async function handleLeadSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setStep("submitting")

    try {
      await fetch("/api/product-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          productTitle: product.title,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          howHeard: howHeard.trim() || null,
          formatSelected: selectedFormat,
        }),
      })
      trackInteraction(product.id, product.title, "download_click", {
        formatSelected: selectedFormat, userName: name.trim(), userEmail: email.trim(),
      })
    } catch {
      // Don't block user on save failure
    }

    setStep("done")
    setTimeout(() => {
      onOpenChange(false)
      onComplete(selectedFormat)
    }, 1200)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <Download size={18} className="text-primary-600" />
            {step === "format" ? "Choose Download Format" : step === "done" ? "All set!" : "Just one more step"}
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            {step === "format"
              ? `Select your preferred format for "${product.title}"`
              : step === "done"
              ? "Your details have been saved. Proceeding to checkout…"
              : "We need a few details before we redirect you to checkout."}
          </DialogDescription>
        </DialogHeader>

        {/* ── Step: format selection ── */}
        {step === "format" && (
          <div className="space-y-3 py-2">
            {formats.map((fmt) => (
              <button
                key={fmt}
                onClick={() => handleFormatSelect(fmt)}
                className="group flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-left text-sm font-medium text-slate-700 transition-all hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
              >
                <FileText size={16} className="shrink-0 text-slate-400 group-hover:text-primary-500" />
                <span className="flex-1">{fmt}</span>
                <ChevronRight size={15} className="shrink-0 text-slate-300 group-hover:text-primary-400" />
              </button>
            ))}
          </div>
        )}

        {/* ── Step: lead form ── */}
        {(step === "lead" || step === "submitting") && (
          <form onSubmit={handleLeadSubmit} className="space-y-4 py-1">
            <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
              <FileText size={13} />
              Format selected: <span className="font-semibold text-primary-700">{selectedFormat}</span>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dl-name" className="flex items-center gap-1 text-sm font-medium">
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="dl-name"
                value={name}
                onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })) }}
                placeholder="Your full name"
                className="rounded-xl border-slate-200 focus-visible:ring-primary-400"
                disabled={step === "submitting"}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dl-email" className="flex items-center gap-1 text-sm font-medium">
                Email Address <span className="text-red-500">*</span>
              </Label>
              <Input
                id="dl-email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })) }}
                placeholder="you@example.com"
                className="rounded-xl border-slate-200 focus-visible:ring-primary-400"
                disabled={step === "submitting"}
              />
              {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dl-phone" className="flex items-center gap-1 text-sm font-medium">
                Phone Number <span className="text-red-500">*</span>
              </Label>
              <Input
                id="dl-phone"
                type="tel"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setErrors((p) => ({ ...p, phone: "" })) }}
                placeholder="+234 800 000 0000"
                className="rounded-xl border-slate-200 focus-visible:ring-primary-400"
                disabled={step === "submitting"}
              />
              {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dl-heard" className="flex items-center gap-1 text-sm font-medium">
                How did you hear about this?
                <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
                  OPTIONAL
                </span>
              </Label>
              <Input
                id="dl-heard"
                value={howHeard}
                onChange={(e) => setHowHeard(e.target.value)}
                placeholder="e.g. Instagram, friend, Google…"
                className="rounded-xl border-slate-200 focus-visible:ring-primary-400"
                disabled={step === "submitting"}
              />
            </div>

            <div className="flex gap-3 pt-1">
              <Button
                type="button"
                variant="outline"
                className="flex-1 rounded-xl"
                onClick={() => setStep("format")}
                disabled={step === "submitting"}
              >
                Back
              </Button>
              <Button
                type="submit"
                disabled={step === "submitting"}
                className="flex-1 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 text-white"
              >
                {step === "submitting" ? (
                  <><Loader2 size={14} className="mr-2 animate-spin" /> Saving…</>
                ) : (
                  "Continue to Checkout"
                )}
              </Button>
            </div>
          </form>
        )}

        {/* ── Step: done ── */}
        {step === "done" && (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <CheckCircle2 size={40} className="text-green-500" />
            <p className="text-sm text-slate-600">Redirecting you to payment…</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
