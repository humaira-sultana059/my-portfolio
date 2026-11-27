"use client"

// Pixel the panda: round furry head, black eye patches, white muzzle and belly,
// warm brown ears, shoulder band, little round arms and legs, plus a crimson bow.
// mood: "idle" | "happy" | "love" | "dizzy" | "surprised" | "sleep"
// pose: "rest" | "wave" | "dance" | "cheer" | "hug" | "think"

import { useId } from "react"
import { motion } from "framer-motion"

const CRIMSON = "#a30029"
const BLUSH = "#f07a92"
const INK = "#18181c" // eye patches, nose
const PAD = "#c98b5e" // paw pads / inner ears
const EYES = [61, 99] // eye centres (x); y = 72

const ARM = {
  // rotation in degrees (left: + raises outward, right: − raises outward)
  rest: { l: 6, r: -6 },
  wave: { l: 10, r: [-150, -120, -160, -120, -150] },
  dance: { l: [30, 140, 30, 140, 30], r: [-140, -30, -140, -30, -140] },
  cheer: { l: [150, 165, 150], r: [-150, -165, -150] },
  hug: { l: -40, r: 40 },
  think: { l: 10, r: -128 },
}
const LOOPING = ["wave", "dance", "cheer"]

function Eyes({ mood, eyeX, eyeY, blink }) {
  if (mood === "happy" || mood === "sleep") {
    return (
      <g stroke="#fff" strokeWidth="3.6" strokeLinecap="round" fill="none">
        {EYES.map((cx) =>
          mood === "happy" ? (
            <path key={cx} d={`M${cx - 6} 75 Q${cx} 65 ${cx + 6} 75`} />
          ) : (
            <path key={cx} d={`M${cx - 6} 71 Q${cx} 77 ${cx + 6} 71`} />
          ),
        )}
      </g>
    )
  }
  if (mood === "love") {
    return (
      <g fill="#ff3d6a">
        {EYES.map((cx) => (
          <motion.path
            key={cx}
            d={`M${cx} 79 l-7.5 -7.5 a4.3 4.3 0 0 1 7.5 -5.4 a4.3 4.3 0 0 1 7.5 5.4 z`}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.7, repeat: Infinity }}
          />
        ))}
      </g>
    )
  }
  if (mood === "dizzy") {
    return (
      <g stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none">
        {EYES.map((cx) => (
          <motion.path
            key={cx}
            d={`M${cx} 72 m-1 0 a1 1 0 1 1 2 0 a3 3 0 1 1 -6 0 a5 5 0 1 1 10 0`}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </g>
    )
  }
  const big = mood === "surprised"
  return (
    <motion.g style={{ x: eyeX, y: eyeY }}>
      {EYES.map((cx) => (
        <motion.ellipse
          key={cx}
          cx={cx}
          cy="72"
          rx={big ? 6.5 : 5.5}
          ry={big ? 7.5 : 6.5}
          initial={false}
          animate={{ ry: blink ? 0.8 : big ? 7.5 : 6.5 }}
          transition={{ duration: 0.08 }}
          fill="#2b1d16"
          stroke="#fff"
          strokeWidth="1.6"
        />
      ))}
      {/* shine */}
      {EYES.map((cx) => (
        <g key={cx} opacity={blink ? 0 : 1}>
          <circle cx={cx + 2} cy="69.5" r="2" fill="#fff" />
          <circle cx={cx - 2} cy="75" r="0.9" fill="#fff" opacity="0.8" />
        </g>
      ))}
    </motion.g>
  )
}

function Mouth({ mood, talking }) {
  if (mood === "surprised" || mood === "dizzy") {
    return <ellipse cx="80" cy="99" rx="3.6" ry={mood === "dizzy" ? 2 : 4.2} fill={INK} />
  }
  if (mood === "sleep") return <path d="M76 98 Q80 100 84 98" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
  if (talking) {
    return (
      <motion.g animate={{ scaleY: [0.35, 1.1, 0.5, 1.25, 0.4] }} transition={{ duration: 0.55, repeat: Infinity }} style={{ originX: 0.5, originY: 0 }}>
        <path d="M74 96 Q80 94 86 96 Q86 104 80 104 Q74 104 74 96 Z" fill="#5a1220" />
        <ellipse cx="80" cy="101.5" rx="3.4" ry="2" fill={BLUSH} />
      </motion.g>
    )
  }
  const wide = mood === "happy" || mood === "love"
  return (
    <path
      d={wide ? "M70 95 Q75 103 80 96 Q85 103 90 95" : "M73.5 96 Q77 100.5 80 97 Q83 100.5 86.5 96"}
      stroke={INK}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  )
}

function Arm({ x, rotate, transition, fill }) {
  // short, round little arm
  return (
    <motion.g initial={false} animate={{ rotate }} transition={transition} style={{ originX: 0.5, originY: 0.12 }}>
      <ellipse cx={x + 10} cy="138" rx="11" ry="15" fill={fill} />
      <circle cx={x + 10} cy="146" r="4" fill={PAD} />
    </motion.g>
  )
}

export default function RobotFigure({ mood = "idle", pose = "rest", talking = false, blink = false, eyeX, eyeY }) {
  const arms = ARM[pose] || ARM.rest
  const armT = LOOPING.includes(pose)
    ? { duration: pose === "dance" ? 1.2 : 1.1, repeat: Infinity, ease: "easeInOut" }
    : { type: "spring", stiffness: 160, damping: 14 }
  const blush = mood === "happy" || mood === "love"
  const uid = useId().replace(/:/g, "")
  const id = (n) => `${uid}-${n}`
  const url = (n) => `url(#${id(n)})`

  return (
    <svg viewBox="0 0 160 214" className="w-full h-full overflow-visible" aria-hidden>
      <defs>
        <radialGradient id={id("fur")} cx="0.42" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f5f3f0" />
          <stop offset="1" stopColor="#dedad5" />
        </radialGradient>
        <radialGradient id={id("ink")} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#3a3a41" />
          <stop offset="1" stopColor={INK} />
        </radialGradient>
        <radialGradient id={id("brown")} cx="0.38" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#9a5d36" />
          <stop offset="1" stopColor="#5a321c" />
        </radialGradient>
        <linearGradient id={id("bow")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d01845" />
          <stop offset="1" stopColor="#7a001f" />
        </linearGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="80" cy="208" rx="44" ry="5" fill="#000" opacity="0.22" />

      {/* legs */}
      {[58, 102].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="193" rx="15" ry="13" fill={url("brown")} />
          <ellipse cx={cx} cy="198" rx="7.5" ry="4.5" fill={PAD} />
          {[-5, 0, 5].map((d) => (
            <circle key={d} cx={cx + d} cy="190" r="1.8" fill={PAD} />
          ))}
        </g>
      ))}

      {/* body: white with a black shoulder band */}
      <ellipse cx="80" cy="156" rx="43" ry="42" fill={url("fur")} />
      <path d="M38 146 Q40 116 80 114 Q120 116 122 146 Q102 132 80 132 Q58 132 38 146 Z" fill={url("brown")} />
      <ellipse cx="80" cy="165" rx="24" ry="22" fill="#fff" opacity="0.55" />

      {/* arms */}
      <Arm x={28} rotate={arms.l} transition={armT} fill={url("brown")} />
      <Arm x={112} rotate={arms.r} transition={armT} fill={url("brown")} />

      {/* ears */}
      {[36, 124].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="40" r="17" fill={url("brown")} />
          <circle cx={cx} cy="41" r="8" fill={PAD} />
        </g>
      ))}

      {/* head with a few fur tufts */}
      <ellipse cx="80" cy="76" rx="56" ry="47" fill={url("fur")} />
      <path d="M66 31 q4 -6 7 0 q4 -7 7 0 q4 -6 7 1" fill="#fff" />
      <path d="M25 82 q-5 4 0 8" stroke="#e6e2dd" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M135 82 q5 4 0 8" stroke="#e6e2dd" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* eye patches (droopy panda teardrops) */}
      <path d="M48 66 Q55 56 66 60 Q75 64 72 76 Q68 88 57 88 Q45 87 45 77 Q45 70 48 66 Z" fill={url("ink")} />
      <path d="M112 66 Q105 56 94 60 Q85 64 88 76 Q92 88 103 88 Q115 87 115 77 Q115 70 112 66 Z" fill={url("ink")} />

      <Eyes mood={mood} eyeX={eyeX} eyeY={eyeY} blink={blink} />

      {/* muzzle + nose */}
      <ellipse cx="80" cy="95" rx="17" ry="12" fill="#fff" />
      <path d="M73 88 Q80 84.5 87 88 Q85 94 80 94.5 Q75 94 73 88 Z" fill={INK} />
      <ellipse cx="78" cy="87.6" rx="2.2" ry="1" fill="#fff" opacity="0.5" />
      <Mouth mood={mood} talking={talking} />

      {/* cheeks */}
      <motion.g initial={false} animate={{ opacity: blush ? 0.9 : 0.35 }} transition={{ duration: 0.3 }}>
        <ellipse cx="42" cy="95" rx="7" ry="4" fill={BLUSH} />
        <ellipse cx="118" cy="95" rx="7" ry="4" fill={BLUSH} />
      </motion.g>

      {/* bow on the right ear */}
      <g transform="rotate(18 118 46)">
        <path d="M118 46 Q105 35 103 42 Q101 51 118 46 Z" fill={url("bow")} />
        <path d="M118 46 Q131 35 133 42 Q135 51 118 46 Z" fill={url("bow")} />
        <circle cx="118" cy="46" r="3.8" fill={CRIMSON} stroke="#7a001f" strokeWidth="1" />
      </g>
    </svg>
  )
}
