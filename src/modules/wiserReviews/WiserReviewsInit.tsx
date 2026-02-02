"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

declare global {
  interface Window {
    wiserreview?: {
      init: () => void
    }
  }
}

/**
 * Component to initialize Wiser Reviews on route changes
 * Must be placed in a layout to ensure it runs on every page navigation
 */
export default function WiserReviewsInit() {
  const pathname = usePathname()

  useEffect(() => {
    // Function to check if Wiser Review elements are present in the DOM
    const hasWiserReviewElements = () => {
      const elements = document.querySelectorAll(".wiser_review")
      return elements.length > 0
    }

    // Function to initialize Wiser Reviews
    const initWiserReviews = () => {
      if (
        typeof window !== "undefined" &&
        window.wiserreview?.init &&
        hasWiserReviewElements()
      ) {
        // console.log("Wiser Reviews: Initializing with elements present...")
        window.wiserreview.init()
        return true
      }
      return false
    }

    // Try to initialize immediately
    if (initWiserReviews()) {
      return
    }

    // If not available, wait for both script and DOM elements with retry logic
    let attempts = 0
    const maxAttempts = 30 // Try for up to 3 seconds

    const checkInterval = setInterval(() => {
      attempts++

      if (initWiserReviews()) {
        // console.log(
        //   "Wiser Reviews: Successfully initialized on attempt",
        //   attempts
        // )
        clearInterval(checkInterval)
      } else if (attempts >= maxAttempts) {
        // console.warn("Wiser Reviews: Not initialized after max attempts")
        // console.warn("Script loaded:", !!window.wiserreview)
        // console.warn("Elements present:", hasWiserReviewElements())
        clearInterval(checkInterval)
      }
    }, 100) // Check every 100ms

    return () => {
      clearInterval(checkInterval)
    }
  }, [pathname])

  return null
}
