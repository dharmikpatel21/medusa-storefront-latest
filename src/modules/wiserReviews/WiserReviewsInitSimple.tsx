"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { initWiserReviews } from "@lib/util/initWiserReviews"

/**
 * Component that calls the reusable initWiserReviews function
 * Place this in your layout to initialize Wiser Reviews
 */
export default function WiserReviewsInitSimple() {
  const pathname = usePathname()

  useEffect(() => {
    let attempts = 0
    const maxAttempts = 20 // 4 seconds max (20 * 200ms)
    let timeoutId: NodeJS.Timeout | null = null

    const tryInit = () => {
      if (typeof window !== "undefined" && window.wiserreview?.init) {
        // Script is loaded, initialize it
        initWiserReviews()
      } else if (attempts < maxAttempts) {
        // Script not loaded yet, retry
        attempts++
        timeoutId = setTimeout(tryInit, 200)
      } else {
        // Max attempts reached, log warning
        console.warn("Wiser Reviews script did not load within 4 seconds")
      }
    }

    // Start the retry loop
    tryInit()

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [pathname])

  return null
}
