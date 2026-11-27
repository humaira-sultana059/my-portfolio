"use client"

// Pixel the panda: stays put in the bottom-right corner and opens the "Ask Pixel" chat.
// It blinks, follows the cursor with its eyes, waves on hover and dozes off when idle.

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion"
import { openAssistant } from "./assistant"
import RobotFigure from "./robot-figure"

const SLEEP_AFTER = 15000 // ms of no activity before Pixel dozes off

export default function AIRobot() {
  const [ready, setReady] = useState(false) // after the page loader
  const [open, setOpen] = useState(false) // chat panel open (it covers this corner)
  const [blinking, setBlinking] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [teaser, setTeaser] = useState(false)
  const [sleeping, setSleeping] = useState(false)
  const ref = useRef(null)

  // Pupils look towards the cursor
  const ex = useMotionValue(0)
  const ey = useMotionValue(0)
  const eyeX = useSpring(ex, { stiffness: 200, damping: 20 })
  const eyeY = useSpring(ey, { stiffness: 200, damping: 20 })

  useEffect(() => {
    const move = (e) => {
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height * 0.4)
      const d = Math.hypot(dx, dy) || 1
      ex.set((dx / d) * Math.min(4, d / 40))
      ey.set((dy / d) * Math.min(3, d / 40))
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [ex, ey])

  // Blink every few seconds
  useEffect(() => {
    let t
    const loop = () => {
      t = setTimeout(() => {
        setBlinking(true)
        setTimeout(() => setBlinking(false), 140)
        loop()
      }, 2500 + Math.random() * 3000)
    }
    loop()
    return () => clearTimeout(t)
  }, [])

  // Doze off when nothing happens for a while; any activity wakes it up
  useEffect(() => {
    let t
    const wake = () => {
      setSleeping(false)
      clearTimeout(t)
      t = setTimeout(() => setSleeping(true), SLEEP_AFTER)
    }
    const events = ["pointermove", "scroll", "keydown", "pointerdown", "wheel", "touchstart"]
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }))
    wake()
    return () => {
      clearTimeout(t)
      events.forEach((e) => window.removeEventListener(e, wake))
    }
  }, [])

  // Appear once the loader is done, then say hello once
  useEffect(() => {
    const timers = []
    const start = () => {
      setReady(true)
      timers.push(setTimeout(() => setTeaser(true), 2500))
      timers.push(setTimeout(() => setTeaser(false), 8500))
    }
    if (window.__appReady) start()
    else window.addEventListener("app:ready", start, { once: true })
    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener("app:ready", start)
    }
  }, [])

  // Follow the chat panel's state
  useEffect(() => {
    const h = (e) => setOpen(e.detail)
    window.addEventListener("assistant:state", h)
    return () => window.removeEventListener("assistant:state", h)
  }, [])

  const visible = ready && !open

  return (
    <motion.div
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[70]"
    >
      <AnimatePresence>
        {teaser && visible && (
          <motion.span
            key="teaser"
            initial={{ opacity: 0, x: 10, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.8 }}
            className="absolute right-full mr-3 top-4 whitespace-nowrap px-3 py-1.5 rounded-full bg-white text-zinc-900 text-xs font-semibold shadow-lg"
          >
            Ask me anything! 💬
          </motion.span>
        )}
      </AnimatePresence>

      {/* Snoozing "z z" */}
      <AnimatePresence>
        {sleeping && visible && (
          <motion.span
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -top-4 -left-2 font-bold text-primary-soft pointer-events-none select-none"
          >
            {["z", "Z"].map((z, k) => (
              <motion.span
                key={k}
                className="absolute"
                style={{ fontSize: 11 + k * 5, left: k * 9 }}
                animate={{ y: [0, -14], opacity: [0, 1, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: k * 0.9 }}
              >
                {z}
              </motion.span>
            ))}
          </motion.span>
        )}
      </AnimatePresence>

      <button
        ref={ref}
        type="button"
        onClick={() => {
          setTeaser(false)
          setSleeping(false)
          openAssistant()
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Ask Pixel, the AI assistant"
        className="relative block w-[60px] h-[80px] sm:w-[68px] sm:h-[91px] rounded-2xl drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft"
      >
        <RobotFigure
          eyeX={eyeX}
          eyeY={eyeY}
          blink={blinking}
          mood={sleeping ? "sleep" : hovered ? "happy" : "idle"}
          pose={hovered ? "wave" : "rest"}
        />
      </button>
    </motion.div>
  )
}
