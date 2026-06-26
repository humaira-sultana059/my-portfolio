"use client"

import { useEffect, useRef, useState } from "react"
import { Briefcase, GraduationCap, Calendar, Languages } from "lucide-react"

const experiences = [
  {
    title: "Full Stack Developer",
    company: "Async Software Limited",
    initial: "A",
    period: "Jan 2026 – Present",
    type: "Full-time",
    current: true,
    color: "#00d4ff",
    points: [
      "Built and delivered 6+ software solutions including AI-driven web applications, interactive dashboards, mobile apps, and full-featured eCommerce platforms.",
      "Led architecture decisions for scalable backend systems and REST APIs used across multiple client projects.",
      "Integrated AI capabilities using OpenAI APIs to automate workflows and enhance user experience.",
      "Collaborated closely with stakeholders through agile sprints to ship production-ready products on schedule.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Web Code Care",
    initial: "W",
    period: "Sep 2023 – Dec 2025",
    type: "Full-time",
    current: false,
    color: "#7c3aed",
    points: [
      "Built Solvemeet — a cross-platform advisory application using React Native and Node.js.",
      "Integrated real-time messaging and audio/video communication via Socket.io to enhance user engagement.",
      "Designed and implemented secure payment gateway and advisor onboarding flows.",
      "Maintained responsive, accessible UI across web and mobile platforms.",
    ],
  },
  {
    title: "React Developer",
    company: "Freelance",
    initial: "F",
    period: "Sep 2021 – Dec 2022",
    type: "Freelance",
    current: false,
    color: "#22d3ee",
    points: [
      "Developed and maintained web and mobile applications including eastgold.az and the Green Investment platform.",
      "Built responsive, pixel-perfect UIs with React.js and Tailwind CSS.",
      "Collaborated directly with clients to understand requirements and deliver custom solutions.",
      "Implemented SEO optimization and performance improvements across projects.",
    ],
  },
]

const education = [
  {
    degree: "Bachelor of Science in Psychology",
    institution: "Eden Mohila College",
    period: "May 2019 – Jan 2024",
    detail: "Relevant coursework in Structural Design and Project Management.",
    color: "#8b5cf6",
    initial: "E",
  },
]

export default function Experience() {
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

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060b14] bg-grid relative overflow-hidden"
    >
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Header */}
        <div
          className="text-center mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease",
          }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/5 text-violet-400 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            Career Journey
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Experience &{" "}
            <span className="text-gradient-cyan">Education</span>
          </h2>
        </div>

        {/* Professional Experience */}
        <div className="mb-14">
          <div
            className="flex items-center gap-3 mb-8"
            style={{ opacity: isVisible ? 1 : 0, transition: "all 0.5s ease 100ms" }}
          >
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
              <Briefcase size={17} className="text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white">Professional Experience</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/20 to-transparent" />
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div
              className="absolute left-[18px] top-4 bottom-4 w-px hidden sm:block"
              style={{ background: "linear-gradient(to bottom, #00d4ff60, #7c3aed30, transparent)" }}
            />

            <div className="space-y-5">
              {experiences.map((exp, i) => (
                <div
                  key={i}
                  className="sm:pl-12 relative"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateX(0)" : "translateX(-24px)",
                    transition: `all 0.6s ease ${i * 150 + 150}ms`,
                  }}
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-2.5 top-6 w-4 h-4 rounded-full hidden sm:flex items-center justify-center"
                    style={{
                      background: exp.color,
                      boxShadow: `0 0 14px ${exp.color}70`,
                      border: "2px solid #060b14",
                    }}
                  >
                    {exp.current && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    )}
                  </div>

                  {/* Card */}
                  <div
                    className="relative rounded-2xl overflow-hidden group hover:-translate-y-0.5 transition-all duration-300"
                    style={{
                      background: "linear-gradient(135deg, #0d1a2e, #0a1628)",
                      border: "1px solid #1a2e40",
                      boxShadow: "0 4px 24px #00000060, inset 0 1px 0 #ffffff08",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${exp.color}40`
                      e.currentTarget.style.boxShadow = `0 8px 32px ${exp.color}15, inset 0 1px 0 #ffffff10`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#1a2e40"
                      e.currentTarget.style.boxShadow = "0 4px 24px #00000060, inset 0 1px 0 #ffffff08"
                    }}
                  >
                    {/* Left accent stripe */}
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                      style={{ background: `linear-gradient(to bottom, ${exp.color}, ${exp.color}30)` }}
                    />

                    <div className="pl-6 pr-5 py-5">
                      {/* Header row */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          {/* Company initial badge */}
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0"
                            style={{
                              background: `${exp.color}15`,
                              border: `1px solid ${exp.color}30`,
                              color: exp.color,
                            }}
                          >
                            {exp.initial}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="text-base font-bold text-white">{exp.title}</h4>
                              {exp.current && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/25 text-green-400 text-xs font-medium">
                                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                  Current
                                </span>
                              )}
                            </div>
                            <p className="text-sm font-semibold mt-0.5" style={{ color: exp.color }}>
                              {exp.company}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 flex-shrink-0">
                          <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-[#1a2a3a] px-2.5 py-1 rounded-full">
                            <Calendar size={10} />
                            {exp.period}
                          </span>
                          <span
                            className="text-xs px-2.5 py-1 rounded-full font-medium"
                            style={{
                              background: `${exp.color}15`,
                              color: exp.color,
                              border: `1px solid ${exp.color}30`,
                            }}
                          >
                            {exp.type}
                          </span>
                        </div>
                      </div>

                      {/* Points */}
                      <ul className="space-y-2">
                        {exp.points.map((p, j) => (
                          <li key={j} className="flex gap-2.5 text-sm text-gray-400 leading-relaxed">
                            <span
                              className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                              style={{ background: exp.color }}
                            />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div
          className="mb-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease 550ms",
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
              <GraduationCap size={17} className="text-violet-400" />
            </div>
            <h3 className="text-xl font-bold text-white">Education</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/20 to-transparent" />
          </div>

          {education.map((edu, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #0d1a2e, #0a1628)",
                border: "1px solid #1a2e40",
                boxShadow: "0 4px 24px #00000060, inset 0 1px 0 #ffffff08",
              }}
            >
              {/* Left accent stripe */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                style={{ background: `linear-gradient(to bottom, ${edu.color}, ${edu.color}30)` }}
              />

              <div className="pl-6 pr-5 py-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{
                        background: `${edu.color}15`,
                        border: `1px solid ${edu.color}30`,
                        color: edu.color,
                      }}
                    >
                      {edu.initial}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white">{edu.degree}</h4>
                      <p className="text-sm font-semibold mt-0.5" style={{ color: edu.color }}>
                        {edu.institution}
                      </p>
                      <p className="text-gray-500 text-xs mt-1.5 italic">{edu.detail}</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-[#1a2a3a] px-2.5 py-1 rounded-full self-start flex-shrink-0">
                    <Calendar size={10} />
                    {edu.period}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #0d1a2e, #0a1628)",
            border: "1px solid #1a2e40",
            boxShadow: "0 4px 24px #00000060, inset 0 1px 0 #ffffff08",
            opacity: isVisible ? 1 : 0,
            transition: "all 0.6s ease 700ms",
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
          <div className="px-6 py-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 mr-2">
              <Languages size={15} className="text-cyan-400" />
              <span className="text-sm font-medium text-gray-400">Languages</span>
            </div>
            {["English", "Bangla", "Hindi"].map((lang) => (
              <span
                key={lang}
                className="px-3 py-1 rounded-full bg-cyan-500/8 border border-cyan-500/20 text-cyan-300 text-sm font-medium"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
