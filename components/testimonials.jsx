"use client"

// Testimonials: what the CEOs of her current and previous companies said, each with the original
// message as a screenshot (click to view it full size). Dark section like the hero / projects:
// drifting red & brown glow, glass cards with a gradient border and a cursor spotlight, a floating
// screenshot preview.

import { useCallback, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { Expand, X } from "lucide-react"
import FlowLines from "./flow-lines"
import { EASE, Eyebrow, Reveal, Section, SplitWords } from "./motion"

export const testimonials = [
  {
    name: "Saleha Munir",
    initials: "SM",
    role: "CEO",
    company: "Async Software Limited",
    source: "Slack message",
    // short form, used in the hero's quote box
    card: "The smartest female I have worked with in my 15 years of software. She understands the full context of what she's working on — uses AI, but pays attention to detail.",
    lead: "The smartest female I have worked with in my 15 years of software.",
    highlight: "smartest female",
    more: "She understands the full context of what she's working on. She uses AI, but pays attention to detail.",
    proof: "/testimonials/async-software-ceo.webp",
  },
  {
    name: "Shad Ahmed",
    initials: "SA",
    role: "CEO & Founder",
    company: "Web Code Care",
    source: "LinkedIn recommendation",
    card: "One of the most dedicated and capable MERN Stack developers I have collaborated with — clean, well-structured code and timely, reliable results.",
    lead: "One of the most dedicated and capable MERN Stack developers I have collaborated with.",
    highlight: "most dedicated and capable",
    more: "She approaches every task with clarity, responsibility and a genuine desire to deliver high-quality work — clean, efficient, well-structured code, and timely, reliable results.",
    proof: "/testimonials/web-code-care-ceo.webp",
  },
]

/** Full-screen view of a testimonial's original screenshot (closes on ✕, Esc or a click outside). */
export function ProofViewer({ item, onClose }) {
  useEffect(() => {
    window.__lenis?.stop()
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    const onKey = (e) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = prev
      window.__lenis?.start()
    }
  }, [onClose])

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Message from ${item.name}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
    >
      <motion.figure
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col items-center max-h-full"
      >
        <img
          src={item.proof}
          alt={`Original message from ${item.name}, ${item.role}, ${item.company}`}
          className="max-h-[78svh] w-auto max-w-full rounded-xl border border-white/15 shadow-2xl object-contain"
        />
        <figcaption className="mt-3 text-sm text-zinc-300 text-center">
          <span className="font-semibold text-white">{item.name}</span> · {item.role}, {item.company}
        </figcaption>
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white text-zinc-900 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        >
          <X size={18} />
        </button>
      </motion.figure>
    </motion.div>,
    document.body
  )
}

/** The lead sentence with its key phrase in a brown → red gradient. */
function Lead({ text, highlight }) {
  const i = text.indexOf(highlight)
  if (i < 0) return text
  return (
    <>
      {text.slice(0, i)}
      <span className="bg-gradient-to-r from-[#f0b98a] via-[#ff4d6d] to-[#f0b98a] bg-clip-text text-transparent">{highlight}</span>
      {text.slice(i + highlight.length)}
    </>
  )
}

function TestimonialCard({ item, index, onView }) {
  // cursor spotlight
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
  }
  return (
    <motion.article
      initial={{ opacity: 0, y: 70, rotate: index ? 1.5 : -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: EASE, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      onMouseMove={onMove}
      className="detail-box group relative rounded-[1.75rem] p-6 sm:p-8 overflow-hidden"
    >
      {/* cursor spotlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "radial-gradient(380px circle at var(--mx) var(--my), rgba(227,32,79,0.16), transparent 45%)" }}
      />

      <div className="relative grid sm:grid-cols-[1fr_auto] gap-6 sm:gap-8 items-start">
        <div>
          {/* big quote mark */}
          <motion.svg
            viewBox="0 0 24 24"
            className="w-11 h-11 sm:w-12 sm:h-12 mb-5"
            initial={{ scale: 0, rotate: -20 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.3 + index * 0.15 }}
          >
            <defs>
              <linearGradient id={`tq-${index}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f0b98a" />
                <stop offset="1" stopColor="#e3204f" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#tq-${index})`}
              d="M9.6 6C6.5 7.3 4.5 10 4.5 13.4V18h6v-6H7.6c.2-2 1.4-3.6 3.2-4.4L9.6 6Zm9 0c-3.1 1.3-5.1 4-5.1 7.4V18h6v-6h-2.9c.2-2 1.4-3.6 3.2-4.4L18.6 6Z"
            />
          </motion.svg>

          <blockquote>
            <p className="text-xl sm:text-2xl lg:text-[1.7rem] font-semibold leading-snug tracking-tight text-white">
              <Lead text={item.lead} highlight={item.highlight} />
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">{item.more}</p>
          </blockquote>

          {/* person */}
          <div className="mt-7 flex items-center gap-3.5">
            <span className="relative w-12 h-12 shrink-0 rounded-full p-[1.5px] bg-gradient-to-br from-[#f0b98a] via-[#e3204f] to-[#7a001e]">
              <span className="w-full h-full rounded-full bg-[#0b0b0d] flex items-center justify-center text-sm font-bold text-white">
                {item.initials}
              </span>
            </span>
            <span className="leading-tight">
              <span className="block font-semibold text-white">{item.name}</span>
              <span className="block text-sm text-zinc-400">
                {item.role}, <span className="text-[#f0b98a]">{item.company}</span>
              </span>
            </span>
          </div>
        </div>

        {/* original message preview: floats gently, opens full size */}
        <button
          onClick={() => onView(item)}
          aria-label={`View the original ${item.source.toLowerCase()} from ${item.name}`}
          className="group/proof relative justify-self-center sm:justify-self-end w-[150px] sm:w-[160px] lg:w-[170px] float-y"
          style={{ animationDelay: `${-index * 1.6}s` }}
        >
          <span className="block rounded-2xl p-[1.5px] bg-gradient-to-b from-white/40 via-white/10 to-white/5 shadow-[0_25px_45px_-20px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover/proof:-rotate-2 group-hover/proof:scale-[1.04] rotate-[3deg]">
            <span className="block relative h-[210px] sm:h-[230px] rounded-[14px] overflow-hidden bg-[#111114]">
              <img src={item.proof} alt="" loading="lazy" draggable={false} className="w-full h-full object-cover object-top select-none" />
              <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
              <span className="absolute inset-x-0 bottom-2.5 flex justify-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-2.5 py-1 text-[11px] font-medium text-white">
                  <Expand size={12} /> View original
                </span>
              </span>
            </span>
          </span>
          <span className="mt-3 block text-center text-[11px] uppercase tracking-[0.2em] text-zinc-500">{item.source}</span>
        </button>
      </div>
    </motion.article>
  )
}

export default function Testimonials() {
  const [viewing, setViewing] = useState(null)
  const close = useCallback(() => setViewing(null), [])
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <Section id="testimonials" tone="dark" shape="valley" style={{ background: "#060607" }}>
      {/* background: slow drifting red / brown glow + silk lines */}
      <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="testi-glow absolute -left-[10%] top-[10%] w-[55vw] h-[55vw] max-w-[760px] max-h-[760px] rounded-full bg-[radial-gradient(circle,rgba(227,32,79,0.22),transparent_65%)]" />
        <span className="testi-glow testi-glow-b absolute -right-[12%] bottom-[0%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full bg-[radial-gradient(circle,rgba(196,127,69,0.2),transparent_65%)]" />
      </div>
      <FlowLines tone="dark" strength={0.6} />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-12 sm:mb-16">
          <div>
            <Eyebrow index="04">Testimonials</Eyebrow>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
              <SplitWords text="Kind words from leaders" highlight={["leaders"]} />
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="text-zinc-400 max-w-sm text-sm sm:text-base">
              What the CEOs of the companies I&apos;ve built with say about working with me — tap a message to read the original.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} item={t} index={i} onView={setViewing} />
          ))}
        </div>
      </div>

      {mounted && <AnimatePresence>{viewing && <ProofViewer item={viewing} onClose={close} />}</AnimatePresence>}
    </Section>
  )
}
