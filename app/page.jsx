import Hero from "@/components/hero"
import Skills from "@/components/skills"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import Together from "@/components/together"
import Testimonials from "@/components/testimonials"
import Navigation from "@/components/navigation"
import SmoothScroll from "@/components/SmoothScroll"
import CustomCursor from "@/components/cursor"
import AIRobot from "@/components/robot"
import ResumeModal from "@/components/resume"
import Assistant from "@/components/assistant"
import { MotionProvider, ScrollProgress } from "@/components/motion"

// Section tones alternate: Hero (dark) → Skills (light) → Projects (dark) → Experience (light) → Testimonials (dark) → Together (video) → Contact (dark)
export default function Home() {
  return (
    <MotionProvider>
      <main className="min-h-screen pb-3">
        <SmoothScroll />
        <ScrollProgress />
        <CustomCursor />
        <Navigation />
        <AIRobot />
        <ResumeModal />
        <Assistant />
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Testimonials />
        <Together />
        <Contact />
      </main>
    </MotionProvider>
  )
}
