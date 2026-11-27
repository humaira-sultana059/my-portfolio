"use client"

// Glassy, see-through backing for the navbar: dark tinted glass with a thin light rim and small
// glints. While `drips` is on (the hero is in view), every so often a spot on its bottom edge
// swells into a glass water drop, stretches, lets go and falls; the edge then smooths back.
// The edge and the drops sit in one layer with a "goo" filter (blur + alpha threshold), so a
// drop near the edge melts into it and necks off as it pulls away. The glossy shine sits on top.
// When a drop lands it fires a "hero:drop" window event, and the hero background ripples there.
//
// Speed: the filter region is kept to the bar plus the strip the drops fall through (not the
// whole screen), so the filter stays cheap enough for smooth scrolling.

import { useEffect, useState } from "react"

export default function NavJelly({ drips = true }) {
  const [drops, setDrops] = useState([])

  useEffect(() => {
    if (!drips || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let id = 0
    let t
    const spawn = () => {
      const key = ++id
      setDrops((d) => [
        ...d.slice(-5),
        { key, left: 8 + Math.random() * 84, size: 18 + Math.random() * 10, dur: 2.2 + Math.random() * 0.9 },
      ])
      t = setTimeout(spawn, 700 + Math.random() * 1600)
    }
    t = setTimeout(spawn, 500)
    return () => clearTimeout(t)
  }, [drips])

  const land = (e, key, size) => {
    const r = e.currentTarget.getBoundingClientRect()
    window.dispatchEvent(new CustomEvent("hero:drop", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2, size: size / 22 } }))
    setDrops((d) => d.filter((x) => x.key !== key))
  }

  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none">
      <svg width="0" height="0" className="absolute">
        <defs>
          {/* region: the bar plus the strip below it that the drops fall through */}
          <filter id="nav-goo" filterUnits="objectBoundingBox" x="-0.02" y="-0.3" width="1.04" height="5.6">
            {/* melt body + drops together */}
            <feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="b" />
            <feColorMatrix in="b" mode="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 20 -9" result="goo" />
            {/* thin light rim = shape minus a slightly shrunk copy */}
            <feMorphology in="goo" operator="erode" radius="1.2" result="inner" />
            <feComposite in="goo" in2="inner" operator="out" result="rimMask" />
            <feFlood floodColor="#ffffff" floodOpacity="0.38" />
            <feComposite in2="rimMask" operator="in" result="rim" />
            {/* see-through dark glass fill */}
            <feFlood floodColor="#0b0b0d" floodOpacity="0.38" />
            <feComposite in2="inner" operator="in" result="fill" />
            <feMerge>
              <feMergeNode in="fill" />
              <feMergeNode in="rim" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* shadow under the bar + frosted blur of whatever is behind it (plain CSS, cheap) */}
      <div className="absolute inset-0 rounded-full backdrop-blur-md shadow-[0_10px_18px_rgba(0,0,0,0.35)]" />

      {/* glass body + drops, melted together */}
      <div className="absolute inset-0" style={{ filter: "url(#nav-goo)" }}>
        <div className="absolute inset-0 rounded-full bg-white" />
        {drops.map((d) => (
          <span
            key={d.key}
            onAnimationEnd={(e) => land(e, d.key, d.size)}
            className="nav-drop absolute"
            style={{
              left: `${d.left}%`,
              top: "100%",
              width: d.size,
              height: d.size,
              marginLeft: -d.size / 2,
              marginTop: -d.size * 0.95,
              animationDuration: `${d.dur}s`,
            }}
          >
            {/* teardrop: round bottom, pointed top */}
            <i className="block w-full h-full bg-white" style={{ borderRadius: "50% 50% 50% 0", transform: "rotate(135deg)" }} />
          </span>
        ))}
      </div>

      {/* glass sheen + glint along the top (replaces the filter's lighting, much cheaper) */}
      <div
        className="absolute inset-[1px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 30% 60% at 18% 10%, rgba(255,255,255,0.22), transparent 70%), linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 50%)",
          boxShadow: "inset 0 1px 1px rgba(255,255,255,0.3)",
        }}
      />
    </div>
  )
}
