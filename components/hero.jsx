"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Github, Linkedin, Mail, ExternalLink, Download, Code2, Cpu, Globe } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [typedText, setTypedText] = useState("")
  const titles = ["Full Stack Developer", "AI-Powered Engineer", "Mobile App Builder", "Scalable Web Architect"]
  const titleIndex = useRef(0)
  const charIndex = useRef(0)
  const isDeleting = useRef(false)

  useEffect(() => {
    setIsVisible(true)
    const type = () => {
      const current = titles[titleIndex.current]
      if (isDeleting.current) {
        setTypedText(current.substring(0, charIndex.current - 1))
        charIndex.current -= 1
        if (charIndex.current === 0) {
          isDeleting.current = false
          titleIndex.current = (titleIndex.current + 1) % titles.length
        }
      } else {
        setTypedText(current.substring(0, charIndex.current + 1))
        charIndex.current += 1
        if (charIndex.current === current.length) {
          isDeleting.current = true
          setTimeout(type, 1800)
          return
        }
      }
      setTimeout(type, isDeleting.current ? 50 : 80)
    }
    const t = setTimeout(type, 500)
    return () => clearTimeout(t)
  }, [])

  const stats = [
    { icon: Code2, label: "Projects Shipped", value: "20+" },
    { icon: Globe, label: "Years Experience", value: "4+" },
    { icon: Cpu, label: "Tech Mastered", value: "12+" },
  ]

  const socials = [
    { icon: Github, href: "https://github.com/humaira-sultana059", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/humaira-sultana-b8a8b5250/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:humairasultana059@gmail.com", label: "Email" },
    { icon: ExternalLink, href: "https://my-portfolio-ten-wine-ngeznkwzle.vercel.app/", label: "Portfolio" },
  ]

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden bg-[#060b14] bg-grid"
      style={{ opacity: isVisible ? 1 : 0, transition: "opacity 0.6s ease" }}
    >
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/8 rounded-full blur-3xl animate-pulse-slow pointer-events-none"
        style={{ animationDelay: "3s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/3 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left — Text */}
          <div
            className="flex-1 text-center lg:text-left"
            style={{ animation: isVisible ? "slide-up 0.7s ease-out 0.1s both" : "none" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Available for new opportunities
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              Hi, I'm <span className="text-gradient-cyan">Humaira</span>
            </h1>

            <div className="h-10 mb-4 flex items-center justify-center lg:justify-start">
              <span className="text-xl sm:text-2xl text-cyan-300 font-semibold">
                {typedText}
                <span className="inline-block w-0.5 h-6 bg-cyan-400 ml-1 animate-pulse" />
              </span>
            </div>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              AI-Powered Full Stack Engineer building scalable web & mobile solutions. Specialized in React, Next.js,
              React Native, Node.js — delivering production-grade products with great UX.
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center lg:justify-start gap-6 mb-8">
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex flex-col items-center lg:items-start">
                  <div className="flex items-center gap-1.5">
                    <Icon size={14} className="text-cyan-400" />
                    <span className="text-2xl font-bold text-white">{value}</span>
                  </div>
                  <span className="text-xs text-gray-500">{label}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-cyan-500 text-[#060b14] font-semibold text-sm hover:bg-cyan-400 transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl border border-cyan-500/40 text-cyan-300 font-semibold text-sm hover:bg-cyan-500/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                Let's Talk
              </a>
            </div>

            {/* Socials */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-lg border border-[#1a2e40] bg-[#0d1526] flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Right — Profile card */}
          <div
            className="flex-shrink-0 flex flex-col items-center gap-6"
            style={{ animation: isVisible ? "slide-up 0.7s ease-out 0.3s both" : "none" }}
          >
            {/* Glowing profile ring */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/40 via-violet-600/30 to-cyan-500/40 blur-2xl animate-glow-pulse" />
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full border-2 border-cyan-500/30 overflow-hidden bg-[#0d1526] shadow-2xl shadow-cyan-500/20">
                <Image
                  src="/profile-img.png"
                  alt="Humaira Sultana"
                  fill
                  className="object-cover rounded-full"
                  priority
                />
              </div>
              {/* Orbiting badge */}
              <div className="absolute -bottom-3 -right-3 px-3 py-1.5 rounded-full bg-[#0d1526] border border-cyan-500/40 shadow-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-cyan-300 font-medium">Open to work</span>
              </div>
            </div>

            {/* Quick info */}
            <div className="card-glow rounded-2xl p-4 w-full max-w-xs space-y-2">
              {[
                { label: "Location", value: "Chattogram, Bangladesh" },
                { label: "Focus", value: "Full Stack + AI" },
                { label: "Languages", value: "English, Bangla, Hindi" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">{label}</span>
                  <span className="text-gray-200 font-medium">{value}</span>
                </div>
              ))}
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
