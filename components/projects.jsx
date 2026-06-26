"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Layers, Lock } from "lucide-react"
import { projects } from "./constant.jsx"

export default function Projects() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const [featured, ...rest] = projects

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0f1a] bg-grid relative overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease",
          }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Featured Work
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="text-gradient-cyan">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A collection of my latest work — full-stack, AI-powered, and mobile solutions.
          </p>
        </div>

        {/* Featured project */}
        <div
          className="mb-5 group"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease 100ms",
          }}
        >
          <div className="relative card-glow rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

            <div className="flex flex-col lg:flex-row">
              {/* Image */}
              <div className="lg:w-[45%] relative overflow-hidden bg-[#0d1526]" style={{ minHeight: "280px" }}>
                <img
                  src={featured.image || "/placeholder.svg"}
                  alt={featured.title}
                  className="w-full h-full object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  style={{ minHeight: "280px" }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0d1526]/70 lg:to-[#0d1526]/90" />
                <span className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full bg-[#0d1526]/80 border border-cyan-500/30 text-cyan-300 backdrop-blur-sm">
                  {featured.category}
                </span>
              </div>

              {/* Content */}
              <div className="lg:w-[55%] p-7 lg:p-10 flex flex-col justify-between">
                <div>
                  <span className="block text-6xl font-black leading-none mb-3 select-none" style={{
                    background: "linear-gradient(135deg, #00d4ff, #7c3aed)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    opacity: 0.25,
                  }}>01</span>

                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-2xl lg:text-3xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
                      {featured.title}
                    </h3>
                    {featured.link && featured.link !== "#" && (
                      <a
                        href={featured.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 hover:bg-cyan-500/20 hover:scale-105 transition-all"
                        aria-label={`Open ${featured.title}`}
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{featured.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {featured.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-cyan-500/5 border border-cyan-500/20 text-cyan-300 hover:bg-cyan-500/10 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#1a2e40]">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Layers size={12} />
                    <span>{featured.role}</span>
                  </div>
                  {featured.link && featured.link !== "#" && (
                    <a
                      href={featured.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
                    >
                      View Live
                      <ArrowUpRight size={13} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid for remaining projects */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rest.map((project, i) => (
            <div
              key={i}
              className="group relative card-glow rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s ease ${(i + 1) * 130 + 150}ms`,
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

              {/* Image */}
              <div className="relative overflow-hidden bg-[#0d1526]" style={{ height: "168px" }}>
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-contain opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1a2e]/90 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-medium rounded-full bg-[#0d1526]/80 border border-violet-500/30 text-violet-300 backdrop-blur-sm">
                  {project.category.split(" ").slice(0, 2).join(" ")}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <span className="block text-4xl font-black leading-none mb-2 select-none" style={{
                  background: "linear-gradient(135deg, #00d4ff, #7c3aed)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  opacity: 0.22,
                }}>
                  0{i + 2}
                </span>

                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mb-2 leading-snug">
                  {project.title}
                </h3>

                <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-1 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs rounded-full bg-[#1a2a3a] border border-[#1a2e40] text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-[#1a2a3a] border border-[#1a2e40] text-gray-500">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#1a2e40]">
                  <span className="text-xs text-gray-600">{project.role}</span>
                  {project.link && project.link !== "#" ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
                    >
                      View <ArrowUpRight size={11} />
                    </a>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-gray-600">
                      <Lock size={10} /> Private
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
