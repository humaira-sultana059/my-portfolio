"use client"

// Pixel standing in the hero: poke it, drag it, make it dance, ask for a joke or a fact,
// or open the chat. It talks in a speech bubble, and out loud (female voice) when voice is on.

import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useAnimationControls, useMotionValue, useSpring } from "framer-motion"
import { Laugh, MessageCircle, Music2, Sparkles, Volume2, VolumeX } from "lucide-react"
import RobotFigure from "./robot-figure"
import { openAssistant } from "./assistant"
import { canSpeak, speak, stopSpeaking, useVoice } from "./voice"

const GREET = "Hi, I'm Pixel — Humaira's robot sidekick! Poke me, drag me, or ask me anything."

const POKES = [
  { line: "Hehe, that tickles!", act: "giggle", mood: "happy", pose: "cheer" },
  { line: "Beep boop! Hello, human 👋", act: "jump", mood: "happy", pose: "wave" },
  { line: "Wheee — watch this spin!", act: "spin", mood: "surprised", pose: "cheer" },
  { line: "Aww, I like you too.", act: "giggle", mood: "love", pose: "hug", fx: "hearts" },
  { line: "Careful! I'm made of 100% clean code.", act: "jump", mood: "surprised", pose: "rest" },
  { line: "Psst… Humaira built me with React and Framer Motion.", act: "giggle", mood: "happy", pose: "think" },
]

const JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs.",
  "A SQL query walks into a bar, sees two tables and asks: may I join you?",
  "There are 10 kinds of people: those who understand binary and those who don't.",
  "Why did the React component feel lonely? Nobody lifted its state up.",
  "My favourite workout? Running npm install.",
  "I asked Humaira for a joke about UDP. She sent it, but I'm not sure I got it.",
  "Debugging is like being a detective in a crime movie where you're also the culprit.",
]

const FACTS = [
  "Humaira has been building web and mobile apps for more than five years.",
  "She's a Senior Software Engineer at Async Software.",
  "She built Solvemeet's real-time chat and video calls with Socket.io and LiveKit.",
  "Fun fact: she studied Psychology — that's why her interfaces feel so human.",
  "She speaks English, Bangla and Hindi.",
  "Eastgold has four role dashboards — admin, manager, cashier and salesperson. She built them all.",
  "She's open to new opportunities. Hint, hint!",
]

const IDLE = [
  "Scroll down — the projects room is my favourite place.",
  "Try dragging me around. I don't bite. I don't even have teeth.",
  "Got a question about Humaira? Tap 'Ask me'.",
  "Still here! Just hovering politely.",
  "Want to see me dance? There's a button for that.",
]

const BODY = {
  idle: { y: [0, -10, 0], rotate: 0, rotateY: 0, scaleY: 1, transition: { duration: 3.4, repeat: Infinity, ease: "easeInOut" } },
  jump: { y: [0, -70, 0, -22, 0], scaleY: [1, 1.05, 0.9, 1.02, 1], rotate: 0, rotateY: 0, transition: { duration: 0.95, ease: "easeOut" } },
  spin: { rotateY: [0, 360], y: [0, -36, 0], rotate: 0, scaleY: 1, transition: { duration: 0.95, ease: "easeInOut" } },
  giggle: { rotate: [0, -7, 7, -7, 7, 0], y: [0, -6, 0, -6, 0, 0], rotateY: 0, scaleY: 1, transition: { duration: 0.7 } },
  dance: { rotate: [-9, 9, -9], y: [0, -14, 0], rotateY: 0, scaleY: 1, transition: { duration: 0.6, repeat: Infinity, ease: "easeInOut" } },
  dizzy: { rotate: [-12, 12, -12], y: 0, rotateY: 0, scaleY: 1, transition: { duration: 0.8, repeat: Infinity, ease: "easeInOut" } },
  sleep: { y: [0, 3, 0], rotate: 4, rotateY: 0, scaleY: 1, transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } },
}

const pick = (list, last) => {
  let item
  do item = list[Math.floor(Math.random() * list.length)]
  while (list.length > 1 && item === last)
  return item
}

let fxId = 0

export default function HeroRobot({ ready }) {
  const [mood, setMood] = useState("idle")
  const [pose, setPose] = useState("rest")
  const [talking, setTalking] = useState(false)
  const [blink, setBlink] = useState(false)
  const [bubble, setBubble] = useState(null)
  const [fx, setFx] = useState([])
  const [voiceOn, setVoiceOn] = useVoice()
  const [voiceSupported, setVoiceSupported] = useState(false)

  const body = useAnimationControls()
  const ref = useRef(null)
  const stageRef = useRef(null)
  const timers = useRef({})
  const lastLine = useRef(null)
  const pokes = useRef([])
  const lastActive = useRef(Date.now())
  const inView = useRef(true)
  const busy = useRef(false)
  const dragged = useRef(0)

  const ex = useMotionValue(0)
  const ey = useMotionValue(0)
  const eyeX = useSpring(ex, { stiffness: 220, damping: 20 })
  const eyeY = useSpring(ey, { stiffness: 220, damping: 20 })

  const later = (key, fn, ms) => {
    clearTimeout(timers.current[key])
    timers.current[key] = setTimeout(fn, ms)
  }

  useEffect(() => setVoiceSupported(canSpeak()), [])
  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), [])

  const play = useCallback(
    async (act) => {
      await body.start(BODY[act])
      if (!["dance", "dizzy", "sleep", "idle"].includes(act)) body.start(BODY.idle)
    },
    [body],
  )

  const burst = (kind, count = 6) => {
    const items = Array.from({ length: count }, (_, i) => ({ id: ++fxId, kind, i, x: (Math.random() - 0.5) * 120, d: Math.random() * 0.4 }))
    setFx((f) => [...f, ...items])
    setTimeout(() => setFx((f) => f.filter((p) => !items.includes(p))), 2200)
  }

  /** Show a line in the bubble, speak it if voice is on, and move the mouth meanwhile */
  const say = useCallback((line, { hold } = {}) => {
    lastLine.current = line
    setBubble(line)
    const readMs = Math.max(2600, line.length * 62)
    const spoken = speak(line, {
      onStart: () => setTalking(true),
      onEnd: () => {
        setTalking(false)
        later("bubble", () => setBubble(null), 1400)
      },
    })
    if (!spoken) {
      setTalking(true)
      later("talk", () => setTalking(false), Math.min(readMs * 0.6, 3200))
    }
    later("bubble", () => setBubble(null), (hold || readMs) + (spoken ? 6000 : 0))
  }, [])

  const settle = (ms = 2600) =>
    later(
      "settle",
      () => {
        setMood("idle")
        setPose("rest")
        busy.current = false
        play("idle")
      },
      ms,
    )

  const wake = () => {
    lastActive.current = Date.now()
    if (mood === "sleep") {
      setMood("idle")
      play("idle")
    }
  }

  /* ------------------------------ interactions ------------------------------ */

  const poke = () => {
    if (Date.now() - dragged.current < 400) return // the click that ends a drag isn't a poke
    wake()
    busy.current = true
    const now = Date.now()
    pokes.current = [...pokes.current.filter((t) => now - t < 2500), now]
    if (pokes.current.length >= 5) {
      pokes.current = []
      setMood("dizzy")
      setPose("rest")
      play("dizzy")
      burst("stars", 5)
      say("Whoa… too many pokes… I can see stack traces 😵")
      return settle(3200)
    }
    const r = pick(POKES, POKES.find((p) => p.line === lastLine.current))
    setMood(r.mood)
    setPose(r.pose)
    play(r.act)
    if (r.fx) burst(r.fx)
    say(r.line)
    settle(2400)
  }

  const dance = () => {
    wake()
    busy.current = true
    setMood("happy")
    setPose("dance")
    play("dance")
    burst("notes", 8)
    later("notes", () => burst("notes", 8), 1600)
    say(pick(["Dance break! 🎶", "Beep-boop-bop, I've got the moves!", "This is my favourite song. It's in binary."], lastLine.current))
    settle(4600)
  }

  const joke = () => {
    wake()
    busy.current = true
    setMood("idle")
    setPose("think")
    const j = pick(JOKES, lastLine.current)
    say(j)
    later("punch", () => {
      setMood("happy")
      setPose("cheer")
      play("giggle")
    }, Math.min(j.length * 45, 3800))
    settle(Math.max(j.length * 62, 4200))
  }

  const fact = () => {
    wake()
    busy.current = true
    setMood("happy")
    setPose("wave")
    say(pick(FACTS, lastLine.current))
    burst("sparkles", 5)
    settle(3600)
  }

  const ask = () => {
    wake()
    setMood("happy")
    setPose("wave")
    openAssistant()
    settle(1600)
  }

  /* -------------------------------- ambience -------------------------------- */

  // Greet once the page has loaded
  useEffect(() => {
    if (!ready) return
    body.start(BODY.idle)
    const t = setTimeout(() => {
      setMood("happy")
      setPose("wave")
      say(GREET, { hold: 6500 })
      settle(3000)
    }, 2300)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready])

  // Eyes follow the cursor; any movement keeps Pixel awake
  useEffect(() => {
    const move = (e) => {
      lastActive.current = Date.now()
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height * 0.3)
      const d = Math.hypot(dx, dy) || 1
      ex.set((dx / d) * Math.min(6, d / 30))
      ey.set((dy / d) * Math.min(5, d / 30))
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [ex, ey])

  // Blink
  useEffect(() => {
    let t
    const loop = () => {
      t = setTimeout(() => {
        setBlink(true)
        setTimeout(() => setBlink(false), 130)
        loop()
      }, 2200 + Math.random() * 3200)
    }
    loop()
    return () => clearTimeout(t)
  }, [])

  // Only chatter while visible
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting), { threshold: 0.3 })
    if (stageRef.current) io.observe(stageRef.current)
    return () => io.disconnect()
  }, [])

  // Every so often Pixel says something on its own; after a long quiet spell it dozes off
  const idleRef = useRef({})
  idleRef.current = { say, mood, play }
  useEffect(() => {
    if (!ready) return
    const t = setInterval(() => {
      const { say: s, mood: m, play: p } = idleRef.current
      const quiet = Date.now() - lastActive.current
      if (!inView.current || document.hidden || busy.current || m === "sleep") return
      if (quiet > 45000) {
        setMood("sleep")
        setPose("rest")
        p("sleep")
        setBubble(null)
        return
      }
      if (Math.random() < 0.6) s(pick(IDLE, lastLine.current))
    }, 19000)
    return () => clearInterval(t)
  }, [ready])

  // Mouth moves while the chat is reading an answer aloud
  useEffect(() => {
    const h = (e) => setTalking(e.detail)
    window.addEventListener("pixel:talking", h)
    return () => window.removeEventListener("pixel:talking", h)
  }, [])

  const controls = [
    { label: "Dance", icon: Music2, onClick: dance },
    { label: "Joke", icon: Laugh, onClick: joke },
    { label: "Fun fact", icon: Sparkles, onClick: fact },
  ]

  return (
    <div ref={stageRef} className="relative flex flex-col items-center">
      {/* Speech bubble */}
      <div className="absolute bottom-full left-[30%] sm:left-[34%] mb-1 w-[min(62vw,240px)] z-30 pointer-events-none">
        <AnimatePresence mode="wait">
          {bubble && (
            <motion.p
              key={bubble}
              role="status"
              initial={{ opacity: 0, y: 10, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="relative origin-bottom-left px-4 py-3 rounded-2xl rounded-bl-sm bg-[#fbf6ef] text-zinc-800 text-[13px] sm:text-sm leading-snug shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)]"
            >
              {bubble}
              <span className="absolute -bottom-1.5 left-0 w-3 h-3 bg-[#fbf6ef] [clip-path:polygon(0_0,100%_0,0_100%)]" />
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Robot (drag me!) */}
      <motion.div
        drag
        dragSnapToOrigin
        dragElastic={0.5}
        dragConstraints={{ left: -160, right: 160, top: -180, bottom: 40 }}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
        onDragStart={() => {
          wake()
          busy.current = true
          setMood("surprised")
          setPose("cheer")
          say("Wheeee! 🚀")
        }}
        onDragEnd={() => {
          dragged.current = Date.now()
          setMood("happy")
          setPose("rest")
          later("home", () => say("Phew — home sweet home."), 500)
          settle(2000)
        }}
        whileDrag={{ scale: 1.08, cursor: "grabbing" }}
        className="relative z-20 w-full touch-none cursor-grab"
        style={{ perspective: 600 }}
      >
        <motion.button
          ref={ref}
          type="button"
          onClick={poke}
          onMouseEnter={() => {
            wake()
            if (!busy.current) {
              setMood("happy")
              setPose("wave")
            }
          }}
          onMouseLeave={() => {
            if (!busy.current) {
              setMood("idle")
              setPose("rest")
            }
          }}
          animate={body}
          aria-label="Pixel the robot — click to poke, drag to move"
          className="block w-full aspect-[160/214] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft rounded-3xl"
        >
          <RobotFigure mood={mood} pose={pose} talking={talking} blink={blink} eyeX={eyeX} eyeY={eyeY} glowing={talking} />
        </motion.button>

        {/* particles */}
        <div className="absolute inset-x-0 top-0 h-1/2 pointer-events-none" aria-hidden>
          <AnimatePresence>
            {fx.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 0, x: 0, y: 20, scale: 0.4 }}
                animate={
                  p.kind === "stars"
                    ? { opacity: [0, 1, 1, 0], x: [0, Math.cos(p.i * 1.25) * 60, Math.cos(p.i * 1.25 + 3) * 60], y: [0, -10 + Math.sin(p.i) * 14, -10], scale: 1 }
                    : { opacity: [0, 1, 0], x: p.x, y: -90 - Math.random() * 40, scale: 1, rotate: p.x / 3 }
                }
                transition={{ duration: 1.8, delay: p.d, ease: "easeOut" }}
                className={`absolute left-1/2 top-1/3 text-lg ${
                  p.kind === "hearts" ? "text-rose" : p.kind === "stars" ? "text-[#f1d7b8]" : "text-primary-soft"
                }`}
              >
                {p.kind === "hearts" ? "♥" : p.kind === "notes" ? (p.i % 2 ? "♪" : "♫") : "✦"}
              </motion.span>
            ))}
          </AnimatePresence>
          <AnimatePresence>
            {mood === "sleep" && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute right-[12%] top-0 font-bold text-primary-soft">
                {["z", "Z"].map((z, k) => (
                  <motion.span
                    key={k}
                    className="absolute"
                    style={{ fontSize: 13 + k * 6, left: k * 11 }}
                    animate={{ y: [0, -18], opacity: [0, 1, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: k * 1 }}
                  >
                    {z}
                  </motion.span>
                ))}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Hover shadow on the floor */}
      <motion.span
        aria-hidden
        animate={{ scaleX: [1, 0.82, 1], opacity: [0.55, 0.35, 0.55] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        className="-mt-1 w-[62%] h-3 rounded-[50%] bg-black/60 blur-[6px]"
      />

      {/* Playground controls */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute top-full mt-4 left-0 flex flex-wrap gap-1.5 w-[min(86vw,420px)] z-30"
      >
        {controls.map(({ label, icon: Icon, onClick }) => (
          <button
            key={label}
            onClick={onClick}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-xs text-zinc-300 hover:bg-white hover:text-zinc-900 hover:border-white transition-colors"
          >
            <Icon size={13} /> {label}
          </button>
        ))}
        <button onClick={ask} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose hover:bg-rose-hover text-xs font-semibold text-white transition-colors">
          <MessageCircle size={13} /> Ask me
        </button>
        {voiceSupported && (
          <button
            onClick={() => {
              const next = !voiceOn
              setVoiceOn(next)
              if (next) speak("Yay, I can talk now!", { onStart: () => setTalking(true), onEnd: () => setTalking(false) })
              else stopSpeaking()
            }}
            aria-label={voiceOn ? "Mute Pixel" : "Let Pixel talk"}
            title={voiceOn ? "Voice on" : "Voice off"}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/15 text-zinc-300 hover:bg-white hover:text-zinc-900 transition-colors"
          >
            {voiceOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
        )}
      </motion.div>
    </div>
  )
}
