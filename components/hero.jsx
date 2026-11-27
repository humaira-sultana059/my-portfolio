"use client"

import { useEffect, useId, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react"
import { Counter, EASE, useAppReady, useMediaQuery } from "./motion"
import RibbonWater from "./ribbon-water"

// Rotating ending of "Full Stack Engineer — crafting …"
const crafts = ["web apps", "mobile apps", "AI products", "real-time systems"]

// Slow ticker of the stack along the bottom of the hero
const stack = ["React", "Next.js", "React Native", "Node.js", "TypeScript", "Socket.io", "LiveKit", "Stripe", "Firebase", "MongoDB", "AWS", "OpenAI"]

const stats = [
  { label: "Years experience", value: 5, suffix: "+" },
  { label: "Projects shipped", value: 20, suffix: "+" },
  { label: "Technologies", value: 12, suffix: "+" },
]

const socials = [
  { icon: Github, href: "https://github.com/humaira-sultana059", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/humaira-sultana-b8a8b5250/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:humairasultana059@gmail.com", label: "Email" },
]

// Text revealed inside the magnifying lens when hovering the intro copy
const hidden = {
  line1: "Calm",
  line2: "code",
  role: "that people genuinely enjoy using",
  body: "I turn messy ideas into fast, thoughtful products — and I still enjoy debugging at 2am. Let's build something people remember.",
}

// Short thoughts on the software industry, shown in the glass card over the photo
const quotes = [
  "Great software isn't about writing more code — it's about understanding people. Frameworks change every year; empathy and curiosity never go out of date.",
  "AI won't replace thoughtful engineers. It will reward the ones who ask better questions and still care about the details users feel.",
  "The best products feel calm. Behind that calm is someone who sweated the edge cases, so you never have to.",
]

function QuoteCard({ ready }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % quotes.length), 8000)
    return () => clearInterval(t)
  }, [])
  return (
    <motion.figure
      initial={{ opacity: 0, y: 30 }}
      animate={ready ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: EASE, delay: 1.2 }}
      className="relative w-full sm:max-w-[440px] lg:max-w-[500px] rounded-2xl bg-black/45 backdrop-blur-[3px] border border-white/15 pl-16 pr-5 py-4 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)] text-left"
    >
      {/* quotation mark badge */}
      <span aria-hidden className="absolute top-4 left-4 w-9 h-9 rounded-full bg-rose flex items-center justify-center shadow-lg shadow-black/30">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M9.6 6C6.5 7.3 4.5 10 4.5 13.4V18h6v-6H7.6c.2-2 1.4-3.6 3.2-4.4L9.6 6Zm9 0c-3.1 1.3-5.1 4-5.1 7.4V18h6v-6h-2.9c.2-2 1.4-3.6 3.2-4.4L18.6 6Z" />
        </svg>
      </span>
      <div className="relative min-h-[3.4rem] sm:min-h-[2.8rem]">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45 }}
            className="text-[13px] sm:text-sm leading-snug text-white"
          >
            {quotes[i]}
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <figcaption className="mt-2.5 flex items-center justify-between gap-3">
        <span className="text-xs text-zinc-300">
          <span className="font-semibold text-white">Humaira</span> · Senior Software Engineer
        </span>
        <span className="flex gap-1.5">
          {quotes.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Quote ${k + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-5 bg-primary-soft" : "w-1.5 bg-white/35 hover:bg-white/60"}`}
            />
          ))}
        </span>
      </figcaption>
    </motion.figure>
  )
}

/**
 * A video "a": a round video frame a little bigger than the other letters, drawn as the letter
 * with simple thin lines — a ring around the circle and an upright stroke on its right ending
 * in a small curl. Sized in em, so it scales with the heading.
 */
function VideoA({ src }) {
  // Phones only autoplay a video that is muted *as an attribute* and inline; React sets `muted`
  // only as a property, so set it here and start playback ourselves (retrying on first touch).
  const vref = useRef(null)
  useEffect(() => {
    const v = vref.current
    if (!v) return
    v.muted = true
    v.defaultMuted = true
    v.setAttribute("muted", "")
    v.setAttribute("playsinline", "")
    v.setAttribute("webkit-playsinline", "")
    const play = () => v.play().catch(() => {})
    play()
    v.addEventListener("loadeddata", play)
    const kick = () => play()
    window.addEventListener("touchstart", kick, { once: true, passive: true })
    window.addEventListener("scroll", kick, { once: true, passive: true })
    return () => {
      v.removeEventListener("loadeddata", play)
      window.removeEventListener("touchstart", kick)
      window.removeEventListener("scroll", kick)
    }
  }, [src])
  return (
    <span aria-hidden className="relative inline-block align-baseline w-[0.69em] h-[0.6em] ml-[0.12em] mr-[0.04em] top-[0.01em]">
      <span className="absolute left-0 bottom-0 w-[0.6em] h-[0.6em] rounded-full overflow-hidden">
        <video ref={vref} src={src} autoPlay muted loop playsInline preload="auto" className="w-full h-full object-cover scale-110" />
      </span>
      <svg viewBox="0 0 69 60" className="absolute inset-0 w-full h-full overflow-visible" fill="none">
        <g stroke="#e3204f" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke">
          <circle cx="30" cy="30" r="30" vectorEffect="non-scaling-stroke" />
          <path d="M60 4 L60 50 Q60 59 67 59" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
    </span>
  )
}

/**
 * "Humaira" in brown: the first "a" is a round video frame (VideoA),
 * and the last "a" is filled entirely with its own video.
 */
function NameWord({ firstVideo, lastVideo }) {
  const uid = useId().replace(/:/g, "")
  const wordRef = useRef(null)
  const lastARef = useRef(null)
  const markRef = useRef(null)
  const [layout, setLayout] = useState(null)

  useEffect(() => {
    const measure = () => {
      const word = wordRef.current
      if (!word || !lastARef.current || !markRef.current) return
      const w = word.getBoundingClientRect()
      setLayout({
        baseline: markRef.current.getBoundingClientRect().top - w.top,
        lastLeft: lastARef.current.getBoundingClientRect().left - w.left,
      })
    }
    measure()
    document.fonts?.ready.then(measure)
    document.fonts?.addEventListener?.("loadingdone", measure)
    // the word changes size when its web font arrives or the layout shifts; measure again then
    const ro = new ResizeObserver(measure)
    if (wordRef.current) ro.observe(wordRef.current)
    if (lastARef.current) ro.observe(lastARef.current)
    window.addEventListener("resize", measure)
    return () => {
      ro.disconnect()
      document.fonts?.removeEventListener?.("loadingdone", measure)
      window.removeEventListener("resize", measure)
    }
  }, [])

  return (
    <span ref={wordRef} className="relative inline-block" aria-label="Humaira">
      {/* the letters */}
      <span aria-hidden className="text-[#e3204f]" style={{ WebkitTextStroke: `${NAME_STROKE} #e3204f` }}>
        Hum
        <VideoA src={firstVideo} />
        ir
        <span ref={lastARef} className={layout ? "text-transparent" : ""} style={layout ? { WebkitTextStroke: "0 transparent" } : undefined}>
          a
        </span>
        <span ref={markRef} className="inline-block w-0 h-0" />
      </span>

      {/* the last "a", filled with its video */}
      {layout && (
        <span aria-hidden>
          <svg width="0" height="0" className="absolute">
            <mask id={`${uid}-a`} maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="10000" height="10000">
              <text
                x={layout.lastLeft}
                y={layout.baseline}
                fill="#fff"
                stroke="#fff"
                strokeWidth={NAME_STROKE}
                strokeLinejoin="round"
                style={{ font: "inherit", letterSpacing: "inherit" }}
              >
                a
              </text>
            </mask>
          </svg>
          <video
            src={lastVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ mask: `url(#${uid}-a)`, WebkitMask: `url(#${uid}-a)` }}
          />
        </span>
      )}
    </span>
  )
}

const LENS = 120 // lens radius in px
const LENS_PAD = 180 // how far the hidden layer reaches past the copy (> LENS × magnification)

// extra stroke that makes the rounded name font look heavier
const NAME_STROKE = "0.045em"

const NAME_SIZE = "text-[3.5rem] leading-[0.92] sm:text-9xl lg:text-[8.6rem] xl:text-[10rem]"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
}
const rise = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.1, ease: EASE } },
}

function useLocalTime() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const fmt = () =>
      setTime(new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit" }))
    fmt()
    const t = setInterval(fmt, 30000)
    return () => clearInterval(t)
  }, [])
  return time
}

function RotatingWord({ words }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400)
    return () => clearInterval(t)
  }, [words.length])
  return (
    <span className="relative inline-flex overflow-hidden align-bottom h-[1.3em]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-block font-semibold text-primary-soft"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/*                                    Hero                                    */
/* -------------------------------------------------------------------------- */

export default function Hero() {
  const ref = useRef(null)
  const ready = useAppReady()
  const time = useLocalTime()

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const isDesktop = useMediaQuery("(min-width: 1024px)")
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  // Magnifying lens over the intro copy
  const lensX = useMotionValue(0)
  const lensY = useMotionValue(0)
  const lensR = useSpring(0, { stiffness: 260, damping: 26 })
  const sx = useSpring(lensX, { stiffness: 500, damping: 40 })
  const sy = useSpring(lensY, { stiffness: 500, damping: 40 })
  const MAG = 1.12
  // The hidden layer extends LENS_PAD px past the copy on every side, so the brown lens
  // is always a full circle (never cut off by the layer's edges). Offset coords to match.
  const layerX = useTransform(sx, (v) => v + LENS_PAD)
  const layerY = useTransform(sy, (v) => v + LENS_PAD)
  const lensClip = useMotionTemplate`circle(${lensR}px at ${layerX}px ${layerY}px)`
  const lensOrigin = useMotionTemplate`${layerX}px ${layerY}px`
  const ringSize = useTransform(lensR, (r) => r * 2 * MAG)
  const ringX = useTransform([sx, lensR], ([x, r]) => x - r * MAG)
  const ringY = useTransform([sy, lensR], ([y, r]) => y - r * MAG)
  const onLensMove = (e) => {
    if (e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    lensX.set(e.clientX - r.left)
    lensY.set(e.clientY - r.top)
    lensR.set(LENS)
  }
  const onLensLeave = () => lensR.set(0)

  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (!el) return
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: 0, duration: 1.4 })
    else el.scrollIntoView({ behavior: "smooth" })
  }

  const state = ready ? "show" : "hidden"

  return (
    <section
      id="home"
      ref={ref}
      style={{ minHeight: "calc(100svh + var(--cut))", paddingBottom: "calc(var(--cut) + 6.5rem)" }}
      className="relative z-0 overflow-clip bg-surface-dark text-white flex flex-col justify-center px-5 sm:px-8 lg:px-14 pt-[calc(62svh+5rem)] sm:pt-[calc(62svh+4rem)] lg:pt-28"
    >
      {/* Background: dark gray with red / brown / sky-blue light drifting on the right; navbar drops ripple it */}
      <RibbonWater targetRef={ref} />

      {/* Portrait standing on the right (top-centre on phones) */}
      <motion.img
        src="/humaira-cutout.png"
        alt="Humaira Sultana"
        width={386}
        height={713}
        fetchPriority="high"
        draggable={false}
        initial={{ opacity: 0, y: 60 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.3, ease: EASE, delay: 0.3 }}
        className="absolute z-[5] pointer-events-none select-none left-1/2 -translate-x-1/2 top-20 h-[calc(62svh-4rem)] w-auto lg:left-auto lg:translate-x-0 lg:top-auto lg:right-[10%] xl:right-[14%] lg:bottom-0 lg:h-[calc(min(82svh,800px)+var(--cut)*0.8)] drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        {/* Copy */}
        <motion.div
          style={isDesktop ? { y: contentY, opacity: contentOpacity } : undefined}
          variants={container}
          initial="hidden"
          animate={state}
          className="text-center lg:text-left lg:max-w-[560px]"
        >
          <motion.div variants={item} className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm text-sm text-zinc-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for new opportunities
            </span>
            <span className="text-sm text-zinc-400">
              Chattogram, BD{time && <span className="text-zinc-300"> · {time}</span>}
            </span>
          </motion.div>

          {/* Intro copy with a magnifying lens that reveals hidden text on hover */}
          <div className="relative" onPointerMove={onLensMove} onPointerLeave={onLensLeave}>
            <h1 className={`${NAME_SIZE} tracking-tight mb-6`}>
              <span className="block overflow-y-clip overflow-x-visible whitespace-nowrap pb-[0.08em]">
                <motion.span variants={rise} className="inline-block font-bold" style={{ fontFamily: "var(--font-name)", letterSpacing: "-0.055em" }}>
                  <NameWord firstVideo="/videos/new-video.mp4" lastVideo="/videos/A.mp4" />
                </motion.span>
              </span>
            </h1>

            <motion.p variants={item} className="flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2 text-base sm:text-xl text-zinc-100 mb-4">
              <span className="hidden sm:inline-block w-10 h-px bg-zinc-500 self-center" />
              Full Stack Engineer, crafting <RotatingWord words={crafts} />
            </motion.p>

            <motion.p variants={item} className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-9">
              Senior Software Engineer at Async Software. Five years of shipping production web &amp; mobile apps with React, Next.js, React Native and Node.js —
              real-time, multi-role and AI-driven products, built with care.
            </motion.p>

            {/* Hidden layer — same fonts, sizes and spacing as the copy above, so each hidden line sits
                exactly over its real line; only visible inside the lens (slightly magnified) */}
            <motion.div
              aria-hidden
              style={{ clipPath: lensClip, transformOrigin: lensOrigin, scale: MAG, inset: -LENS_PAD, padding: LENS_PAD }}
              className="absolute bg-[#fff4e6] text-[#1c1c1f] pointer-events-none select-none"
            >
              <p className={`${NAME_SIZE} tracking-tight mb-6`}>
                <span className="block whitespace-nowrap pb-[0.08em]">
                  <span
                    className="inline-block font-bold"
                    style={{ fontFamily: "var(--font-name)", letterSpacing: "-0.055em", WebkitTextStroke: `${NAME_STROKE} currentColor` }}
                  >
                    {hidden.line1} <span className="text-[#e3204f]">{hidden.line2}</span>
                  </span>
                </span>
              </p>
              <p className="flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2 text-base sm:text-xl font-semibold mb-4">
                <span className="hidden sm:inline-block w-10 h-px bg-[#1c1c1f]/40 self-center" />
                {hidden.role}
              </p>
              <p className="text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-9 text-[#3a2a1e]">{hidden.body}</p>
            </motion.div>

            {/* Lens rim */}
            <motion.span
              aria-hidden
              style={{ x: ringX, y: ringY, width: ringSize, height: ringSize }}
              className="absolute left-0 top-0 rounded-full pointer-events-none border-2 border-white/80 shadow-[0_12px_40px_rgba(0,0,0,0.45),inset_0_0_24px_rgba(255,255,255,0.25)]"
            >
              <span className="absolute left-[18%] top-[14%] w-[22%] h-[12%] rounded-full bg-white/50 blur-[2px] -rotate-[30deg]" />
            </motion.span>
          </div>

          <motion.div variants={item} className="flex flex-wrap items-center gap-3 justify-center lg:justify-start mb-10">
            <button onClick={() => scrollTo("#projects")} className="btn btn-primary group">
              View my work
              <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45" />
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="px-2 py-3 text-sm font-semibold text-zinc-200 underline underline-offset-[6px] decoration-zinc-500 hover:text-white hover:decoration-white transition-colors"
            >
              Let&apos;s talk
            </button>
          </motion.div>

          <motion.div variants={item} className="flex items-stretch justify-center lg:justify-start divide-x divide-white/10">
            {stats.map(({ label, value, suffix }, i) => (
              <div key={label} className={i === 0 ? "pr-5 sm:pr-8" : "px-5 sm:px-8"}>
                <Counter value={value} suffix={suffix} className="block text-2xl sm:text-3xl font-semibold text-white" />
                <span className="block text-[11px] sm:text-sm text-zinc-400 leading-tight max-w-[6rem] sm:max-w-none">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

      </div>

      {/* Quote card over the photo */}
      <div
        style={{ "--qb": "calc(var(--cut) + 9.5rem)" }}
        className="absolute z-20 right-4 left-4 sm:left-auto top-[calc(62svh-7rem)] lg:top-auto lg:bottom-[var(--qb)] lg:right-[5%] xl:right-[7%] flex justify-end"
      >
        <QuoteCard ready={ready} />
      </div>

      {/* Socials + scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={{ bottom: "calc(var(--cut) + 1.25rem)" }}
        className="absolute inset-x-0 px-5 sm:px-8 lg:px-14 flex items-center justify-between z-30"
      >
        <div className="flex gap-2">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-zinc-300 hover:text-zinc-900 hover:bg-white hover:border-white transition-colors duration-300"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
        {/* Stack ticker */}
        <div
          aria-label="Tech stack"
          className="hidden md:block flex-1 lg:flex-none lg:w-[36%] mx-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]"
        >
          <div className="flex w-max animate-marquee [animation-duration:50s]">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1} className="flex items-center shrink-0">
                {stack.map((t) => (
                  <li key={t} className="flex items-center gap-6 pr-6 font-medium text-lg text-zinc-400 whitespace-nowrap">
                    {t}
                    <span className="text-[10px] text-primary-soft">✦</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          onClick={() => scrollTo("#skills")}
          className="hidden sm:flex shrink-0 ml-auto items-center gap-3 mr-20 text-xs tracking-[0.25em] uppercase text-zinc-400 hover:text-white transition-colors"
        >
          Scroll
          <span className="relative w-px h-8 bg-white/25 overflow-hidden">
            <motion.span
              className="absolute left-0 top-0 w-px h-3 bg-white"
              animate={{ y: [-12, 32] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </button>
      </motion.div>
    </section>
  )
}
