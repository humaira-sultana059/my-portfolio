"use client"

// Full-bleed code band between Experience and Contact: scrolling code sits behind a short
// statement about working together. The band sticks to the screen while the contact section
// slides up over it like a shutter (Contact is pulled up by 100svh in contact.jsx).

import { ArrowUpRight } from "lucide-react"
import { Reveal, Section, SplitWords } from "./motion"
import CodeBackground from "./code-background"

// How long the band stays fully on screen before Contact starts covering it
const DWELL = "45svh"

export default function Together() {
  const toContact = () => {
    const el = document.querySelector("#contact")
    if (!el) return
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: 0, duration: 1.4 })
    else el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div style={{ marginTop: "calc(var(--cut) * -1)", height: `calc(200svh + var(--cut) + ${DWELL})` }}>
    <Section
      id="together"
      tone="dark"
      shape="rise"
      className="flex items-center"
      style={{ position: "sticky", top: "calc(var(--cut) * -1)", marginTop: 0, height: "calc(100svh + var(--cut))" }}
    >
      {/* background: live code */}
      <CodeBackground />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(90deg,rgba(20,20,22,0.92)_0%,rgba(20,20,22,0.75)_40%,rgba(20,20,22,0.1)_75%),linear-gradient(0deg,rgba(20,20,22,0.5)_0%,transparent_30%)]"
      />

      <div className="relative w-full mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 py-10">
        <div className="max-w-2xl">
          <Reveal y={20}>
            <p className="text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-primary-soft mb-5">Beyond the code</p>
          </Reveal>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            <SplitWords text="Great products are built together" highlight={["together"]} />
          </h2>
          <Reveal delay={0.15}>
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-xl mb-9">
              I love working closely with designers, product people and fellow engineers — sharing ideas, reviewing each
              other&apos;s work and shipping as one team.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <button onClick={toContact} className="btn btn-primary group">
              Let&apos;s work together
              <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45" />
            </button>
          </Reveal>
        </div>
      </div>
    </Section>
    </div>
  )
}
