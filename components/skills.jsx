"use client"

import { useEffect, useRef, useState } from "react"
import { Layers, Bot, ServerCog, Paintbrush2, Rocket } from "lucide-react"

const techStack = [
  { name: "JavaScript", img: "/javascript.png", color: "#f7df1e", category: "Language" },
  { name: "TypeScript", img: "/typescript.png", color: "#3178c6", category: "Language" },
  { name: "React JS", img: "/react.png", color: "#61dafb", category: "Frontend" },
  { name: "Next JS", img: "/nextjs.png", color: "#ffffff", category: "Frontend" },
  { name: "React Native", img: "/react.png", color: "#61dafb", category: "Mobile" },
  { name: "Tailwind CSS", img: "/tailwind.png", color: "#06b6d4", category: "Styling" },
  { name: "Node JS", img: "/nodejs.png", color: "#68a063", category: "Backend" },
  { name: "MongoDB", img: "/mongodb.png", color: "#47a248", category: "Database" },
  { name: "AWS", img: "/aws.png", color: "#ff9900", category: "Cloud" },
  { name: "Docker", img: "/docker.png", color: "#2496ed", category: "DevOps" },
  { name: "Firebase", img: "/firebase.png", color: "#ffca28", category: "Backend" },
  { name: "GitHub", img: "/git.png", color: "#ffffff", category: "DevOps" },
]

const expertise = [
  {
    title: "Full Stack Architecture",
    icon: Layers,
    color: "#00d4ff",
    desc: "Designing and developing scalable web and mobile applications with strong focus on performance, maintainability, and security.",
  },
  {
    title: "AI & Automation",
    icon: Bot,
    color: "#7c3aed",
    desc: "Building AI-powered products using OpenAI APIs, intelligent chatbots, workflow automation, and data-driven user experiences.",
  },
  {
    title: "System Architecture & APIs",
    icon: ServerCog,
    color: "#06b6d4",
    desc: "Creating robust backend systems, REST APIs, authentication flows, payment gateways, and real-time communication solutions.",
  },
  {
    title: "Product & UI/UX Design",
    icon: Paintbrush2,
    color: "#8b5cf6",
    desc: "Transforming business ideas into intuitive digital products through modern UI/UX design, prototyping, and AI-assisted creative workflows.",
  },
  {
    title: "Deployment & DevOps",
    icon: Rocket,
    color: "#22d3ee",
    desc: "Delivering production-ready apps through Git workflows, cloud infrastructure, CI/CD pipelines, and agile collaboration.",
  },
]

// SVG icons for techs without images
const TechIcon = ({ name, color }) => {
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2)
  return (
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
      style={{ background: `${color}20`, color, border: `1px solid ${color}40` }}
    >
      {initials}
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredSkill, setHoveredSkill] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-[#060b14] bg-grid relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Technical Expertise
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span className="text-gradient-cyan">Tech Stack</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Battle-tested technologies I use to build scalable, performant, and production-ready applications.
          </p>
        </div>

        {/* Tech grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4 mb-20">
          {techStack.map((tech, i) => (
            <div
              key={tech.name}
              className="card-glow rounded-2xl p-3 sm:p-4 flex flex-col items-center gap-2 cursor-pointer group"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.5s ease ${i * 60}ms`,
              }}
              onMouseEnter={() => setHoveredSkill(tech.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <div
                className="transition-transform duration-300 group-hover:scale-110"
                style={{ filter: hoveredSkill === tech.name ? `drop-shadow(0 0 8px ${tech.color}80)` : "none" }}
              >
                {tech.img ? (
                  <div className="w-10 h-10 relative flex items-center justify-center">
                    <img src={tech.img} alt={tech.name} className="w-9 h-9 object-contain" />
                  </div>
                ) : (
                  <TechIcon name={tech.name} color={tech.color} />
                )}
              </div>
              <span
                className="text-xs font-medium text-center leading-tight transition-colors duration-200"
                style={{ color: hoveredSkill === tech.name ? tech.color : "#9ca3af" }}
              >
                {tech.name}
              </span>
              <span
                className="text-[10px] px-1.5 py-0.5 rounded-full opacity-70"
                style={{ background: `${tech.color}15`, color: tech.color }}
              >
                {tech.category}
              </span>
            </div>
          ))}
        </div>

        {/* Core Expertise */}
        <div className="text-center mb-10">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">Core <span className="text-gradient-cyan">Expertise</span></h3>
          <p className="text-gray-400 text-sm">What I bring to every project</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {expertise.map((item, i) => (
            <div
              key={item.title}
              className="card-glow rounded-2xl p-5 group hover:-translate-y-1 transition-all duration-300"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.5s ease ${300 + i * 80}ms`,
              }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                >
                  <item.icon size={18} style={{ color: item.color }} />
                </div>
                <h4
                  className="font-semibold text-white text-sm leading-snug pt-1"
                  style={{ color: "white" }}
                >
                  {item.title}
                </h4>
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              <div
                className="mt-3 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
