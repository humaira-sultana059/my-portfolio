"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

// Tech icons moulded like gummy clay, one after another
const SKILLS = [
  { name: "React", img: "/icons/react.webp", color: "#4fd1e8" },
  { name: "Firebase", img: "/icons/firebase.webp", color: "#ffb320" },
  { name: "Docker", img: "/icons/docker.webp", color: "#1d91e6" },
  { name: "Tailwind CSS", img: "/icons/tailwind.webp", color: "#38bdf8" },
  { name: "AWS", img: "/icons/aws.webp", color: "#ff9900" },
]

const CYCLE = 1500 // ms per icon (blobs merge → icon pops out → melts)
const MIN_MS = 4200 // show at least three icons
const EXIT_MS = 900

// Lumps of clay that squash together before the icon pops out
const BLOBS = [
  [-70, -40, 26],
  [64, -52, 22],
  [-56, 58, 20],
  [72, 46, 28],
  [0, -78, 18],
]

/** SVG filters: "goo" merges blobs like soft clay, "gummy" makes an icon puffy and glossy. */
function Filters() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <filter id="loader-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b" />
          <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
        <filter id="loader-gummy" x="-20%" y="-20%" width="140%" height="140%">
          {/* inflate: round off the edges */}
          <feMorphology in="SourceGraphic" operator="dilate" radius="1.5" result="fat" />
          <feGaussianBlur in="fat" stdDeviation="1.6" result="soft" />
          <feComponentTransfer in="soft" result="shape">
            <feFuncA type="table" tableValues="0 0 1 1" />
          </feComponentTransfer>
          {/* glossy highlight from the top-left */}
          <feGaussianBlur in="shape" stdDeviation="3.5" result="height" />
          <feSpecularLighting in="height" surfaceScale="5" specularConstant="1.1" specularExponent="22" lightingColor="#ffffff" result="spec">
            <fePointLight x="-120" y="-180" z="220" />
          </feSpecularLighting>
          <feComposite in="spec" in2="shape" operator="in" result="shine" />
          {/* soft inner shading on the lower-right for depth */}
          <feOffset in="height" dx="-3" dy="-4" result="off" />
          <feComposite in="shape" in2="off" operator="out" result="rim" />
          <feFlood floodColor="#000" floodOpacity="0.28" />
          <feComposite in2="rim" operator="in" result="shade" />
          <feMerge>
            <feMergeNode in="shape" />
            <feMergeNode in="shade" />
            <feMergeNode in="shine" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  )
}

function GummyIcon({ skill }) {
  return (
    <motion.div
      className="relative w-32 h-32 sm:w-36 sm:h-36"
      style={{ transformOrigin: "50% 100%" }}
      exit={{
        scaleY: [1, 1.1, 0.12],
        scaleX: [1, 0.9, 1.5],
        y: [0, -10, 48],
        opacity: [1, 1, 0],
        transition: { duration: 0.42, ease: "easeIn" },
      }}
    >
      {/* clay lumps squashing together (gooey merge) */}
      <div aria-hidden className="absolute -inset-24" style={{ filter: "url(#loader-goo)" }}>
      {BLOBS.map(([x, y, r], i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute left-1/2 top-1/2 rounded-full"
          style={{ width: r * 2, height: r * 2, marginLeft: -r, marginTop: -r, background: skill.color }}
          initial={{ x, y, scale: 0.4, opacity: 0 }}
          animate={{ x: [x, x * 0.3, 0], y: [y, y * 0.3, 0], scale: [0.4, 1, 1.6, 0], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.75, times: [0, 0.45, 0.8, 1], ease: "easeInOut", delay: i * 0.04 }}
        />
      ))}
      </div>

      {/* the gummy icon popping out with a jelly wobble */}
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: "50% 80%" }}
        initial={{ scaleX: 0, scaleY: 0, opacity: 0 }}
        animate={{
          scaleX: [0.2, 1.28, 0.86, 1.08, 0.97, 1],
          scaleY: [0.2, 0.78, 1.16, 0.94, 1.03, 1],
          opacity: [0, 1, 1, 1, 1, 1],
        }}
        transition={{ duration: 0.85, delay: 0.5, ease: "easeOut" }}
      >
        <img
          src={skill.img}
          alt={skill.name}
          draggable={false}
          className="w-full h-full object-contain select-none"
          style={{ filter: "url(#loader-gummy) drop-shadow(0 14px 14px rgba(90,55,30,0.28))" }}
        />
      </motion.div>

      {/* shadow on the table */}
      <motion.span
        aria-hidden
        className="absolute left-1/2 -bottom-8 -translate-x-1/2 w-24 h-3.5 rounded-[50%] bg-black/50 blur-md"
        initial={{ scaleX: 0.2, opacity: 0 }}
        animate={{ scaleX: [0.2, 1.2, 1], opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      />
    </motion.div>
  )
}

/**
 * Intro loader — tech icons are moulded out of gummy clay one by one, then melt away for the next.
 */
export default function PageLoader() {
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const started = performance.now()
    let loaded = document.readyState === "complete"
    const markLoaded = () => (loaded = true)
    if (!loaded) window.addEventListener("load", markLoaded)
    const fallback = setTimeout(markLoaded, 3500)
    const timers = []

    const cycle = setInterval(() => setIndex((i) => (i + 1) % SKILLS.length), CYCLE)
    const check = setInterval(() => {
      if (!loaded || performance.now() - started < (reduce ? 600 : MIN_MS)) return
      clearInterval(check)
      clearInterval(cycle)
      setLeaving(true)
      window.__appReady = true
      window.dispatchEvent(new Event("app:ready"))
      timers.push(setTimeout(() => setVisible(false), reduce ? 200 : EXIT_MS))
    }, 50)

    return () => {
      clearInterval(check)
      clearInterval(cycle)
      clearTimeout(fallback)
      timers.forEach(clearTimeout)
      window.removeEventListener("load", markLoaded)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[9999] overflow-hidden flex items-center justify-center bg-[radial-gradient(ellipse_at_50%_40%,#2a2a2e_0%,#1c1c1f_60%,#141416_100%)]"
      style={{
        transform: leaving ? "translateY(-100%)" : "translateY(0)",
        borderBottomLeftRadius: leaving ? "50% 12%" : 0,
        borderBottomRightRadius: leaving ? "50% 12%" : 0,
        transition: `transform ${EXIT_MS}ms cubic-bezier(0.76, 0, 0.24, 1), border-radius ${EXIT_MS}ms ease`,
        pointerEvents: leaving ? "none" : "auto",
      }}
    >
      <Filters />
      <AnimatePresence mode="wait">
        <GummyIcon key={SKILLS[index].name} skill={SKILLS[index]} />
      </AnimatePresence>
    </div>
  )
}
