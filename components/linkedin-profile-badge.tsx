"use client"

import { useEffect } from "react"

declare global {
  interface Window {
    IN?: {
      parse?: () => void
    }
  }
}

interface LinkedInProfileBadgeProps {
  size?: "small" | "medium" | "large" | "xlarge"
  theme?: "light" | "dark"
  layout?: "HORIZONTAL" | "VERTICAL"
  className?: string
}

const LINKEDIN_BADGE_SCRIPT_SRC = "https://platform.linkedin.com/badges/js/profile.js"

export default function LinkedInProfileBadge({
  size = "medium",
  theme = "dark",
  layout = "HORIZONTAL",
  className = "",
}: LinkedInProfileBadgeProps) {
  useEffect(() => {
    const parseBadge = () => {
      if (typeof window !== "undefined" && window.IN?.parse) {
        window.IN.parse()
      }
    }

    const existingScript = document.querySelector(`script[src=\"${LINKEDIN_BADGE_SCRIPT_SRC}\"]`)

    if (existingScript) {
      parseBadge()
      return
    }

    const script = document.createElement("script")
    script.src = LINKEDIN_BADGE_SCRIPT_SRC
    script.async = true
    script.defer = true
    script.type = "text/javascript"
    script.onload = parseBadge
    document.body.appendChild(script)

    return () => {
      // Keep LinkedIn script on page once loaded; no cleanup needed.
    }
  }, [])

  return (
    <div className={className}>
      <div
        className="badge-base LI-profile-badge"
        data-locale="en_US"
        data-size={size}
        data-theme={theme}
        data-type={layout}
        data-vanity="rejoiceowoh"
        data-version="v1"
      >
        <a
          className="badge-base__link LI-simple-link"
          href="https://ng.linkedin.com/in/rejoiceowoh?trk=profile-badge"
        >
          Owoh Rejoice Chidera
        </a>
      </div>
    </div>
  )
}
