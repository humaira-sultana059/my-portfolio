"use client"

// Top app bar: a glass bar with icon buttons — two section icons on each side and the "Hire me"
// button in the middle (an icon on phones, uppercase text on bigger screens). On phones the bar
// spans the screen; on bigger screens it fits snugly around its buttons. Every icon (Phosphor, filled) sits on the same soft glass
// pill; the active section also gets a thin brown → red line at the bottom that slides between
// icons. Hover (or focus) shows a small label under an icon.

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { PiHouseFill, PiCodeBlockFill, PiFoldersFill, PiBriefcaseFill, PiHandshakeFill } from "react-icons/pi"
import { EASE } from "./motion"
import NavJelly from "./nav-jelly"

const leftLinks = [
  { href: "#home", label: "Home", icon: PiHouseFill },
  { href: "#skills", label: "Skills", icon: PiCodeBlockFill },
]
const rightLinks = [
  { href: "#projects", label: "Projects", icon: PiFoldersFill },
  { href: "#experience", label: "Experience", icon: PiBriefcaseFill },
]
const SECTIONS = ["home", "skills", "projects", "experience", "testimonials", "contact"]

function Label({ children }) {
  return (
    <span className="pointer-events-none absolute left-1/2 top-full mt-2.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0b0b0d]/90 border border-white/10 px-2 py-1 text-[11px] font-medium tracking-[0.03em] text-zinc-200 opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
      {children}
    </span>
  )
}

export default function Navigation() {
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState("#home")
  const lastY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      // Hide while scrolling down, reveal when scrolling up
      setHidden(y > 300 && y > lastY.current + 4)
      if (y < lastY.current - 4 || y < 300) setHidden(false)
      lastY.current = y

      const probe = y + window.innerHeight * 0.35
      let current = "#home"
      for (const id of SECTIONS) {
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
    const el = document.querySelector(href)
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: href === "#home" ? -12 : -24, duration: 1.4 })
    } else {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  const link = ({ href, label, icon: Icon }) => {
    const on = active === href
    return (
      <button
        key={href}
        onClick={() => handleNav(href)}
        aria-label={label}
        aria-current={on ? "true" : undefined}
        className="group relative z-10 w-11 h-9 sm:w-14 sm:h-11 rounded-xl flex items-center justify-center text-white"
      >
        {/* every icon sits on the same soft glass pill */}
        <span className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/[0.10] to-white/[0.03] ring-1 ring-inset ring-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_6px_16px_-8px_rgba(227,32,79,0.55)] transition-colors duration-300 group-hover:from-white/[0.14]" />
        {/* active: a thin brown → red glowing line at the bottom that slides between icons */}
        {on && (
          <motion.span
            layoutId="nav-line"
            className="absolute left-1/2 -translate-x-1/2 bottom-0 w-4 h-[2px] rounded-full bg-gradient-to-r from-[#c47f45] via-[#e3204f] to-[#c47f45] shadow-[0_0_8px_rgba(227,32,79,0.8)]"
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          />
        )}
        <Icon className="relative z-10 w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] transition-transform duration-300 group-hover:-translate-y-px" />
        <Label>{label}</Label>
      </button>
    )
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -110 : 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed top-3 sm:top-5 inset-x-0 z-50 px-4 sm:px-6"
    >
      <nav aria-label="Main" className="relative mx-auto max-w-[680px] rounded-[16px] sm:rounded-[18px] px-2 py-2 grid grid-cols-5 place-items-center sm:flex sm:w-max sm:items-center sm:gap-4 sm:px-4">
        {/* glass backing; it only drips while the hero is in view */}
        <NavJelly drips={active === "#home"} />

        {leftLinks.map(link)}

        {/* Hire me: icon button in the centre */}
        <button
          onClick={() => handleNav("#contact")}
          aria-label="Hire me"
          aria-current={active === "#contact" ? "true" : undefined}
          className="group relative z-10 btn btn-primary p-0 w-10 h-9 sm:w-auto sm:h-11 sm:px-6 rounded-xl"
        >
          {/* icon on phones, uppercase text on bigger screens */}
          <PiHandshakeFill className="w-5 h-5 sm:hidden" />
          <span className="hidden sm:inline text-[12.5px] font-semibold uppercase tracking-[0.14em]">Hire me</span>
        </button>

        {rightLinks.map(link)}
      </nav>
    </motion.header>
  )
}
