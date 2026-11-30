"use client"

/*
 * Calm background: thin silk-like wave lines drifting slowly sideways.
 *
 * Performance: the lines themselves never move. The whole <svg> (one period wider than the
 * frame) slides sideways with a CSS transform, which the GPU does for free, and the soft
 * left/right fade is a CSS mask on the still wrapper. (Animating each SVG path forced the
 * browser to repaint the full-screen drawing every frame, which made scrolling stutter.)
 */

const W = 1440
const H = 800
const L = 480 // wave period in viewBox units; sliding by exactly one period loops seamlessly

function wave(y, amp, phase) {
  let d = `M ${-L + phase} ${y}`
  let up = true
  for (let x = -L + phase; x < W + 2 * L; x += L / 2) {
    d += ` Q ${x + L / 4} ${y + (up ? -amp : amp)} ${x + L / 2} ${y}`
    up = !up
  }
  return d
}

// [y, amplitude, phase, opacity]
const LINES = [
  [190, 26, 0, 0.55],
  [230, 34, 60, 0.4],
  [270, 42, 120, 0.5],
  [310, 50, 180, 0.35],
  [350, 58, 240, 0.45],
  [390, 64, 300, 0.3],
  [430, 70, 360, 0.4],
  [470, 76, 420, 0.25],
]

export default function FlowLines({ tone = "dark", className = "", strength = 1 }) {
  const stroke = tone === "dark" ? "#ffffff" : "#18181b"
  const base = (tone === "dark" ? 0.11 : 0.08) * strength
  return (
    <div
      aria-hidden
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      style={{
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent)",
        maskImage: "linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent)",
      }}
    >
      <svg
        viewBox={`0 0 ${W + L} ${H}`}
        preserveAspectRatio="none"
        className="flow-slide absolute top-0 left-0 h-full"
        style={{ width: `${((W + L) / W) * 100}%` }}
      >
        {LINES.map(([y, amp, phase, o], i) => (
          <path
            key={i}
            d={wave(y, amp, phase)}
            fill="none"
            stroke={stroke}
            strokeOpacity={base * o * 2}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  )
}
