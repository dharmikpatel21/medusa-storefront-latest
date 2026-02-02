declare global {
  interface Window {
    wiserreview?: {
      init: () => void
    }
  }
}

export function initWiserReviews() {
  if (typeof window !== "undefined" && window.wiserreview?.init) {
    window.wiserreview.init()
  }
}
