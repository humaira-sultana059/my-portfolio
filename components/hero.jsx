"use client"

import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion"
import { ArrowDown, ArrowUpRight, Globe, Smartphone, LayoutDashboard, Layers } from "lucide-react"
import { Counter, EASE, useAppReady, useMediaQuery } from "./motion"
import RibbonWater from "./ribbon-water"
import Earth from "./earth"
import { testimonials } from "./testimonials"

// Rotating ending of "Full Stack Engineer — crafting …"
const crafts = ["web apps", "mobile apps", "AI products", "real-time systems"]

const stats = [
  { label: "Years experience", value: 5, suffix: "+" },
  { label: "Projects shipped", value: 20, suffix: "+" },
  { label: "Technologies", value: 12, suffix: "+" },
]

// What she builds and does, shown in the glass card over the photo
const toTestimonials = () => {
  const el = document.querySelector("#testimonials")
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: 0, duration: 1.6 })
  else el.scrollIntoView({ behavior: "smooth" })
}

/** Quote box: short compliments from CEOs, rotating; click it to jump to the Testimonials section. */
function QuoteCard({ ready }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 8000)
    return () => clearInterval(t)
  }, [])
  const q = testimonials[i]
  return (
    <motion.figure
      initial={{ opacity: 0, y: 30 }}
      animate={ready ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: EASE, delay: 1.2 }}
      onClick={toTestimonials}
      className="group relative w-full sm:max-w-[440px] lg:max-w-[500px] rounded-2xl bg-black/60 md:bg-black/45 md:backdrop-blur-[3px] border border-white/15 hover:border-white/30 transition-colors pl-16 pr-5 py-4 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)] text-left cursor-pointer"
    >
      {/* quotation mark badge */}
      <span aria-hidden className="absolute top-4 left-4 w-9 h-9 rounded-full bg-rose flex items-center justify-center shadow-lg shadow-black/30">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M9.6 6C6.5 7.3 4.5 10 4.5 13.4V18h6v-6H7.6c.2-2 1.4-3.6 3.2-4.4L9.6 6Zm9 0c-3.1 1.3-5.1 4-5.1 7.4V18h6v-6h-2.9c.2-2 1.4-3.6 3.2-4.4L18.6 6Z" />
        </svg>
      </span>
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45 }}
        >
          <blockquote className="min-h-[3.4rem] sm:min-h-[2.8rem] text-[13px] sm:text-sm leading-snug text-white">&ldquo;{q.card}&rdquo;</blockquote>
          <p className="mt-2.5 pr-12 text-xs text-zinc-300">
            <span className="font-semibold text-white">{q.name}</span> · {q.role}, {q.company}
          </p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-2 flex items-center justify-between gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation()
            toTestimonials()
          }}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#f0b98a] hover:text-white transition-colors"
        >
          Read testimonials
          <ArrowDown size={13} className="transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>
        <span className="flex gap-1.5">
          {testimonials.map((t, k) => (
            <button
              key={t.name}
              onClick={(e) => {
                e.stopPropagation()
                setI(k)
              }}
              aria-label={`Testimonial ${k + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-5 bg-primary-soft" : "w-1.5 bg-white/35 hover:bg-white/60"}`}
            />
          ))}
        </span>
      </div>
    </motion.figure>
  )
}


// letter spacing of the name
const NAME_TRACK = "-0.02em"

/**
 * "Humaira" in DM Sans: dark-gray fill with a light gloss, a very thin brown → red → light-gray
 * border and a dark shadow outside. The effect is pre-rendered once into an image (public/name/name.webp)
 * so the browser doesn't redraw it while you scroll; it's placed in em over the real text, which
 * stays underneath (transparent) for layout and screen readers.
 */
const NAME_IMG = { src: "/name/name.webp", left: -0.2, top: -0.2, width: 4.4875 }

function NameWord() {
  return (
    <span className="relative inline-block" aria-label="Humaira">
      <span aria-hidden className="relative text-transparent" style={{ paddingRight: "0.1em", marginRight: "-0.1em" }}>
        Humaira
        <img
          src={NAME_IMG.src}
          alt=""
          draggable={false}
          fetchPriority="high"
          className="absolute max-w-none h-auto pointer-events-none select-none"
          style={{ left: `${NAME_IMG.left}em`, top: `${NAME_IMG.top}em`, width: `${NAME_IMG.width}em` }}
        />
      </span>
    </span>
  )
}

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

// the portrait's box (same size and place as the photo)
const PORTRAIT_BOX =
  "absolute pointer-events-none select-none aspect-[386/713] left-1/2 -translate-x-1/2 top-20 h-[calc(62svh-4rem)] lg:left-auto lg:translate-x-0 lg:top-auto lg:right-[10%] xl:right-[14%] lg:bottom-0 lg:h-[calc(min(82svh,800px)+var(--cut)*0.8)]"

// What she builds: square cards in a row like play cards above the quote box (front one in the middle).
const BUILDS = [
  { icon: Globe, title: "Websites", sub: "Next.js · React" },
  { icon: Smartphone, title: "Mobile Apps", sub: "Android & iOS" },
  { icon: LayoutDashboard, title: "Dashboards", sub: "Admin & analytics" },
  { icon: Layers, title: "SaaS Products", sub: "Multi-business platforms" },
]

// Where each card sits, by its place in the hand (0 = front centre). x/y are % of the card's size.
const DECK_SLOTS = [
  { x: "0%", y: "0%", rotate: 0, scale: 1, zIndex: 4, opacity: 1, visibility: "visible" }, // front, centre
  { x: "84%", y: "0%", rotate: 0, scale: 0.88, zIndex: 3, opacity: 1, visibility: "visible" }, // behind, right
  { x: "0%", y: "0%", rotate: 0, scale: 0.8, zIndex: 1, opacity: 0, transitionEnd: { visibility: "hidden" } }, // waiting, hidden behind the front
  { x: "-84%", y: "0%", rotate: 0, scale: 0.88, zIndex: 3, opacity: 1, visibility: "visible" }, // behind, left
]

/** The cards as a fanned hand: the front card in the middle, the others one after another behind
 *  it to the left and right. Every few seconds the next card comes to the front (click to pick). */
function BuildDeck({ ready }) {
  const [front, setFront] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (!ready || paused) return
    const t = setInterval(() => setFront((f) => (f + 1) % BUILDS.length), 3200)
    return () => clearInterval(t)
  }, [ready, paused])

  return (
    <motion.div
      aria-label="What I build"
      initial={{ opacity: 0, y: 30 }}
      animate={ready ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: EASE, delay: 1.3 }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-5 lg:mb-7 w-[70px] h-[70px] lg:w-[118px] lg:h-[118px]"
    >
      {BUILDS.map(({ icon: Icon, title, sub }, i) => {
        const slot = DECK_SLOTS[(i - front + BUILDS.length) % BUILDS.length]
        return (
          <motion.button
            key={title}
            type="button"
            onClick={() => setFront(i)}
            aria-label={title}
            initial={false}
            animate={slot}
            transition={{ type: "spring", stiffness: 170, damping: 22 }}
            style={{ zIndex: slot.zIndex }}
            className="absolute inset-0"
          >
            <span
              className="build-card relative flex flex-col items-center justify-center text-center gap-1 lg:gap-2 rounded-md lg:rounded-lg p-1.5 lg:p-3 w-full h-full"
              style={{ animationDelay: `${-i * 1.3}s` }}
            >
              <Icon className="shrink-0 w-5 h-5 lg:w-8 lg:h-8" stroke="url(#build-icon-grad)" strokeWidth={1.75} />
              <span className="leading-tight" style={{ textShadow: "0 1px 2px rgba(0,0,0,0.95), 0 2px 8px rgba(0,0,0,0.8)" }}>
                <span className="block text-[9px] lg:text-sm font-semibold text-[#f2be8c] whitespace-nowrap">{title}</span>
                <span className="hidden lg:block mt-0.5 text-[10px] leading-snug text-zinc-100">{sub}</span>
              </span>
            </span>
          </motion.button>
        )
      })}
      {/* one brown → red gradient shared by all card icons (user space so straight lines still paint) */}
      <svg width="0" height="0" className="absolute" aria-hidden>
        <linearGradient id="build-icon-grad" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
          <stop offset="0" stopColor="#d9a066" />
          <stop offset="0.55" stopColor="#e3204f" />
          <stop offset="1" stopColor="#9b1035" />
        </linearGradient>
      </svg>
    </motion.div>
  )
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


  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const isDesktop = useMediaQuery("(min-width: 1024px)")
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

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
      className="relative z-0 overflow-clip bg-[#060607] text-white flex flex-col justify-center px-5 sm:px-8 lg:px-14 pt-[calc(62svh+5rem)] sm:pt-[calc(62svh+4rem)] lg:pt-28"
    >
      {/* Background: dark black; where a navbar drop lands, a soft swirl flows out */}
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

      {/* Big, slowly spinning network globe behind the portrait */}
      <div aria-hidden className={`${PORTRAIT_BOX} z-[4]`}>
        <Earth ready={ready} className="absolute left-1/2 top-[44%] lg:top-[46%] -translate-x-1/2 -translate-y-1/2 aspect-square w-[175%] lg:w-[215%]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        {/* Copy */}
        <motion.div
          style={isDesktop ? { y: contentY, opacity: contentOpacity } : undefined}
          variants={container}
          initial="hidden"
          animate={state}
          className="text-center lg:text-left lg:max-w-[560px]"
        >
          {/* Intro copy */}
          <div className="relative">
            <h1 className={`${NAME_SIZE} tracking-tight mb-6`}>
              <span className="block overflow-y-clip overflow-x-visible whitespace-nowrap pb-[0.08em]">
                <motion.span variants={rise} className="inline-block font-bold" style={{ fontFamily: "var(--font-name)", letterSpacing: NAME_TRACK }}>
                  <NameWord />
                </motion.span>
              </span>
            </h1>

            <motion.p variants={item} className="flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2 text-base sm:text-xl text-zinc-100 mb-4">
              <span className="hidden sm:inline-block w-10 h-px bg-zinc-500 self-center" />
              Full Stack Engineer, crafting <RotatingWord words={crafts} />
            </motion.p>

            <motion.p variants={item} className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-9">
              Software Engineer at Async Software. Five years of shipping production web &amp; mobile apps with React, Next.js, React Native and Node.js —
              real-time, multi-role and AI-driven products, built with care.
            </motion.p>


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

      {/* Quote card over the photo, with the "what I build" cards on top of it */}
      <div
        style={{ "--qb": "calc(var(--cut) + 6rem)" }}
        className="absolute z-20 right-4 left-4 sm:left-auto top-[calc(62svh-5rem)] lg:top-auto lg:bottom-[var(--qb)] lg:right-[9%] xl:right-[12%] flex justify-end"
      >
        <div className="relative w-full sm:max-w-[440px] lg:max-w-[500px]">
          <BuildDeck ready={ready} />
          <QuoteCard ready={ready} />
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={{ bottom: "calc(var(--cut) + 1.25rem)" }}
        className="absolute inset-x-0 px-5 sm:px-8 lg:px-14 flex items-center justify-between z-30"
      >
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
