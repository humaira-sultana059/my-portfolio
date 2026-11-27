"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Download, ExternalLink, X } from "lucide-react"
import { EASE } from "./motion"

export const RESUME_PDF = "/Humaira_Sultana_Resume_2026.pdf"
const RESUME_PREVIEW = "/resume-preview.png"

/** Open the resume preview from anywhere (hero, nav, robot…). */
export const openResume = () => window.dispatchEvent(new Event("resume:open"))

/**
 * Full-screen resume preview with Download / Open-in-new-tab actions.
 * Desktop shows the real PDF; phones (which can't embed PDFs) show a page image.
 */
export default function ResumeModal() {
  const [open, setOpen] = useState(false)
  const [embedPdf, setEmbedPdf] = useState(true)

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener("resume:open", show)
    setEmbedPdf(window.matchMedia("(min-width: 768px) and (pointer: fine)").matches)
    return () => window.removeEventListener("resume:open", show)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    window.__lenis?.stop()
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = prev
      window.__lenis?.start()
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-full max-h-[92svh] flex flex-col rounded-[1.75rem] bg-surface-dark border border-white/10 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-white/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-primary-soft">Resume · 2026</p>
                <p className="text-white font-semibold">Humaira Sultana</p>
              </div>
              <div className="flex items-center gap-2">
                <a href={RESUME_PDF} download className="btn btn-primary btn-sm">
                  <Download size={15} /> Download
                </a>
                <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light btn-sm">
                  <ExternalLink size={15} /> <span className="hidden sm:inline">Open</span>
                </a>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close resume preview"
                  className="ml-1 w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-zinc-900 transition-colors"
                >
                  <X size={17} />
                </button>
              </div>
            </div>
            <div className="flex-1 min-h-0 bg-[#e9e6e1] overflow-auto">
              {embedPdf ? (
                <iframe src={`${RESUME_PDF}#view=FitH&toolbar=0`} title="Humaira Sultana resume" className="w-full h-full border-0" />
              ) : (
                <img src={RESUME_PREVIEW} alt="Humaira Sultana resume" className="w-full h-auto block" />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
