"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Layers, Bot, ServerCog, Paintbrush2, Rocket, ArrowRight } from "lucide-react"
import { EASE, Eyebrow, Reveal, Section, SplitWords, Stagger, StaggerItem } from "./motion"

const techStack = [
  { name: "JavaScript", img: "/icons/javascript.webp", category: "Language", ring: 0 },
  { name: "TypeScript", img: "/icons/typescript.webp", category: "Language", ring: 0 },
  { name: "React JS", img: "/icons/react.webp", category: "Frontend", ring: 0 },
  { name: "Next JS", img: "/icons/nextjs.webp", category: "Frontend", ring: 1, solid: true }, // light-grey PNG → render black
  { name: "React Native", img: "/icons/react.webp", category: "Mobile", ring: 1 },
  { name: "Tailwind CSS", img: "/icons/tailwind.webp", category: "Styling", ring: 1 },
  { name: "Node JS", img: "/icons/nodejs.webp", category: "Backend", ring: 1 },
  { name: "MongoDB", img: "/icons/mongodb.webp", category: "Database", ring: 2 },
  { name: "AWS", img: "/icons/aws.webp", category: "Cloud", ring: 2 },
  { name: "Docker", img: "/icons/docker.webp", category: "DevOps", ring: 2 },
  { name: "Firebase", img: "/icons/firebase.webp", category: "Backend", ring: 2 },
  { name: "GitHub", img: "/icons/git.webp", category: "DevOps", ring: 2 },
]

const filters = [
  { label: "All", match: () => true },
  { label: "Frontend", match: (t) => ["Frontend", "Styling"].includes(t.category) },
  { label: "Mobile", match: (t) => t.category === "Mobile" },
  { label: "Backend", match: (t) => ["Backend", "Database"].includes(t.category) },
  { label: "Cloud & DevOps", match: (t) => ["Cloud", "DevOps"].includes(t.category) },
  { label: "Languages", match: (t) => t.category === "Language" },
]

// Ring geometry: inset of the ring box (%), spin duration, direction
const rings = [
  { inset: "30%", dur: "26s", reverse: false },
  { inset: "16.5%", dur: "38s", reverse: true },
  { inset: "3%", dur: "54s", reverse: false },
]

const expertise = [
  {
    title: "Full Stack Architecture",
    icon: Layers,
    span: "lg:col-span-3",
    desc: "Designing and developing scalable web and mobile applications with strong focus on performance, maintainability, and security.",
  },
  {
    title: "AI & Automation",
    icon: Bot,
    span: "lg:col-span-3",
    desc: "Building AI-powered products using OpenAI APIs, intelligent chatbots, workflow automation, and data-driven user experiences.",
  },
  {
    title: "System Architecture & APIs",
    icon: ServerCog,
    span: "lg:col-span-2",
    desc: "Creating robust backend systems, REST APIs, authentication flows, payment gateways, and real-time communication solutions.",
  },
  {
    title: "Product & UI/UX Design",
    icon: Paintbrush2,
    span: "lg:col-span-2",
    desc: "Transforming business ideas into intuitive digital products through modern UI/UX design, prototyping, and AI-assisted creative workflows.",
  },
  {
    title: "Deployment & DevOps",
    icon: Rocket,
    span: "sm:col-span-2 lg:col-span-2",
    desc: "Delivering production-ready apps through Git workflows, cloud infrastructure, CI/CD pipelines, and agile collaboration.",
  },
]

/* -------------------------------------------------------------------------- */
/*                               Solar system                                 */
/* -------------------------------------------------------------------------- */

function SolarSystem({ isActive, focus, setFocus }) {
  const [paused, setPaused] = useState(false)

  return (
    <div
      className={`relative w-full max-w-[560px] aspect-square mx-auto ${paused ? "orbit-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false)
        setFocus(null)
      }}
    >
      {/* Sun */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: EASE }}
        className="absolute inset-[37%] rounded-full flex flex-col items-center justify-center text-white text-center shadow-[0_20px_60px_-10px_rgba(160,96,47,0.7)]"
        style={{ background: "radial-gradient(circle at 32% 28%, #fff4e6 0%, #d6a06a 22%, #a0602f 55%, #3b2414 100%)" }}
      >
        <span className="absolute -inset-3 rounded-full border border-primary/30 animate-ping [animation-duration:3s]" />
        <span className="text-2xl sm:text-4xl font-bold leading-none">12+</span>
        <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.2em] text-white/80 mt-1">Tech</span>
      </motion.div>

      {rings.map((ring, r) => {
        const items = techStack.filter((t) => t.ring === r)
        return (
          <motion.div
            key={r}
            initial={{ scale: 0.6, opacity: 0, rotate: -40 }}
            whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.15 + r * 0.15 }}
            className="absolute"
            style={{ inset: ring.inset }}
          >
            <div
              className="orbit-spin absolute inset-0 rounded-full border border-dashed border-zinc-300"
              style={{ "--dur": ring.dur, animationDirection: ring.reverse ? "reverse" : "normal" }}
            >
              {items.map((t, i) => {
                const angle = (i / items.length) * Math.PI * 2 + r * 0.6
                const active = isActive(t)
                const focused = focus === t.name
                return (
                  <div
                    key={t.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    // rounded so server and browser render identical values (avoids hydration warnings)
                    style={{ left: `${(50 + 50 * Math.cos(angle)).toFixed(3)}%`, top: `${(50 + 50 * Math.sin(angle)).toFixed(3)}%` }}
                  >
                    <div
                      className="orbit-counter"
                      style={{ "--dur": ring.dur, animationDirection: ring.reverse ? "normal" : "reverse" }}
                    >
                      <motion.button
                        type="button"
                        aria-label={t.name}
                        onMouseEnter={() => setFocus(t.name)}
                        onFocus={() => setFocus(t.name)}
                        animate={{
                          scale: focused ? 1.3 : active ? 1 : 0.72,
                          opacity: active ? 1 : 0.3,
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        // grayscale only on dimmed icons (a filter on every spinning icon costs repaints)
                        className={`group relative w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white border flex items-center justify-center shadow-lg transition-[color,border-color,filter] duration-300 ${active ? "" : "grayscale"} ${
                          focused ? "border-primary shadow-primary/40" : "border-zinc-200 shadow-zinc-900/10"
                        }`}
                      >
                        <img src={t.img} alt="" className={`w-6 h-6 sm:w-7 sm:h-7 object-contain ${t.solid ? "brightness-0" : ""}`} />
                        <span
                          className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-zinc-900 text-white text-[11px] font-medium transition-opacity ${
                            focused ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          {t.name}
                        </span>
                      </motion.button>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                         Spotlight expertise card                            */
/* -------------------------------------------------------------------------- */

function SpotlightCard({ item, i }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
  }
  return (
    <motion.div
      onMouseMove={onMove}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative h-full rounded-[2rem] bg-white border border-zinc-200 p-7 overflow-hidden"
    >
      {/* cursor spotlight */}
      <span
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(160,96,47,0.14), transparent 45%)" }}
      />
      {/* glowing border following the cursor */}
      <span
        className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          padding: 1,
          background: "radial-gradient(260px circle at var(--mx) var(--my), rgba(160,96,47,0.8), transparent 60%)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="relative">
        <div className="flex items-start justify-between mb-10">
          <span
            className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-[0_10px_24px_-6px_rgba(160,96,47,0.6)] transition-transform duration-500 group-hover:rotate-[360deg]"
            style={{ background: "radial-gradient(circle at 32% 28%, #f1c89a 0%, #a0602f 50%, #3b2414 100%)" }}
          >
            <item.icon size={22} />
          </span>
          <span className="font-mono text-sm text-zinc-400">0{i + 1}</span>
        </div>
        <h3 className="text-xl font-bold mb-3 text-zinc-900">{item.title}</h3>
        <p className="text-sm leading-relaxed text-zinc-600">{item.desc}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          Let&apos;s talk <ArrowRight size={14} />
        </span>
      </div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/*                                  Section                                   */
/* -------------------------------------------------------------------------- */

export default function Skills() {
  const [filter, setFilter] = useState(filters[0])
  const [focus, setFocus] = useState(null)
  const visible = techStack.filter(filter.match)

  return (
    <Section id="skills" tone="light" shape="rise">
      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-10 items-center">
          {/* Left — copy, filters, list */}
          <div>
            <Eyebrow index="01" tone="light">
              Skills
            </Eyebrow>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] mb-5">
              <SplitWords text="My tech universe" highlight={["universe"]} />
            </h2>
            <Reveal delay={0.2}>
              <p className="text-zinc-600 text-base sm:text-lg leading-relaxed max-w-md mb-8">
                The battle-tested tools orbiting every product I build — from pixel-perfect interfaces to cloud
                infrastructure.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Filter technologies">
                {filters.map((f) => {
                  const on = f.label === filter.label
                  const count = techStack.filter(f.match).length
                  return (
                    <button
                      key={f.label}
                      role="tab"
                      aria-selected={on}
                      onClick={() => setFilter(f)}
                      className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        on ? "text-white" : "text-zinc-600 hover:text-zinc-900 bg-zinc-100"
                      }`}
                    >
                      {on && (
                        <motion.span
                          layoutId="skill-filter"
                          className="absolute inset-0 rounded-full bg-zinc-900"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">
                        {f.label} <span className={on ? "text-primary-soft" : "text-zinc-400"}>{count}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </Reveal>

            <motion.ul layout className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <AnimatePresence mode="popLayout">
                {visible.map((t) => (
                  <motion.li
                    key={t.name}
                    layout
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    onMouseEnter={() => setFocus(t.name)}
                    onMouseLeave={() => setFocus(null)}
                    className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 cursor-default transition-colors ${
                      focus === t.name ? "border-primary bg-primary/5" : "border-zinc-200 bg-white"
                    }`}
                  >
                    <img src={t.img} alt="" className={`w-5 h-5 object-contain ${t.solid ? "brightness-0" : ""}`} />
                    <span className="text-sm font-medium text-zinc-800 truncate">{t.name}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </div>

          {/* Right — orbiting tech */}
          <SolarSystem isActive={filter.match} focus={focus} setFocus={setFocus} />
        </div>

        {/* Expertise */}
        <div className="mt-24 sm:mt-32 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h3 className="text-3xl sm:text-5xl font-bold tracking-tight">
            <SplitWords text="Core expertise" highlight={["expertise"]} />
          </h3>
          <Reveal delay={0.15}>
            <p className="text-zinc-500 max-w-sm">What I bring to every project, end to end.</p>
          </Reveal>
        </div>
        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {expertise.map((item, i) => (
            <StaggerItem key={item.title} className={item.span}>
              <SpotlightCard item={item} i={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}
