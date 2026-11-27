"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { EASE } from "./motion"
import NavJelly from "./nav-jelly"

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
]

export default function Navigation() {
  const [hidden, setHidden] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [active, setActive] = useState("#home")
  const lastY = useRef(0)

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))

    const handleScroll = () => {
      const y = window.scrollY
      // Hide while scrolling down, reveal when scrolling up
      setHidden(y > 300 && y > lastY.current + 4)
      if (y < lastY.current - 4 || y < 300) setHidden(false)
      lastY.current = y

      const probe = y + window.innerHeight * 0.35
      let current = "#home"
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= probe) current = `#${id}`
      }
      setActive(current)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNav = (href) => {
    setActive(href)
    setIsMobileMenuOpen(false)
    const el = document.querySelector(href)
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: href === "#home" ? -12 : -24, duration: 1.4 })
    } else {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  // The navbar is always glassy; it only drips while the hero is in view
  const dripping = active === "#home" && !isMobileMenuOpen

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden && !isMobileMenuOpen ? -110 : 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed top-4 sm:top-6 inset-x-0 z-50 px-4 sm:px-6"
    >
      <nav
        className={`relative mx-auto max-w-4xl rounded-full pl-6 pr-2.5 py-3 flex items-center justify-between gap-2 transition-colors duration-500 ${
          "border border-transparent"
        }`}
      >
        <NavJelly drips={dripping} />

        {/* Text logo */}
        <button onClick={() => handleNav("#home")} aria-label="Humaira — back to top" className="relative z-10 group flex items-baseline gap-1 leading-none">
          <span className={`text-lg font-bold tracking-tight transition-colors text-white`}>humaira</span>
          <span className="w-1.5 h-1.5 rounded-full bg-rose self-center" />
        </button>

        {/* Desktop links */}
        <ul className="relative z-10 hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <button
                onClick={() => handleNav(href)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  active === href ? "text-white" : "text-zinc-200 hover:text-white"
                }`}
              >
                {active === href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="relative z-10 flex items-center gap-2">
          <button onClick={() => handleNav("#contact")} className="hidden sm:inline-flex btn btn-primary btn-sm group">
            Hire Me
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            className="md:hidden w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isMobileMenuOpen ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="md:hidden relative mx-auto max-w-4xl mt-3 rounded-[2rem] bg-[#0b0b0d]/60 backdrop-blur-xl border border-white/30 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.6)] p-3 origin-top overflow-hidden"
          >
            {/* same glass bubble as the bar: soft sheen + inner glow */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[2rem]"
              style={{
                background: "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 40%)",
                boxShadow: "inset 0 1px 1px rgba(255,255,255,0.35), inset 0 -10px 20px rgba(255,255,255,0.04)",
              }}
            />
            {navLinks.map(({ href, label }, i) => (
              <motion.button
                key={href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.3 }}
                onClick={() => handleNav(href)}
                className={`relative w-full text-left px-5 py-3 rounded-full text-base font-medium transition-colors ${
                  active === href ? "bg-primary text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]" : "text-zinc-200 hover:bg-white/10"
                }`}
              >
                {label}
              </motion.button>
            ))}
            <div className="relative mt-2 pt-3 border-t border-white/15">
              <button onClick={() => handleNav("#contact")} className="btn btn-primary btn-sm w-full">
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
