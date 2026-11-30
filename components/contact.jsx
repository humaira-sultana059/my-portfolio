"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, MapPin, Phone, Github, Linkedin, Send, ArrowUp, FileText } from "lucide-react"
import { Eyebrow, Reveal, Section, SplitWords, Stagger, StaggerItem } from "./motion"
import FlowLines from "./flow-lines"
import { openResume } from "./resume"

const contactInfo = [
  { icon: Mail, label: "Email", value: "humairasultana059@gmail.com", link: "mailto:humairasultana059@gmail.com" },
  { icon: Phone, label: "Phone", value: "+880 1601 422365", link: "tel:+8801601422365" },
  { icon: MapPin, label: "Location", value: "Chattogram, Bangladesh", link: null },
]

const socials = [
  { icon: Github, label: "GitHub", link: "https://github.com/humaira-sultana059" },
  { icon: Linkedin, label: "LinkedIn", link: "https://www.linkedin.com/in/humaira-sultana-b8a8b5250/" },
]

const inputClass =
  "w-full bg-white/5 border border-white/10 text-white placeholder-zinc-500 rounded-lg px-5 py-4 text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-200"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", honeypot: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.honeypot) return
    setIsSubmitting(true)
    setSubmitStatus(null)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      })
      if (res.ok) {
        setSubmitStatus({ type: "success", message: "Message sent! I'll get back to you soon." })
        setFormData({ name: "", email: "", subject: "", message: "", honeypot: "" })
      } else {
        setSubmitStatus({ type: "error", message: "Failed to send. Please try again." })
      }
    } catch {
      setSubmitStatus({ type: "error", message: "Failed to send. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const backToTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <Section id="contact" tone="dark" shape="step" last className="z-10" style={{ marginTop: "calc(-100svh - var(--cut))" }}>
      <FlowLines tone="dark" strength={0.8} />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <Eyebrow index="05">Contact</Eyebrow>
        <h2 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[1] max-w-4xl mb-6">
          <SplitWords text="Let's build something great together" highlight={["great"]} />
        </h2>
        <Reveal delay={0.3}>
          <p className="text-zinc-400 text-base sm:text-lg max-w-xl mb-16">
            Available for freelance work and full-time opportunities. Tell me about your idea — I usually reply within a
            day.
          </p>
        </Reveal>
      </div>

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14">
        <div className="grid lg:grid-cols-5 gap-5">
          {/* Info */}
          <Stagger className="lg:col-span-2 flex flex-col gap-4">
            {contactInfo.map(({ icon: Icon, label, value, link }) => {
              const Wrapper = link ? "a" : "div"
              return (
                <StaggerItem key={label}>
                  <Wrapper
                    {...(link ? { href: link } : {})}
                    className="group flex items-center gap-4 rounded-xl bg-white/5 border border-white/10 p-5 hover:border-primary/50 hover:bg-white/[0.07] transition-colors duration-300"
                  >
                    <span className="w-12 h-12 rounded-lg bg-primary/15 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <Icon size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider text-zinc-500">{label}</span>
                      <span className="block text-white font-medium truncate">{value}</span>
                    </span>
                  </Wrapper>
                </StaggerItem>
              )
            })}
            <StaggerItem className="flex gap-3">
              {socials.map(({ icon: Icon, label, link }) => (
                <a
                  key={label}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light rounded-lg flex-1"
                >
                  <Icon size={18} />
                  {label}
                </a>
              ))}
            </StaggerItem>
            <StaggerItem>
              <button onClick={openResume} className="btn btn-outline-light rounded-lg w-full">
                <FileText size={17} /> View / download resume
              </button>
            </StaggerItem>
          </Stagger>

          {/* Form */}
          <Reveal delay={0.15} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl bg-surface-dark-2 border border-white/10 p-6 sm:p-8 space-y-4"
            >
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
                className="hidden"
                tabIndex="-1"
                autoComplete="off"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <input name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required className={inputClass} />
                <input name="email" type="email" placeholder="Your email" value={formData.email} onChange={handleChange} required className={inputClass} />
              </div>
              <input name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} required className={inputClass} />
              <textarea
                name="message"
                placeholder="Tell me about your project…"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className={`${inputClass} resize-none`}
              />

              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg text-sm ${
                    submitStatus.type === "success"
                      ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                      : "bg-red-500/10 border border-red-500/30 text-red-400"
                  }`}
                >
                  {submitStatus.message}
                </motion.div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary btn-flat rounded-lg group w-full py-4"
              >
                {isSubmitting ? "Sending…" : "Send message"}
                <Send size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>
          </Reveal>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 pb-20 sm:pb-0 sm:pr-24 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <span>© 2026 Humaira Sultana. Crafted with care.</span>
          <button
            onClick={backToTop}
            className="group inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            Back to top
            <span className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors">
              <ArrowUp size={15} className="transition-transform group-hover:-translate-y-0.5" />
            </span>
          </button>
        </footer>
      </div>
    </Section>
  )
}
