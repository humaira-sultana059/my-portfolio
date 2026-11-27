"use client"

/*
 * Calm background: thin silk-like wave lines drifting slowly sideways.
 * Replaces the old brown glow circles. Each path repeats every `L` units, so shifting
 * it by exactly one period loops seamlessly. Pure SVG + CSS (no JS animation loop).
 */

const W = 1440
const H = 800
const L = 480 // wave period in viewBox units

function wave(y, amp, phase) {
  let d = `M ${-L + phase} ${y}`
  let up = true
  for (let x = -L + phase; x < W + L; x += L / 2) {
    d += ` Q ${x + L / 4} ${y + (up ? -amp : amp)} ${x + L / 2} ${y}`
    up = !up
  }
  return d
}

// [y, amplitude, phase, drift duration (s), opacity]
const LINES = [
  [190, 26, 0, 46, 0.55],
  [230, 34, 60, 52, 0.4],
  [270, 42, 120, 58, 0.5],
  [310, 50, 180, 64, 0.35],
  [350, 58, 240, 70, 0.45],
  [390, 64, 300, 76, 0.3],
  [430, 70, 360, 82, 0.4],
  [470, 76, 420, 88, 0.25],
]

export default function FlowLines({ tone = "dark", className = "", strength = 1 }) {
  const stroke = tone === "dark" ? "#ffffff" : "#18181b"
  const base = (tone === "dark" ? 0.11 : 0.08) * strength
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    >
      <defs>
        {/* fade the lines out towards the left/right edges */}
        <linearGradient id={`flow-fade-${tone}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.25" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.75" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`flow-mask-${tone}`}>
          <rect width={W} height={H} fill={`url(#flow-fade-${tone})`} />
        </mask>
      </defs>
      <g mask={`url(#flow-mask-${tone})`}>
        {LINES.map(([y, amp, phase, dur, o], i) => (
          <path
            key={i}
            className="flow-line"
            d={wave(y, amp, phase)}
            fill="none"
            stroke={stroke}
            strokeOpacity={base * o * 2}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            style={{
              "--dur": `${dur}s`,
              "--shift": `${i % 2 ? L : -L}px`,
            }}
          />
        ))}
      </g>
    </svg>
  )
}
