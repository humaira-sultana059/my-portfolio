"use client"

import { useEffect } from "react"
import Lenis from "lenis"

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      // quick, light glide: each frame closes 14% of the remaining distance
      lerp: 0.14,
      wheelMultiplier: 1.1,
      smoothWheel: true,
    })

    // Expose lenis globally so Navigation can use it
    window.__lenis = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
      window.__lenis = null
    }
  }, [])

  return null
}
