"use client"

// Programming background, built in plain HTML/CSS: columns of syntax-coloured code (in the style
// of a dark editor) drift slowly upwards at different speeds, and one line types itself out live.

import { useEffect, useState } from "react"

// token colours
const C = {
  k: "text-[#e3204f]", // keywords
  f: "text-[#7ec8f0]", // functions / components
  s: "text-[#d6a06a]", // strings
  c: "text-zinc-600 italic", // comments
  p: "text-zinc-400", // punctuation / plain
  n: "text-[#c792ea]", // numbers / booleans
}

// Each line is a list of [token type, text]
const FILES = [
  [
    [["c", "// realtime.ts — chat + calls"]],
    [["k", "import "], ["p", "{ io } "], ["k", "from "], ["s", '"socket.io-client"']],
    [["k", "import "], ["p", "{ Room } "], ["k", "from "], ["s", '"livekit-client"']],
    [],
    [["k", "export async function "], ["f", "joinCall"], ["p", "(roomId, token) {"]],
    [["p", "  "], ["k", "const "], ["p", "room = "], ["k", "new "], ["f", "Room"], ["p", "({ adaptiveStream: "], ["n", "true"], ["p", " })"]],
    [["p", "  "], ["k", "await "], ["p", "room."], ["f", "connect"], ["p", "(LIVEKIT_URL, token)"]],
    [["p", "  socket."], ["f", "emit"], ["p", "("], ["s", '"call:joined"'], ["p", ", { roomId })"]],
    [["p", "  "], ["k", "return "], ["p", "room"]],
    [["p", "}"]],
    [],
    [["p", "socket."], ["f", "on"], ["p", "("], ["s", '"message"'], ["p", ", (msg) => {"]],
    [["p", "  "], ["f", "setMessages"], ["p", "((m) => [...m, msg])"]],
    [["p", "})"]],
  ],
  [
    [["c", "// Dashboard.tsx"]],
    [["k", "export function "], ["f", "Dashboard"], ["p", "({ portfolio }) {"]],
    [["p", "  "], ["k", "const "], ["p", "{ data } = "], ["f", "useQuery"], ["p", "({"]],
    [["p", "    queryKey: ["], ["s", '"projects"'], ["p", ", portfolio.id],"]],
    [["p", "    queryFn: () => api."], ["f", "projects"], ["p", "(portfolio.id),"]],
    [["p", "  })"]],
    [],
    [["p", "  "], ["k", "return "], ["p", "("]],
    [["p", "    <"], ["f", "Grid"], ["p", " cols={"], ["n", "3"], ["p", "}>"]],
    [["p", "      {data?."], ["f", "map"], ["p", "((p) => ("]],
    [["p", "        <"], ["f", "ProjectCard"], ["p", " key={p.id} {...p} />"]],
    [["p", "      ))}"]],
    [["p", "    </"], ["f", "Grid"], ["p", ">"]],
    [["p", "  )"]],
    [["p", "}"]],
  ],
  [
    [["c", "// routes/reminders.js"]],
    [["p", "router."], ["f", "post"], ["p", "("], ["s", '"/reminders"'], ["p", ", "], ["f", "auth"], ["p", ", "], ["k", "async "], ["p", "(req, res) => {"]],
    [["p", "  "], ["k", "const "], ["p", "{ title, dueAt, type } = req.body"]],
    [["p", "  "], ["k", "const "], ["p", "ref = "], ["k", "await "], ["p", "db."], ["f", "collection"], ["p", "("], ["s", '"reminders"'], ["p", ")"]],
    [["p", "    ."], ["f", "add"], ["p", "({ title, dueAt, type, uid: req.user.id })"]],
    [["p", "  res."], ["f", "status"], ["p", "("], ["n", "201"], ["p", ")."], ["f", "json"], ["p", "({ id: ref.id })"]],
    [["p", "})"]],
    [],
    [["c", "// role-based access"]],
    [["k", "const "], ["p", "can = (user, action) =>"]],
    [["p", "  ROLES[user.role]?."], ["f", "includes"], ["p", "(action) ?? "], ["n", "false"]],
    [],
    [["p", "stripe.paymentIntents."], ["f", "create"], ["p", "({ amount, currency: "], ["s", '"usd"'], ["p", " })"]],
  ],
  [
    [["c", "// ai/assistant.ts"]],
    [["k", "const "], ["p", "reply = "], ["k", "await "], ["p", "client.messages."], ["f", "create"], ["p", "({"]],
    [["p", "  model,"]],
    [["p", "  system: "], ["s", '"You help users plan their day."'], ["p", ","]],
    [["p", "  messages: history,"]],
    [["p", "})"]],
    [],
    [["k", "export default function "], ["f", "App"], ["p", "() {"]],
    [["p", "  "], ["k", "return "], ["p", "<"], ["f", "Stack.Navigator"], ["p", " screenOptions={{ animation: "], ["s", '"fade"'], ["p", " }}>"]],
    [["p", "    <"], ["f", "Stack.Screen"], ["p", " name="], ["s", '"Home"'], ["p", " component={"], ["f", "Home"], ["p", "} />"]],
    [["p", "    <"], ["f", "Stack.Screen"], ["p", " name="], ["s", '"Tasks"'], ["p", " component={"], ["f", "Tasks"], ["p", "} />"]],
    [["p", "  </"], ["f", "Stack.Navigator"], ["p", ">"]],
    [["p", "}"]],
  ],
]

const TYPED = "const future = await humaira.build(yourIdea) // ✨"

function Code({ lines }) {
  return lines.map((line, i) => (
    <div key={i} className="whitespace-pre h-[1.7em]">
      {line.map(([t, text], j) => (
        <span key={j} className={C[t]}>
          {text}
        </span>
      ))}
    </div>
  ))
}

function Column({ lines, duration, offset, className = "" }) {
  // two identical halves (each the file repeated 4×, taller than any screen) so the upward
  // drift by 50% loops seamlessly
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="code-drift" style={{ animationDuration: `${duration}s`, animationDelay: `${-offset}s` }}>
        {[0, 1].map((k) => (
          <div key={k}>
            <Code lines={[...lines, [], ...lines, [], ...lines, [], ...lines, []]} />
          </div>
        ))}
      </div>
    </div>
  )
}

function TypingLine() {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(TYPED.length)
    const t = setInterval(() => setN((v) => (v >= TYPED.length + 30 ? 0 : v + 1)), 70)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="whitespace-pre text-zinc-200">
      <span className="text-zinc-600 mr-4 select-none">42</span>
      {TYPED.slice(0, n)}
      <span className="inline-block w-[0.55em] h-[1.1em] align-[-0.15em] bg-[#e3204f] code-caret" />
    </div>
  )
}

export default function CodeBackground() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#141416] font-mono text-[11px] sm:text-[13px] leading-[1.7] pointer-events-none select-none">
      <div className="absolute inset-0 grid grid-cols-2 lg:grid-cols-4 gap-8 px-6 opacity-70">
        {FILES.map((lines, i) => (
          <Column key={i} lines={lines} duration={38 + i * 9} offset={i * 7} className={i > 1 ? "hidden lg:block" : ""} />
        ))}
      </div>
      {/* live typing line, right side */}
      <div className="absolute right-[6%] bottom-[22%] hidden md:block rounded-lg bg-black/50 border border-white/10 px-4 py-2 text-[13px] sm:text-sm backdrop-blur-sm">
        <TypingLine />
      </div>
    </div>
  )
}
