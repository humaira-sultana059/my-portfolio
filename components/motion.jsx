"use client"

import { useEffect, useRef, useState } from "react"
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion"

export const EASE = [0.22, 1, 0.36, 1]

/** Respects the visitor's "reduce motion" OS setting for all framer animations. */
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

/** Thin brown bar at the top of the viewport showing page scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-amber-800 via-primary to-primary-soft shadow-[0_0_12px_rgba(160,96,47,0.9)] z-[60]"
    />
  )
}

/*
 * Skewed edge shapes. Each point is [x%, depth] where depth is a fraction of --cut
 * measured from the top edge (or, for `bottom`, up from the bottom edge).
 * Top points run left → right, bottom points right → left.
 */
export const EDGE_SHAPES = {
  // rises towards the right
  rise: { top: [[0, 1], [100, 0]] },
  // V-shaped notch dipping in the middle
  valley: { top: [[0, 0], [58, 1], [100, 0.15]] },
  // falls towards the right
  fall: { top: [[0, 0], [100, 1]] },
  // skewed step, with an angled bottom edge
  step: {
    top: [[0, 1], [30, 1], [44, 0], [100, 0]],
    bottom: [[100, 0.75], [0, 0]],
  },
}

function EdgeLine({ points, bottom = false }) {
  const pts = points.map(([x, f]) => `${x},${bottom ? 1 - f : f}`).join(" ")
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 1"
      preserveAspectRatio="none"
      className={`absolute left-0 w-full pointer-events-none z-[1] ${bottom ? "bottom-0" : "top-0"}`}
      style={{ height: "var(--cut)", overflow: "visible", filter: "drop-shadow(0 0 6px rgba(160,96,47,0.9))" }}
    >
      <polyline points={pts} fill="none" stroke="#a0602f" strokeWidth="3" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/**
 * Section with a skewed top edge (shape varies per section) that overlaps the previous
 * section by one --cut. `last` also skews the bottom edge.
 */
export function Section({ id, tone = "dark", shape = "rise", className = "", last = false, style: extraStyle, children }) {
  const edges = EDGE_SHAPES[shape]
  const toneClass =
    tone === "light" ? "bg-surface-light text-zinc-900" : "bg-surface-dark text-white"

  const top = edges.top.map(([x, f]) => `${x}% calc(var(--cut) * ${f})`)
  const bottom =
    last && edges.bottom
      ? edges.bottom.map(([x, f]) => `${x}% calc(100% - var(--cut) * ${f})`)
      : ["100% 100%", "0% 100%"]

  const style = {
    marginTop: "calc(var(--cut) * -1)",
    paddingTop: "calc(var(--cut) + 3rem)",
    paddingBottom: last ? "calc(var(--cut) + 1.5rem)" : "calc(var(--cut) + 4rem)",
    clipPath: `polygon(${[...top, ...bottom].join(", ")})`,
    ...extraStyle,
  }

  return (
    <section id={id} style={style} className={`relative overflow-clip ${toneClass} ${className}`}>
      <EdgeLine points={edges.top} />
      {last && edges.bottom && <EdgeLine points={edges.bottom} bottom />}
      {children}
    </section>
  )
}

/** Fade + rise + un-blur when scrolled into view. */
export function Reveal({ children, delay = 0, y = 40, x = 0, className = "", amount = 0.25 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

export const itemVariants = {
  hidden: { opacity: 0, y: 48, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: EASE },
  },
}

/** Container whose StaggerItem children animate in one after another. */
export function Stagger({ children, className = "", stagger = 0.09, delay = 0, amount = 0.15 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = "", ...rest }) {
  return (
    <motion.div className={className} variants={itemVariants} {...rest}>
      {children}
    </motion.div>
  )
}

/** Word-by-word masked text reveal. Words listed in `highlight` are coloured brown. */
export function SplitWords({ text, className = "", delay = 0, highlight = [] }) {
  const words = text.split(" ")
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className={`inline-block ${highlight.includes(word) ? "text-primary" : ""}`}
            variants={{
              hidden: { y: "115%", rotate: 5 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE } },
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  )
}

/** Small numbered label shown above section headings. */
export function Eyebrow({ index, children, tone = "dark" }) {
  return (
    <Reveal y={20}>
      <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase mb-5">
        <span className="text-primary font-mono">{index}</span>
        <motion.span
          className="h-px w-10 bg-primary origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        />
        <span className={tone === "light" ? "text-zinc-500" : "text-zinc-400"}>{children}</span>
      </div>
    </Reveal>
  )
}

/** Counts up from 0 when scrolled into view. */
export function Counter({ value, suffix = "", className = "" }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  )
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    setMatches(mq.matches)
    const onChange = (e) => setMatches(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [query])
  return matches
}

/** True once the page loader has faded out, so the hero entrance isn't hidden behind it. */
export function useAppReady() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (window.__appReady) {
      setReady(true)
      return
    }
    const onReady = () => setReady(true)
    window.addEventListener("app:ready", onReady)
    const fallback = setTimeout(onReady, 5000)
    return () => {
      window.removeEventListener("app:ready", onReady)
      clearTimeout(fallback)
    }
  }, [])
  return ready
}
