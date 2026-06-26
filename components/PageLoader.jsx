"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function PageLoader() {
  const [visible, setVisible] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const handleLoad = () => {
      setFadeOut(true)
      setTimeout(() => setVisible(false), 600)
    }

    // If already loaded (cached), dismiss quickly
    if (document.readyState === "complete") {
      setTimeout(handleLoad, 800)
    } else {
      window.addEventListener("load", handleLoad)
      // Safety fallback — never block more than 4s
      const fallback = setTimeout(handleLoad, 4000)
      return () => {
        window.removeEventListener("load", handleLoad)
        clearTimeout(fallback)
      }
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#060b14]"
      style={{
        opacity: fadeOut ? 0 : 1,
        transition: "opacity 0.6s ease",
        pointerEvents: fadeOut ? "none" : "all",
      }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Logo */}
      <div className="relative mb-8 flex flex-col items-center gap-4">
        <div className="relative">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 opacity-40 blur-xl animate-pulse" />
          <img
            src="/logo.png"
            alt="Humaira Sultana"
            className="relative z-10 w-16 h-16 rounded-2xl object-contain"
          />
        </div>

        <div className="text-center">
          <p className="text-white font-bold text-xl tracking-wide">Humaira Sultana</p>
          <p className="text-[11px] font-medium tracking-[0.22em] uppercase mt-0.5" style={{ color: "#00d4ff", opacity: 0.7 }}>
            Full Stack Engineer
          </p>
        </div>
      </div>

      {/* Animated progress bar */}
      <div className="w-48 h-0.5 bg-[#1a2e40] rounded-full overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 loader-bar" />
      </div>

      <p className="mt-4 text-xs text-gray-600 tracking-widest uppercase">Loading</p>

      <style jsx>{`
        .loader-bar {
          width: 0%;
          animation: loadProgress 2.5s ease-in-out forwards;
        }
        @keyframes loadProgress {
          0%   { width: 0%; }
          40%  { width: 60%; }
          70%  { width: 80%; }
          90%  { width: 92%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  )
}
