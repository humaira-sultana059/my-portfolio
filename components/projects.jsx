"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink, Expand, ImageIcon, Lock, X, ZoomIn } from "lucide-react"
import { projects } from "./constant.jsx"
import FlowLines from "./flow-lines"
import { EASE, Eyebrow, Reveal, Section, SplitWords, useMediaQuery } from "./motion"

const pad = (n) => String(n).padStart(2, "0")
const splitTitle = (title) => {
  const [name, ...rest] = title.split(" - ")
  return { name: name.trim(), sub: rest.join(" - ").trim() }
}
const imagesOf = (p) => (p.gallery?.length ? p.gallery : [p.image || "/placeholder.svg"])
const hasLink = (p) => p.link && p.link !== "#"

const N = projects.length
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

// Each project gets its own room tone (all within the brown / deep-gray family)

/* -------------------------------------------------------------------------- */
/*                         Desktop: pinned "showcase room"                     */
/* -------------------------------------------------------------------------- */

function Story({ project, index, onOpen, onImage }) {
  const { name, sub } = splitTitle(project.title)
  return (
    <motion.div
      key={project.title}
      initial="hidden"
      animate="show"
      exit="exit"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.06 } },
        exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
      }}
    >
      {[
        <p key="cat" className="text-xs uppercase tracking-[0.3em] text-primary-soft mb-4">
          {project.category}
        </p>,
        <h3 key="name" className="text-5xl lg:text-7xl font-bold tracking-tight leading-[0.95] mb-2">
          {name}
          <span className="text-primary-soft">.</span>
        </h3>,
        sub && (
          <p key="sub" className="font-medium text-2xl lg:text-3xl text-zinc-300 mb-6">
            {sub}
          </p>
        ),
        <p key="desc" className="text-zinc-400 leading-relaxed line-clamp-4 max-w-md mb-6">
          {project.description}
        </p>,
        <div key="tech" className="flex flex-wrap gap-2 mb-9 max-w-md">
          {project.technologies.map((t) => (
            <span key={t} className="px-3 py-1 rounded-full border border-white/15 text-xs text-zinc-300">
              {t}
            </span>
          ))}
        </div>,
        <div key="cta" className="flex flex-wrap gap-3">
          <button onClick={(e) => onOpen(index, { x: e.clientX, y: e.clientY })} className="btn btn-primary group">
            Case study
            <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45" />
          </button>
          {hasLink(project) ? (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
              <ExternalLink size={15} /> Live site
            </a>
          ) : (
            <button onClick={() => onImage(project, 0)} className="btn btn-outline-light">
              <ImageIcon size={15} /> View images
            </button>
          )}
        </div>,
      ]
        .filter(Boolean)
        .map((node) => (
          <motion.div
            key={node.key}
            variants={{
              hidden: { opacity: 0, y: 28 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
              exit: { opacity: 0, y: -18, transition: { duration: 0.25 } },
            }}
          >
            {node}
          </motion.div>
        ))}
    </motion.div>
  )
}

/**
 * A project shown as just its image, floating and leaning gently towards the pointer:
 *  - "web":    the first screenshot, top-aligned, with rounded corners
 *  - "mobile": the first three screens side by side, the middle one raised
 *  - "mockup": a device mockup on a transparent background, shown as-is
 */
function ProjectCard({ project, onClick }) {
  const fine = useMediaQuery("(pointer: fine)")
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 140, damping: 18 })
  const rotateY = useSpring(ry, { stiffness: 140, damping: 18 })

  const onMove = (e) => {
    if (!fine) return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12)
    rx.set((0.5 - (e.clientY - r.top) / r.height) * 8)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div style={{ perspective: 1400 }} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div onClick={onClick} style={{ rotateX, rotateY }} className="relative aspect-[16/11] cursor-zoom-in">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full"
        >
          {project.kind === "mobile" ? (
            <div className="w-full h-full flex items-center justify-center gap-[4%]">
              {imagesOf(project)
                .slice(0, 3)
                .map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={i === 1 ? `${project.title} screenshot` : ""}
                    draggable={false}
                    className={`h-[86%] w-auto min-w-0 max-w-[31%] object-contain rounded-[1.4rem] select-none ring-1 ring-white/10 shadow-[0_30px_50px_-15px_rgba(0,0,0,0.7)] ${
                      i === 1 ? "h-[96%] z-10" : "opacity-90"
                    }`}
                  />
                ))}
            </div>
          ) : project.kind === "web" ? (
            // whole screenshot at its own shape (never cropped), centred in the card area
            <div className="w-full h-full flex items-center justify-center">
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                draggable={false}
                className="block max-w-full max-h-full w-auto h-auto rounded-2xl select-none ring-1 ring-white/10 shadow-[0_40px_60px_-20px_rgba(0,0,0,0.7)]"
              />
            </div>
          ) : (
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              draggable={false}
              className="w-full h-full object-contain select-none drop-shadow-[0_40px_40px_rgba(0,0,0,0.5)]"
            />
          )}
        </motion.div>
      </motion.div>
    </div>
  )
}

function ShowcaseRoom({ onOpen, onImage }) {
  const pinRef = useRef(null)
  const [current, setCurrent] = useState(0)


  // Inside: progress through the projects
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] })
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  useMotionValueEvent(scrollYProgress, "change", (p) => setCurrent(clamp(Math.floor(p * N), 0, N - 1)))

  const jumpTo = (i) => {
    const el = pinRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const y = top + ((i + 0.5) / N) * (el.offsetHeight - window.innerHeight)
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 })
    else window.scrollTo({ top: y, behavior: "smooth" })
  }

  const project = projects[current]
  const { name } = splitTitle(project.title)

  return (
    <div ref={pinRef} className="relative" style={{ height: `${N * 100 + 40}svh` }}>
      <motion.div
        className="sticky top-0 h-[100svh] overflow-hidden text-white"
      >
        <FlowLines tone="dark" strength={0.8} />

        {/* Giant drifting outline name at the back of the room */}
        <AnimatePresence mode="wait">
          <motion.div
            key={name}
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-x-0 bottom-[6%] overflow-hidden pointer-events-none select-none"
          >
            <div className="flex w-max animate-marquee [animation-duration:60s]">
              {[0, 1].map((k) => (
                <span key={k} className="pr-16 text-[18vw] leading-none font-bold tracking-tighter text-outline whitespace-nowrap">
                  {name} · {name} ·
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="relative h-full mx-auto max-w-[1600px] pl-14 pr-52 grid grid-cols-[0.85fr_1.15fr] gap-14 items-center">
          {/* Story */}
          <div>
            <div className="flex items-center gap-4 mb-10 font-mono text-sm text-zinc-500">
              <span className="text-white text-lg">{pad(current + 1)}</span>
              <span className="relative w-24 h-px bg-white/15 overflow-hidden">
                <motion.span style={{ scaleX: bar }} className="absolute inset-0 bg-white origin-left" />
              </span>
              <span>{pad(N)}</span>
            </div>
            <AnimatePresence mode="wait">
              <Story key={project.title} project={project} index={current} onOpen={onOpen} onImage={onImage} />
            </AnimatePresence>
          </div>

          {/* Visual: the current project's card, with the next ones stacked behind */}
          <div className="relative">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 140, rotateX: 28, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                exit={{ opacity: 0, y: -80, rotateX: -18, scale: 0.94 }}
                transition={{ duration: 0.85, ease: EASE }}
                style={{ transformPerspective: 1400 }}
                className="relative"
              >
                <ProjectCard project={project} onClick={(e) => onOpen(current, { x: e.clientX, y: e.clientY })} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Side index */}
        <nav aria-label="Projects" className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-end gap-3">
          {projects.map((p, i) => (
            <button
              key={p.title}
              onClick={() => jumpTo(i)}
              aria-label={`Go to ${splitTitle(p.title).name}`}
              aria-current={i === current}
              className="group flex items-center gap-3"
            >
              <span
                className={`text-xs transition-all duration-300 ${
                  i === current ? "text-white opacity-100" : "text-zinc-500 opacity-0 group-hover:opacity-100"
                }`}
              >
                {splitTitle(p.title).name}
              </span>
              <span
                className={`block h-px transition-all duration-500 ${i === current ? "w-10 bg-white" : "w-5 bg-white/30 group-hover:bg-white/70"}`}
              />
            </button>
          ))}
        </nav>
      </motion.div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                         Phones: simple stacked cards                        */
/* -------------------------------------------------------------------------- */

function MobileList({ onOpen, onImage }) {
  // Phones: the section pins while you scroll down normally; each stretch of vertical scroll
  // slides the next project in from the right, one project on screen at a time (like desktop).
  const pinRef = useRef(null)
  const [current, setCurrent] = useState(0)
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] })
  useMotionValueEvent(scrollYProgress, "change", (p) => setCurrent(clamp(Math.floor(p * N), 0, N - 1)))

  const jumpTo = (i) => {
    const el = pinRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const y = top + ((i + 0.5) / N) * (el.offsetHeight - window.innerHeight)
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1 })
    else window.scrollTo({ top: y, behavior: "smooth" })
  }

  return (
    <div ref={pinRef} className="relative" style={{ height: `${N * 100}svh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div
          className="flex h-full"
          style={{ width: `${N * 100}vw` }}
          animate={{ x: `${-current * 100}vw` }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          {projects.map((project, i) => {
            const { name, sub } = splitTitle(project.title)
            const active = i === current
            return (
              <article key={project.title} className="w-screen h-full shrink-0 px-5 pt-24 pb-16 flex flex-col justify-center">
                <motion.div
                  initial={false}
                  animate={{ opacity: active ? 1 : 0.25, scale: active ? 1 : 0.92 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <p className="font-mono text-sm text-zinc-500 mb-2">
                    {pad(i + 1)} / {pad(N)}
                  </p>
                  <div className="pt-3 pb-1">
                    <ProjectCard project={project} onClick={(e) => onOpen(i, { x: e.clientX, y: e.clientY })} />
                  </div>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-primary-soft">{project.category}</p>
                  <h3 className="mt-2 text-3xl font-bold tracking-tight">{name}</h3>
                  {sub && <p className="font-medium text-lg text-zinc-300">{sub}</p>}
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed line-clamp-3">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button onClick={(e) => onOpen(i, { x: e.clientX, y: e.clientY })} className="btn btn-primary btn-sm">
                      Case study <ArrowUpRight size={15} />
                    </button>
                    <button onClick={() => onImage(project, 0)} className="btn btn-outline-light btn-sm">
                      <ImageIcon size={14} /> Images
                    </button>
                  </div>
                </motion.div>
              </article>
            )
          })}
        </motion.div>

        {/* position dots */}
        <div className="absolute inset-x-0 bottom-6 px-5 flex items-center gap-4">
          <div className="flex gap-2">
            {projects.map((p, i) => (
              <button
                key={p.title}
                onClick={() => jumpTo(i)}
                aria-label={`Go to project ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-primary-soft" : "w-1.5 bg-white/30"}`}
              />
            ))}
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">Scroll ↓</span>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                         Full-screen project details                        */
/* -------------------------------------------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}
const D = ({ children, className = "" }) => (
  <motion.div className={className} variants={fadeUp}>
    {children}
  </motion.div>
)

function ProjectDetail({ index, origin, onClose, onNav, onImage, lightboxOpen }) {
  const project = projects[index]
  const { name, sub } = splitTitle(project.title)
  const images = imagesOf(project)
  const next = splitTitle(projects[(index + 1) % projects.length].title).name
  const [shot, setShot] = useState(0)
  const scroller = useRef(null)
  const closeRef = useRef(null)

  const radius = typeof window === "undefined" ? 2400 : Math.hypot(window.innerWidth, window.innerHeight)
  const at = `at ${origin.x}px ${origin.y}px`

  useEffect(() => {
    setShot(0)
    scroller.current?.scrollTo({ top: 0, behavior: "smooth" })
  }, [index])

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxOpen) return
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowRight") onNav(1)
      else if (e.key === "ArrowLeft") onNav(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [lightboxOpen, onClose, onNav])

  return (
    <motion.div
      ref={scroller}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      data-lenis-prevent
      initial={{ clipPath: `circle(0px ${at})` }}
      animate={{ clipPath: `circle(${radius}px ${at})` }}
      exit={{ clipPath: `circle(0px ${at})` }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[80] bg-surface-dark text-white overflow-y-auto overscroll-contain"
    >
      <FlowLines tone="dark" strength={0.7} />

      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-surface-dark/80 backdrop-blur-xl border-b border-white/10">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm min-w-0">
            <span className="font-mono text-primary">{pad(index + 1)}</span>
            <span className="text-zinc-600">/</span>
            <span className="font-mono text-zinc-500">{pad(projects.length)}</span>
            <span className="hidden sm:inline ml-4 text-zinc-400 truncate">{name}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNav(-1)}
              aria-label="Previous project"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-zinc-900 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => onNav(1)}
              aria-label="Next project"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-zinc-900 transition-colors"
            >
              <ArrowRight size={18} />
            </button>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close project details"
              className="group ml-2 w-11 h-11 rounded-full border border-white/80 flex items-center justify-center hover:bg-white hover:text-zinc-900 transition-colors"
            >
              <X size={18} className="transition-transform duration-300 group-hover:rotate-90" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}
          className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 py-10 sm:py-16 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16"
        >
          {/* Story */}
          <div className="order-2 lg:order-1">
            <D className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-full bg-primary/15 text-primary-soft text-xs font-semibold">
                {project.category}
              </span>
              {project.role && (
                <span className="px-3 py-1.5 rounded-full bg-white/10 text-zinc-300 text-xs font-medium">
                  {project.role}
                </span>
              )}
            </D>
            <D>
              <h2 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[0.95]">
                {name}
                <span className="text-primary">.</span>
              </h2>
            </D>
            {sub && (
              <D>
                <p className="mt-3 text-xl sm:text-2xl text-zinc-400">{sub}</p>
              </D>
            )}
            <D>
              <p className="mt-8 text-base sm:text-lg leading-relaxed text-zinc-300">{project.description}</p>
            </D>

            {project.impact && (
              <D className="mt-8 rounded-[2rem] bg-primary p-6 sm:p-7">
                <p className="text-xs uppercase tracking-[0.25em] text-white/70 mb-2">Impact</p>
                <p className="text-lg font-semibold leading-snug">{project.impact}</p>
              </D>
            )}

            {project.features?.length > 0 && (
              <D className="mt-10">
                <h3 className="text-xs uppercase tracking-[0.25em] text-zinc-500 mb-4">Key features</h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3 rounded-2xl bg-white/5 border border-white/10 p-4 text-sm text-zinc-300">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                        <Check size={14} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </D>
            )}

            <D className="mt-10">
              <h3 className="text-xs uppercase tracking-[0.25em] text-zinc-500 mb-4">Built with</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span key={t} className="px-4 py-2 rounded-full bg-white text-zinc-900 text-sm font-semibold">
                    {t}
                  </span>
                ))}
              </div>
            </D>

            <D className="mt-10 flex flex-wrap gap-3">
              {hasLink(project) ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary group">
                  Visit live site
                  <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-zinc-400">
                  <Lock size={16} /> Private / client project
                </span>
              )}
              <button
                onClick={() => onImage(project, shot)}
                className="btn btn-outline-light"
              >
                <Expand size={16} /> View image{images.length > 1 ? "s" : ""}
              </button>
            </D>

            <D className="mt-14 pt-8 border-t border-white/10">
              <button onClick={() => onNav(1)} className="group text-left w-full">
                <span className="text-xs uppercase tracking-[0.25em] text-zinc-500">Next project</span>
                <span className="mt-2 flex items-center justify-between gap-4">
                  <span className="text-3xl sm:text-5xl font-bold tracking-tight group-hover:text-primary transition-colors">
                    {next}
                  </span>
                  <span className="shrink-0 w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-zinc-900 transition-colors">
                    <ArrowRight size={22} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </button>
            </D>
          </div>

          {/* Visual */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-28 self-start">
            <D>
              <button
                onClick={() => onImage(project, shot)}
                aria-label="Open image full screen"
                className="group relative block w-full aspect-[4/3] cursor-zoom-in"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={images[shot]}
                    src={images[shot]}
                    alt={`${name} screenshot ${shot + 1}`}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="absolute inset-0 w-full h-full object-contain object-top rounded-2xl drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
                  />
                </AnimatePresence>
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 text-white text-xs font-semibold opacity-80 group-hover:opacity-100 group-hover:bg-white hover:text-zinc-900 transition-all">
                  <ZoomIn size={14} /> Click to expand
                </span>
              </button>
            </D>

            {images.length > 1 && (
              <D className="mt-4 flex flex-wrap gap-3">
                {images.map((src, k) => (
                  <button
                    key={src}
                    onClick={() => setShot(k)}
                    aria-label={`Show screenshot ${k + 1}`}
                    className={`w-20 h-16 sm:w-24 sm:h-20 rounded-xl overflow-hidden transition-all ${
                      k === shot ? "ring-4 ring-primary" : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </D>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                         Separate full-screen image view                    */
/* -------------------------------------------------------------------------- */

function Lightbox({ project, index, onClose, onIndex }) {
  const images = imagesOf(project)
  const src = images[index]
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState("50% 50%")

  useEffect(() => setZoom(false), [index])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowRight" && images.length > 1) onIndex((index + 1) % images.length)
      else if (e.key === "ArrowLeft" && images.length > 1) onIndex((index - 1 + images.length) % images.length)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, images.length, onClose, onIndex])

  const pointTo = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} image viewer`}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-md flex flex-col"
    >
      <div className="flex items-center justify-between gap-4 px-5 sm:px-8 h-20 shrink-0" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm text-zinc-300 truncate">
          {project.title}
          {images.length > 1 && <span className="ml-3 font-mono text-primary">{index + 1}/{images.length}</span>}
        </p>
        <div className="flex items-center gap-2">
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open original image in a new tab"
            className="w-11 h-11 rounded-full border border-white/15 text-white flex items-center justify-center hover:bg-white hover:text-zinc-900 transition-colors"
          >
            <ExternalLink size={17} />
          </a>
          <button
            onClick={onClose}
            aria-label="Close image viewer"
            className="group w-11 h-11 rounded-full border border-white/80 text-white flex items-center justify-center hover:bg-white hover:text-zinc-900 transition-colors"
          >
            <X size={18} className="transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center px-4 sm:px-20 pb-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={src}
            src={src}
            alt={`${project.title} screenshot`}
            initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
            animate={{ opacity: 1, scale: zoom ? 2.2 : 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ transformOrigin: origin }}
            onClick={(e) => {
              e.stopPropagation()
              pointTo(e)
              setZoom((z) => !z)
            }}
            onMouseMove={(e) => zoom && pointTo(e)}
            className={`max-w-full max-h-full object-contain rounded-2xl select-none ${
              zoom ? "cursor-zoom-out" : "cursor-zoom-in"
            }`}
            draggable={false}
          />
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onIndex((index - 1 + images.length) % images.length)
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-zinc-900 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onIndex((index + 1) % images.length)
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-zinc-900 transition-colors"
            >
              <ArrowRight size={20} />
            </button>
          </>
        )}
      </div>

      <p className="text-center text-xs text-zinc-500 pb-5 shrink-0">
        Click the image to {zoom ? "zoom out" : "zoom in"} · Esc to close
      </p>
    </motion.div>
  )
}


/* -------------------------------------------------------------------------- */
/*                                   Section                                  */
/* -------------------------------------------------------------------------- */

export default function Projects() {
  const [detail, setDetail] = useState(null) // { index, origin: { x, y } }
  const [lightbox, setLightbox] = useState(null) // { project, index }
  const [mounted, setMounted] = useState(false)
  const desktop = useMediaQuery("(min-width: 768px)")

  useEffect(() => setMounted(true), [])

  // Freeze the page behind any open overlay
  const overlayOpen = detail !== null || lightbox !== null
  useEffect(() => {
    if (!overlayOpen) return
    window.__lenis?.stop()
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    return () => {
      document.documentElement.style.overflow = prev
      window.__lenis?.start()
    }
  }, [overlayOpen])

  const open = useCallback((index, origin) => setDetail({ index, origin }), [])
  const close = useCallback(() => setDetail(null), [])
  const nav = useCallback((dir) => setDetail((d) => d && { ...d, index: (d.index + dir + N) % N }), [])
  const showImage = useCallback((project, index = 0) => setLightbox({ project, index }), [])
  const closeImage = useCallback(() => setLightbox(null), [])
  const setImageIndex = useCallback((index) => setLightbox((l) => l && { ...l, index }), [])

  return (
    <Section id="projects" tone="dark" shape="valley">
      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 mb-10">
        <Eyebrow index="02">Work</Eyebrow>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            <SplitWords text="Selected projects" highlight={["projects"]} />
          </h2>
          <p className="text-zinc-400 max-w-xs text-sm sm:text-base">
            Step inside — scroll through the room to meet each project.
          </p>
        </div>
      </div>

      {desktop ? <ShowcaseRoom onOpen={open} onImage={showImage} /> : <MobileList onOpen={open} onImage={showImage} />}

      {mounted &&
        createPortal(
          <>
            <AnimatePresence>
              {detail && (
                <ProjectDetail
                  key="detail"
                  index={detail.index}
                  origin={detail.origin}
                  onClose={close}
                  onNav={nav}
                  onImage={showImage}
                  lightboxOpen={lightbox !== null}
                />
              )}
            </AnimatePresence>
            <AnimatePresence>
              {lightbox && (
                <Lightbox
                  key="lightbox"
                  project={lightbox.project}
                  index={lightbox.index}
                  onClose={closeImage}
                  onIndex={setImageIndex}
                />
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </Section>
  )
}
