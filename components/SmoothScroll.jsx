"use client"

import { useEffect } from "react"
import Lenis from "lenis"

export default function SmoothScroll() {
  // Pause the looping CSS animations (orbits, code drift, floats, marquees…) of every section
  // that is off-screen, so the browser only animates what you can actually see.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-offscreen", !e.isIntersecting)),
      { rootMargin: "200px 0px" },
    )
    const watch = () => document.querySelectorAll("main section").forEach((s) => io.observe(s))
    watch()
    const t = setTimeout(watch, 1500) // sections that mount a little later
    return () => {
      clearTimeout(t)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    // Phones & tablets: keep the device's own native scrolling (smoothest on touch screens)
    if (window.matchMedia("(hover: none)").matches) return

    const lenis = new Lenis({
      // quick, light glide: each frame closes 14% of the remaining distance
      lerp: 0.14,
      wheelMultiplier: 1.1,
      smoothWheel: true,
    })

    // Expose lenis globally so Navigation can use it
    window.__lenis = lenis

    let id
    function raf(time) {
      lenis.raf(time)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      window.__lenis = null
    }
  }, [])

  return null
}
