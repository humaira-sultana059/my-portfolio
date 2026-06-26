"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [active, setActive] = useState("#home")

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""))

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Find which section is currently in view
      const scrollY = window.scrollY + 80 // offset for navbar height
      let current = "#home"

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollY) {
          current = `#${id}`
        }
      }

      setActive(current)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // run once on mount to set initial active
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ]

  const handleNav = (href) => {
    setActive(href)
    setIsMobileMenuOpen(false)
    const el = document.querySelector(href)
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -64, duration: 1.2 })
    } else {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "backdrop-blur-xl bg-[#060b14]/80 shadow-lg border-b border-cyan-500/10"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => handleNav("#home")} className="flex items-center gap-3 group">
            {/* Logo image from public folder */}
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 opacity-10 blur-md group-hover:opacity-20 transition-opacity duration-300" />
              <img
                src="/logo.png"
                alt="Humaira Sultana Logo"
                className="relative z-10 w-30 h-auto rounded-xl object-contain"
              />
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1 bg-[#0d1526]/80 border border-[#1a2e40] backdrop-blur-md rounded-full px-2 py-1.5">
            {navLinks.map(({ href, label }) => (
              <button
                key={href}
                onClick={() => handleNav(href)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === href
                    ? "bg-gradient-to-r from-cyan-500/20 to-violet-600/20 text-cyan-300 border border-cyan-500/30"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* CTA + mobile */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-medium hover:bg-cyan-500/20 transition-all duration-200"
            >
              Hire Me
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              className="md:hidden relative w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-200"
              style={{
                background: isMobileMenuOpen
                  ? "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(124,58,237,0.15))"
                  : "linear-gradient(135deg, rgba(0,212,255,0.08), rgba(124,58,237,0.08))",
                border: isMobileMenuOpen
                  ? "1px solid rgba(0,212,255,0.6)"
                  : "1px solid rgba(0,212,255,0.3)",
                boxShadow: isMobileMenuOpen
                  ? "0 0 12px rgba(0,212,255,0.25), inset 0 1px 0 rgba(255,255,255,0.08)"
                  : "0 0 6px rgba(0,212,255,0.1), inset 0 1px 0 rgba(255,255,255,0.05)",
              }}
            >
              {isMobileMenuOpen
                ? <X size={17} className="text-cyan-300" />
                : <Menu size={17} className="text-cyan-300" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#1a2e40] space-y-1">
            {navLinks.map(({ href, label }) => (
              <button
                key={href}
                onClick={() => handleNav(href)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active === href
                    ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
