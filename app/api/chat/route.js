// Pixel's chat endpoint: streams Claude's reply as plain text.
// Needs the `@anthropic-ai/sdk` package and an ANTHROPIC_API_KEY environment variable.
// Without them it answers 503 and the browser falls back to Pixel's offline answers.

import { SYSTEM_PROMPT } from "@/components/pixel-knowledge"

// Loaded at request time so the site still builds and runs before the package is installed
let sdk
async function loadAnthropic() {
  if (sdk === undefined) {
    try {
      sdk = (await import(/* webpackIgnore: true */ "@anthropic-ai/sdk")).default
    } catch {
      sdk = null
    }
  }
  return sdk
}

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const MAX_TURNS = 12 // only the most recent messages are sent
const MAX_CHARS = 1200 // per message
const RATE = { windowMs: 60_000, max: 15 } // per visitor IP

const hits = new Map()
function limited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE.windowMs)
  list.push(now)
  hits.set(ip, list)
  if (hits.size > 5000) hits.clear()
  return list.length > RATE.max
}

const json = (body, status) => Response.json(body, { status })

function cleanMessages(raw) {
  if (!Array.isArray(raw)) return null
  const msgs = raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
    .slice(-MAX_TURNS)
  while (msgs.length && msgs[0].role !== "user") msgs.shift()
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null
  return msgs
}

export async function POST(request) {
  if (!process.env.ANTHROPIC_API_KEY) return json({ error: "offline" }, 503)
  const Anthropic = await loadAnthropic()
  if (!Anthropic) return json({ error: "offline" }, 503)

  const ip = (request.headers.get("x-forwarded-for") || "local").split(",")[0].trim()
  if (limited(ip)) return json({ error: "Too many messages — give Pixel a minute to cool down." }, 429)

  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: "Invalid request" }, 400)
  }
  const messages = cleanMessages(body?.messages)
  if (!messages) return json({ error: "Invalid messages" }, 400)

  const client = new Anthropic()
  const stream = client.beta.messages.stream({
    model: "claude-opus-5-5",
    max_tokens: 2048,
    output_config: { effort: "low" },
    // If Claude declines a request for safety reasons, the API retries it on a fallback model
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: SYSTEM_PROMPT,
    messages,
  })

  const encoder = new TextEncoder()
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text))
          }
        }
        const final = await stream.finalMessage()
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode("Beep… I can't help with that one. Ask me something about Humaira's work instead?"))
        }
      } catch (error) {
        if (error instanceof Anthropic.RateLimitError) {
          controller.enqueue(encoder.encode("I'm getting a lot of questions right now — try again in a moment!"))
        } else if (error instanceof Anthropic.APIError) {
          console.error(`Pixel chat API error ${error.status}:`, error.message)
          controller.enqueue(encoder.encode("[[offline]]"))
        } else {
          console.error("Pixel chat error:", error)
          controller.enqueue(encoder.encode("[[offline]]"))
        }
      } finally {
        controller.close()
      }
    },
    cancel() {
      stream.abort()
    },
  })

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  })
}
