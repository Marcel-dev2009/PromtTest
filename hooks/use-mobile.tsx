"use client"

import { useState, useEffect } from "react"

// Change the function name back to useMobile to maintain compatibility with existing components
export function useMobile() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    // Initial check
    checkIfMobile()

    // Add event listener
    window.addEventListener("resize", checkIfMobile)

    // Clean up
    return () => window.removeEventListener("resize", checkIfMobile)
  }, [])

  return isMobile
}

// Add an alias for the new name to support both naming conventions
export const useIsMobile = useMobile
