"use client"

// Hero background: plain dark black. When one of the navbar's jelly drops lands in the hero (a
// "hero:drop" window event with clientX/clientY), a little soft, flowy smoke-like swirl spreads
// from that spot and fades (no rings / waves).
//
// It runs on a small, low-resolution canvas the browser scales up (which keeps the swirl soft),
// and only animates while a swirl is alive; otherwise it is just a black still.

import { useEffect, useRef } from "react"

const scaleFor = (w) => (w > 1100 ? 5 : 4) // one canvas pixel = this many screen pixels
export const HERO_BG = "#060607"
const TINTS = ["210,210,218", "210,210,218", "227,32,79", "184,115,61"] // mostly light gray, a little red / brown
const LIFE = 3.2 // seconds a swirl lives

export default function RibbonWater({ targetRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = targetRef?.current || canvas?.parentElement
    if (!canvas || !host) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = canvas.getContext("2d")
    const canBlur = "filter" in ctx

    let W = 0
    let H = 0
    let S = 4
    const clear = () => {
      ctx.filter = "none"
      ctx.globalCompositeOperation = "source-over"
      ctx.fillStyle = HERO_BG
      ctx.fillRect(0, 0, W, H)
    }
    const resize = () => {
      const r = host.getBoundingClientRect()
      S = scaleFor(r.width)
      W = canvas.width = Math.max(40, Math.ceil(r.width / S))
      H = canvas.height = Math.max(40, Math.ceil(r.height / S))
      clear()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    // wisps: soft blobs that drift out from the drop, curl a little, grow and fade
    let wisps = []
    const rnd = (a, b) => a + Math.random() * (b - a)
    const onDrop = (e) => {
      if (reduce) return
      const r = canvas.getBoundingClientRect()
      const x = ((e.detail.x - r.left) / r.width) * W
      const y = ((e.detail.y - r.top) / r.height) * H
      if (x < 0 || y < 0 || x > W || y > H) return
      const k = e.detail.size || 1
      for (let i = 0; i < 6; i++) {
        const a = rnd(0, Math.PI * 2)
        const v = rnd(2, 6) * k // canvas px / s
        wisps.push({
          x,
          y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v * 0.6 + 1.2, // spreads sideways, sinks a touch
          curl: rnd(-1.2, 1.2),
          r0: rnd(1, 2) * k,
          r1: rnd(6, 11) * k,
          tint: TINTS[(Math.random() * TINTS.length) | 0],
          a: rnd(0.14, 0.24),
          t: -i * 0.05,
        })
      }
      start()
    }
    window.addEventListener("hero:drop", onDrop)

    let raf = 0
    let last = 0
    const frame = (now) => {
      raf = 0
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      clear()
      if (canBlur) ctx.filter = `blur(${Math.max(2, 10 / S)}px)`
      ctx.globalCompositeOperation = "lighter"
      for (const w of wisps) {
        w.t += dt
        if (w.t < 0) continue
        const p = w.t / LIFE
        // turn the velocity a little each frame (curl), slow down over time
        const c = Math.cos(w.curl * dt)
        const s = Math.sin(w.curl * dt)
        const vx = w.vx * c - w.vy * s
        w.vy = w.vx * s + w.vy * c
        w.vx = vx
        w.x += w.vx * dt * (1 - p * 0.6)
        w.y += w.vy * dt * (1 - p * 0.6)
        const r = w.r0 + (w.r1 - w.r0) * Math.sqrt(p)
        const alpha = w.a * Math.sin(Math.min(p, 1) * Math.PI) // fade in, then out
        const g = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, r)
        g.addColorStop(0, `rgba(${w.tint},${alpha})`)
        g.addColorStop(1, `rgba(${w.tint},0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.ellipse(w.x, w.y, r * 1.3, r, Math.atan2(w.vy, w.vx), 0, Math.PI * 2)
        ctx.fill()
      }
      wisps = wisps.filter((w) => w.t < LIFE)
      if (wisps.length && !document.hidden) raf = requestAnimationFrame(frame)
      else {
        clear()
        last = 0
      }
    }
    function start() {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener("hero:drop", onDrop)
    }
  }, [targetRef])

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none" />
}
