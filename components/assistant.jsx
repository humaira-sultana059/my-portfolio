"use client"

// "Ask Pixel" chat: answers questions about Humaira, her projects, the robot — or anything else.
// Uses /api/chat (Claude) when it's configured, otherwise Pixel's offline answers.

import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUp, ArrowUpRight, RotateCcw, X } from "lucide-react"
import RobotFigure from "./robot-figure"
import { localAnswer, SUGGESTIONS } from "./pixel-knowledge"
import { openResume } from "./resume"

export const openAssistant = (question) => window.dispatchEvent(new CustomEvent("assistant:open", { detail: { question } }))

const INTRO = {
  role: "assistant",
  content: "Beep! I'm Pixel 🤖 Ask me anything — about Humaira, her projects, her stack, how to hire her, or about me.",
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

export function PixelAvatar({ size = 40 }) {
  return (
    <span className="relative shrink-0 rounded-full overflow-hidden bg-[#2a2a2e] ring-1 ring-white/10" style={{ width: size, height: size }}>
      <span className="absolute left-1/2 -translate-x-1/2" style={{ top: size * 0.08, width: size * 0.95, height: size * 1.27 }}>
        <RobotFigure mood="happy" />
      </span>
    </span>
  )
}

export default function Assistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([INTRO])
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const apiOk = useRef(null) // null = unknown, false = use offline answers
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const messagesRef = useRef(messages)
  messagesRef.current = messages

  // Phones: keep the panel inside the part of the screen the keyboard leaves visible
  // (window.visualViewport shrinks when the keyboard opens), so the input never hides behind it.
  const [vv, setVv] = useState(null)
  useEffect(() => {
    if (!open || !window.visualViewport) return
    const v = window.visualViewport
    const update = () => {
      if (window.innerWidth >= 640) return setVv(null)
      setVv({ top: v.offsetTop, height: v.height })
      const el = listRef.current
      if (el) el.scrollTop = el.scrollHeight
    }
    update()
    v.addEventListener("resize", update)
    v.addEventListener("scroll", update)
    return () => {
      v.removeEventListener("resize", update)
      v.removeEventListener("scroll", update)
      setVv(null)
    }
  }, [open])

  const patchLast = (fn) =>
    setMessages((m) => {
      const copy = m.slice()
      copy[copy.length - 1] = fn(copy[copy.length - 1])
      return copy
    })

  const typeOut = async (text) => {
    for (let i = 3; i <= text.length + 2; i += 3) {
      patchLast((msg) => ({ ...msg, content: text.slice(0, i) }))
      await sleep(14)
    }
  }

  const askClaude = async (history) => {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
    })
    if (res.status === 503 || res.status === 404 || res.status >= 500) {
      apiOk.current = false
      return null
    }
    if (!res.ok) {
      const { error } = await res.json().catch(() => ({}))
      return error || "Something went wrong — try again?"
    }
    apiOk.current = true
    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let text = ""
    for (;;) {
      const { value, done } = await reader.read()
      if (done) break
      text += decoder.decode(value, { stream: true })
      if (text.includes("[[offline]]")) return null
      patchLast((msg) => ({ ...msg, content: text }))
    }
    return text.trim() || null
  }

  const send = useCallback(
    async (raw) => {
      const q = raw.trim()
      if (!q || busy) return
      setInput("")
      setBusy(true)
      const history = [...messagesRef.current.filter((m) => m !== INTRO), { role: "user", content: q }]
      setMessages((m) => [...m, { role: "user", content: q }, { role: "assistant", content: "", pending: true }])

      let answer = null
      let go
      if (apiOk.current !== false) {
        try {
          answer = await askClaude(history)
        } catch {
          answer = null
        }
      }
      if (!answer) {
        await sleep(550)
        const local = localAnswer(q)
        answer = local.text
        go = local.go
        patchLast((msg) => ({ ...msg, pending: false, content: "" }))
        await typeOut(answer)
      }
      patchLast((msg) => ({ ...msg, pending: false, content: answer, go }))
      setBusy(false)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [busy],
  )
  const sendRef = useRef(send)
  sendRef.current = send

  // Open from anywhere (hero robot, corner robot, nav…), optionally with a question
  useEffect(() => {
    const h = (e) => {
      setOpen(true)
      const q = e.detail?.question
      if (q) setTimeout(() => sendRef.current(q), 350)
    }
    window.addEventListener("assistant:open", h)
    return () => window.removeEventListener("assistant:open", h)
  }, [])

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("assistant:state", { detail: open }))
  }, [open])

  useEffect(() => {
    if (!open) return
    // focus the input on desktop only; on phones it would pop the keyboard up straight away
    const t = setTimeout(() => {
      if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus({ preventScroll: true })
    }, 300)
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
  }, [messages])

  const close = () => {
    setOpen(false)
  }

  const runAction = (go) => {
    close()
    if (go.resume) return openResume()
    const el = document.querySelector(go.target)
    if (!el) return
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -24, duration: 1.4 })
    else el.scrollIntoView({ behavior: "smooth" })
  }

  const reset = () => {
    setMessages([INTRO])
  }

  const showSuggestions = messages.length <= 3 && !busy

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Ask Pixel, the AI assistant"
          initial={{ opacity: 0, y: 30, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.92 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          style={vv ? { top: vv.top + 12, bottom: "auto", height: Math.min(vv.height - 24, 620) } : undefined}
          className="fixed z-[80] inset-x-3 bottom-3 h-[min(78svh,620px)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[390px] origin-bottom-right flex flex-col rounded-[1.75rem] bg-[#18181b]/97 backdrop-blur-xl border border-white/10 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.85)] text-white overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
            <PixelAvatar size={42} />
            <div className="flex-1 min-w-0">
              <p className="font-semibold leading-tight">
                Ask <span className="text-primary-soft">Pixel</span>
              </p>
              <p className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Humaira&apos;s AI assistant
              </p>
            </div>
            <button onClick={reset} aria-label="Start over" title="Start over" className="w-9 h-9 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10">
              <RotateCcw size={15} />
            </button>
            <button onClick={close} aria-label="Close chat" className="w-9 h-9 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10">
              <X size={17} />
            </button>
          </div>

          {/* Messages */}
          <div ref={listRef} data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 space-y-4" aria-live="polite">
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "assistant" && <PixelAvatar size={28} />}
                <div className="max-w-[80%]">
                  <div
                    className={`px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user" ? "bg-rose text-white rounded-[1.2rem] rounded-br-md" : "bg-white/[0.07] text-zinc-100 rounded-[1.2rem] rounded-tl-md"
                    }`}
                  >
                    {m.pending && !m.content ? (
                      <span className="inline-flex gap-1 py-1.5" aria-label="Pixel is typing">
                        {[0, 1, 2].map((d) => (
                          <motion.span
                            key={d}
                            className="w-1.5 h-1.5 rounded-full bg-primary-soft"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.12 }}
                          />
                        ))}
                      </span>
                    ) : (
                      m.content
                    )}
                  </div>
                  {m.go && (
                    <button onClick={() => runAction(m.go)} className="mt-2 btn btn-outline-light btn-sm !py-1.5 !text-xs">
                      {m.go.label} <ArrowUpRight size={13} />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}

            {showSuggestions && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-wrap gap-2 pt-1 pl-9">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="px-3 py-1.5 rounded-full border border-white/15 text-xs text-zinc-300 hover:bg-white hover:text-zinc-900 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="p-3 border-t border-white/10"
          >
            <div className="flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/10 focus-within:border-white/30 pl-4 pr-1.5 py-1.5 transition-colors">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={600}
                placeholder="Ask about Humaira, projects, or me…"
                aria-label="Your question"
                className="flex-1 bg-transparent text-base sm:text-sm placeholder:text-zinc-500 outline-none min-w-0"
              />
              <button
                type="submit"
                disabled={!input.trim() || busy}
                aria-label="Send"
                className="w-9 h-9 rounded-full bg-rose hover:bg-rose-hover disabled:opacity-40 disabled:hover:bg-rose flex items-center justify-center transition-colors"
              >
                <ArrowUp size={17} />
              </button>
            </div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
