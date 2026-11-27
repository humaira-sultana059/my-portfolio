"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

const INTERACTIVE = "a, button, [role=button], [role=tab], label, select, summary"

// Clear glass water drop: frosts what's behind it, thin light rim, inner shading and a soft
// shadow cast below it
const DROP = {
  background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 45%, rgba(255,255,255,0.02) 70%, rgba(255,255,255,0.18) 100%)",
  backdropFilter: "blur(2px) brightness(1.12) saturate(1.3)",
  WebkitBackdropFilter: "blur(2px) brightness(1.12) saturate(1.3)",
  border: "1px solid rgba(255,255,255,0.45)",
  boxShadow:
    "inset -3px -4px 8px rgba(0,0,0,0.25), inset 3px 4px 8px rgba(255,255,255,0.35), 0 10px 18px -6px rgba(0,0,0,0.45), 0 3px 6px -2px rgba(0,0,0,0.3)",
}

/**
 * A clear glass water drop replaces the mouse cursor on devices with a fine pointer.
 * It is moved straight to the mouse position on every pointer event (no spring, no React
 * re-render), so it never lags behind. It grows a little over links and buttons and shrinks
 * slightly when clicked. Text fields keep the text caret.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)

  const wrapRef = useRef(null)
  const hoverRef = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)")
    const apply = () => {
      setEnabled(mq.matches)
      document.documentElement.classList.toggle("custom-cursor", mq.matches)
    }
    apply()
    mq.addEventListener("change", apply)
    return () => {
      mq.removeEventListener("change", apply)
      document.documentElement.classList.remove("custom-cursor")
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const move = (e) => {
      const el = wrapRef.current
      if (el) el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      setVisible(true)
      const h = !!e.target.closest?.(INTERACTIVE)
      if (h !== hoverRef.current) {
        hoverRef.current = h
        setHovering(h)
      }
    }
    const leave = () => setVisible(false)
    const down = () => setPressed(true)
    const up = () => setPressed(false)
    window.addEventListener("pointermove", move, { passive: true })
    document.documentElement.addEventListener("pointerleave", leave)
    window.addEventListener("pointerdown", down)
    window.addEventListener("pointerup", up)
    return () => {
      window.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", leave)
      window.removeEventListener("pointerdown", down)
      window.removeEventListener("pointerup", up)
    }
  }, [enabled])

  if (!enabled) return null

  const size = hovering ? 50 : 34
  return (
    <div ref={wrapRef} aria-hidden style={{ transform: "translate3d(-100px,-100px,0)" }} className="fixed top-0 left-0 z-[100] pointer-events-none will-change-transform">
          <motion.span
            initial={false}
            animate={{
              width: size,
              height: size,
              opacity: visible ? 1 : 0,
              scale: pressed ? 0.85 : 1,
            }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative block -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={DROP}
          >
            {/* glossy highlights */}
            <span className="absolute left-[20%] top-[13%] w-[34%] h-[20%] rounded-full bg-white/80 blur-[1px] -rotate-[25deg]" />
            <span className="absolute right-[20%] bottom-[16%] w-[11%] h-[11%] rounded-full bg-white/50" />
          </motion.span>
    </div>
  )
}
