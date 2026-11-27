"use client"

import { useRef } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { Calendar, GraduationCap, Languages } from "lucide-react"
import { EASE, Eyebrow, Reveal, Section, SplitWords } from "./motion"

const experiences = [
  {
    title: "Full Stack Engineer",
    company: "Async Software Limited",
    period: "Jan 2026 – Present",
    type: "Full-time",
    current: true,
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
    period: "Sep 2023 – Dec 2025",
    type: "Full-time",
    current: false,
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
    period: "Sep 2021 – Dec 2022",
    type: "Freelance",
    current: false,
    points: [
      "Developed and maintained web and mobile applications including eastgold.az and the Green Investment platform.",
      "Built responsive, pixel-perfect UIs with React.js and Tailwind CSS.",
      "Collaborated directly with clients to understand requirements and deliver custom solutions.",
      "Implemented SEO optimization and performance improvements across projects.",
    ],
  },
]

const education = {
  degree: "Bachelor of Science in Psychology",
  institution: "Eden Mohila College",
  period: "May 2019 – Jan 2024",
  detail: "Relevant coursework in Structural Design and Project Management.",
}

function TimelineItem({ exp, i }) {
  return (
    <div className="relative pl-10 sm:pl-16">
      {/* Dot — fills brown when the item reaches the middle of the screen */}
      <motion.span
        initial={{ scale: 0.6, backgroundColor: "#e4e4e7" }}
        whileInView={{ scale: 1, backgroundColor: "#a0602f" }}
        viewport={{ once: true, margin: "0px 0px -45% 0px" }}
        transition={{ duration: 0.5, ease: EASE }}
        className="absolute left-[7px] sm:left-[15px] top-8 w-[18px] h-[18px] rounded-full ring-[6px] ring-white"
      />

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.05 * i }}
        whileHover={{ y: -4 }}
        className="group rounded-2xl bg-surface-light-2 border border-transparent hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 p-6 sm:p-8 transition-[border-color,box-shadow] duration-300"
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-900">{exp.title}</h3>
              {exp.current && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary text-white text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Current
                </span>
              )}
            </div>
            <p className="text-primary font-semibold">{exp.company}</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-600 bg-white px-3 py-1.5 rounded-full">
              <Calendar size={12} />
              {exp.period}
            </span>
            <span className="text-xs px-3 py-1.5 rounded-full bg-zinc-900 text-white font-medium">{exp.type}</span>
          </div>
        </div>

        <ul className="space-y-2.5">
          {exp.points.map((p, j) => (
            <li key={j} className="flex gap-3 text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              {p}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  )
}

export default function Experience() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 0.7", "end 0.6"] })
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <Section id="experience" tone="light" shape="fall">
      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-14 grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
        {/* Left: stays in place while the timeline scrolls */}
        <div className="lg:sticky lg:top-28 space-y-4">
          <div className="mb-8">
            <Eyebrow index="03" tone="light">
              Journey
            </Eyebrow>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] mb-5">
              <SplitWords text="Experience & education" highlight={["education"]} />
            </h2>
            <p className="text-zinc-600 text-base sm:text-lg leading-relaxed max-w-md">
              Five years of building production apps — from freelance projects to leading features at a software
              company.
            </p>
          </div>

          {/* Education */}
          <Reveal>
            <div className="rounded-2xl bg-zinc-900 text-white p-6 sm:p-7">
              <div className="flex items-center justify-between mb-6">
                <span className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center">
                  <GraduationCap size={20} />
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-300 bg-white/10 px-3 py-1.5 rounded-full">
                  <Calendar size={12} />
                  {education.period}
                </span>
              </div>
              <p className="text-xs tracking-[0.25em] uppercase text-zinc-500 mb-2">Education</p>
              <h3 className="text-xl font-bold mb-1">{education.degree}</h3>
              <p className="text-primary-soft font-medium mb-2">{education.institution}</p>
              <p className="text-sm text-zinc-400">{education.detail}</p>
            </div>
          </Reveal>

          {/* Languages */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl bg-primary text-white p-6 sm:p-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-white text-primary flex items-center justify-center">
                  <Languages size={20} />
                </span>
                <p className="text-xs tracking-[0.25em] uppercase text-white/80">Languages</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["English", "Bangla", "Hindi"].map((lang) => (
                  <span key={lang} className="px-3.5 py-1.5 rounded-full bg-white/15 text-sm font-semibold">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: scrolling timeline */}
        <div ref={timelineRef} className="relative space-y-6">
          <div className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-[2px] bg-zinc-200 rounded-full" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-[2px] bg-primary rounded-full origin-top"
          />
          {experiences.map((exp, i) => (
            <TimelineItem key={exp.company} exp={exp} i={i} />
          ))}
        </div>
      </div>
    </Section>
  )
}
