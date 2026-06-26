"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, MapPin, Phone, Github, Linkedin, Send, ExternalLink } from "lucide-react"

export default function Contact() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", honeypot: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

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

  const contactInfo = [
    { icon: Mail, label: "Email", value: "humairasultana059@gmail.com", link: "mailto:humairasultana059@gmail.com" },
    { icon: Phone, label: "Phone", value: "+880 1601 422365", link: "tel:+8801601422365" },
    { icon: MapPin, label: "Location", value: "Chattogram, Bangladesh", link: null },
  ]

  const socials = [
    { icon: Github, label: "GitHub", link: "https://github.com/humaira-sultana059" },
    { icon: Linkedin, label: "LinkedIn", link: "https://www.linkedin.com/in/humaira-sultana-b8a8b5250/" },
    { icon: ExternalLink, label: "Portfolio", link: "https://my-portfolio-ten-wine-ngeznkwzle.vercel.app/" },
  ]

  const inputClass =
    "w-full bg-[#0d1526] border border-[#1a2e40] text-white placeholder-gray-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/60 focus:bg-[#0d1a2e] transition-all duration-200"

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0f1a] bg-grid relative overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16" style={{ opacity: isVisible ? 1 : 0, transition: "opacity 0.6s ease" }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Let's Connect
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Get In <span className="text-gradient-cyan">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Available for freelance work and exciting projects. Let's build something great together.
          </p>
        </div>

        <div
          className="grid lg:grid-cols-5 gap-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease 0.2s",
          }}
        >
          {/* Left sidebar */}
          <div className="lg:col-span-2 space-y-4">
            {/* Contact info */}
            <div className="card-glow rounded-2xl p-5 space-y-4">
              <h3 className="text-white font-semibold text-sm">Contact Details</h3>
              {contactInfo.map(({ icon: Icon, label, value, link }) => (
                <div key={label} className="flex items-start gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={14} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{label}</p>
                    {link ? (
                      <a href={link} className="text-sm text-gray-300 hover:text-cyan-300 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-gray-300">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="card-glow rounded-2xl p-5">
              <h3 className="text-white font-semibold text-sm mb-4">Find Me Online</h3>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, link }) => (
                  <a
                    key={label}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl bg-[#0d1526] border border-[#1a2e40] text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all duration-200"
                  >
                    <Icon size={16} />
                    <span className="text-xs">{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="card-glow rounded-2xl p-5 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-white text-sm font-medium">Available for Work</p>
                <p className="text-gray-500 text-xs">Open to full time opportunities</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 card-glow rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
                className="hidden"
                tabIndex="-1"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
              <input
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className={inputClass}
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className={`${inputClass} resize-none`}
              />

              {submitStatus && (
                <div
                  className={`p-3 rounded-xl text-sm ${submitStatus.type === "success" ? "bg-green-500/10 border border-green-500/30 text-green-400" : "bg-red-500/10 border border-red-500/30 text-red-400"}`}
                >
                  {submitStatus.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold text-sm hover:from-cyan-400 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <Send size={15} />
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-600">© 2026 Humaira Sultana.</div>
      </div>
    </section>
  )
}
