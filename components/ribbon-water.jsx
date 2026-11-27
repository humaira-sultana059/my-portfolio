"use client"

// Hero background: soft red, brown and sky-blue light drifting randomly on the right side of a
// dark-gray surface. When one of the navbar's jelly drops lands in the hero (a "hero:drop"
// window event with clientX/clientY), the surface gets a smooth water-drop ripple there.
//
// How it works: everything runs on a small, low-resolution canvas the browser scales up (which
// keeps the light soft). Each frame the light is drawn, a simple 2D water height-field is
// stepped, and the picture is re-sampled through the ripples (refraction) with a little light and
// shadow on the slopes so the rings read even on the dark gray.

import { useEffect, useRef } from "react"

const scaleFor = (w) => (w > 1100 ? 5 : 4) // one canvas pixel = this many screen pixels
const BG = [28, 28, 31] // dark gray (surface-dark)
const BANDS = [
  { rgb: "126,200,240", off: -0.42, a: 0.5 }, // sky blue
  { rgb: "184,115,61", off: 0, a: 0.55 }, // brown
  { rgb: "227,32,79", off: 0.42, a: 0.5 }, // red
]
const DAMPING = 0.968

export default function RibbonWater({ targetRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = targetRef?.current || canvas?.parentElement
    if (!canvas || !host) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = canvas.getContext("2d")
    const off = document.createElement("canvas")
    const octx = off.getContext("2d") // read back only while a ripple runs
    const canBlur = "filter" in octx

    let W = 0
    let H = 0
    let cur, prev, out
    const resize = () => {
      const r = host.getBoundingClientRect()
      const s = scaleFor(r.width)
      W = Math.max(40, Math.ceil(r.width / s))
      H = Math.max(40, Math.ceil(r.height / s))
      canvas.width = off.width = W
      canvas.height = off.height = H
      cur = new Float32Array(W * H)
      prev = new Float32Array(W * H)
      out = ctx.createImageData(W, H)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    // Random, slowly changing drift for the light
    const rnd = (a, b) => a + Math.random() * (b - a)
    const waves = Array.from({ length: 3 }, () => ({ f: rnd(1.2, 3), s: rnd(0.1, 0.25), p: rnd(0, 6.28), amp: rnd(0.07, 0.15) }))
    const sway = Array.from({ length: 2 }, () => ({ s: rnd(0.05, 0.12), p: rnd(0, 6.28) }))

    const drawLight = (t) => {
      octx.filter = "none"
      octx.fillStyle = `rgb(${BG.join(",")})`
      octx.fillRect(0, 0, W, H)
      const portrait = W < H
      const width = Math.min(H * 0.28, W * 0.45)
      // the light lives on the right: it starts around the middle and runs off the right edge,
      // its whole shape slowly swaying ("blowing") up and down
      const x0 = W * (portrait ? 0.1 : 0.42)
      const span = W * 1.15 - x0
      const baseY = (portrait ? 0.3 : 0.48) + 0.08 * Math.sin(t * sway[0].s + sway[0].p)
      const centre = (u) => {
        let y = baseY + 0.12 * Math.sin(t * sway[1].s + sway[1].p) * (u - 0.3)
        for (const w of waves) y += w.amp * Math.sin(u * w.f * Math.PI + t * w.s + w.p)
        return y * H
      }
      if (canBlur) octx.filter = `blur(${Math.max(3, width * 0.32)}px)`
      octx.lineCap = "round"
      octx.lineJoin = "round"
      for (const b of BANDS) {
        octx.strokeStyle = `rgba(${b.rgb},${b.a})`
        octx.lineWidth = width * 0.6
        octx.beginPath()
        for (let k = 0; k <= 40; k++) {
          const u = k / 40
          const x = x0 + u * span
          const y = centre(u) + b.off * width + Math.sin(u * 5 + t * 0.4 + b.off * 4) * width * 0.15
          k ? octx.lineTo(x, y) : octx.moveTo(x, y)
        }
        octx.stroke()
      }
      octx.filter = "none"
      // fade the light out towards the left so the copy stays clean
      if (!portrait) {
        const g = octx.createLinearGradient(W * 0.3, 0, W * 0.55, 0)
        g.addColorStop(0, `rgb(${BG.join(",")})`)
        g.addColorStop(1, `rgba(${BG.join(",")},0)`)
        octx.fillStyle = g
        octx.fillRect(0, 0, W * 0.55, H)
      }
    }

    // Push the water surface down around a point (canvas pixels)
    const disturb = (x, y, radius, strength) => {
      const r = Math.ceil(radius)
      for (let dy = -r; dy <= r; dy++)
        for (let dx = -r; dx <= r; dx++) {
          const xx = Math.round(x + dx)
          const yy = Math.round(y + dy)
          if (xx < 1 || yy < 1 || xx >= W - 1 || yy >= H - 1) continue
          const d = Math.hypot(dx, dy)
          if (d <= radius) prev[yy * W + xx] += strength * (1 - d / radius)
        }
    }
    let rippling = 0 // frames left in which the water still moves (skip the work when calm)
    const onDrop = (e) => {
      const r = canvas.getBoundingClientRect()
      const x = ((e.detail.x - r.left) / r.width) * W
      const y = ((e.detail.y - r.top) / r.height) * H
      if (x < 0 || y < 0 || x > W || y > H) return
      disturb(x, y, 3, 150 * (e.detail.size || 1))
      rippling = 240
    }
    window.addEventListener("hero:drop", onDrop)

    const step = () => {
      for (let y = 1; y < H - 1; y++)
        for (let x = 1; x < W - 1; x++) {
          const i = y * W + x
          cur[i] = ((prev[i - 1] + prev[i + 1] + prev[i - W] + prev[i + W]) / 2 - cur[i]) * DAMPING
        }
      const tmp = prev
      prev = cur
      cur = tmp
    }

    const compose = () => {
      // calm water: just copy the light across (no slow pixel readback)
      if (rippling <= 0) {
        ctx.drawImage(off, 0, 0)
        return
      }
      const src = octx.getImageData(0, 0, W, H).data
      const dst = out.data
      const h = prev
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const i = y * W + x
          const dx = x > 0 && x < W - 1 ? h[i - 1] - h[i + 1] : 0
          const dy = y > 0 && y < H - 1 ? h[i - W] - h[i + W] : 0
          let sx = (x + dx * 0.5) | 0
          let sy = (y + dy * 0.5) | 0
          sx = sx < 0 ? 0 : sx >= W ? W - 1 : sx
          sy = sy < 0 ? 0 : sy >= H ? H - 1 : sy
          const j = (sy * W + sx) * 4
          const light = (dx + dy) * 0.9 // soft highlight on one side of each ring, shade on the other
          const o = i * 4
          dst[o] = src[j] + light
          dst[o + 1] = src[j + 1] + light
          dst[o + 2] = src[j + 2] + light
          dst[o + 3] = 255
        }
      ctx.putImageData(out, 0, 0)
    }

    // Only animate while the hero is on screen and the tab is visible
    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(host)

    let raf
    const start = performance.now()
    let last = 0
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      if (!visible || document.hidden) return
      // the light drifts slowly, so ~30 fps is plenty and leaves the main thread free for scrolling
      if (now - last < 32) return
      last = now
      drawLight((now - start) / 1000)
      if (rippling > 0) {
        step()
        rippling--
      }
      compose()
    }
    if (reduce) {
      drawLight(0)
      compose()
    } else raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("hero:drop", onDrop)
    }
  }, [targetRef])

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none" />
}
