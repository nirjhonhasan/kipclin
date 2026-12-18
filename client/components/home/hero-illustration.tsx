"use client"

import { m } from "motion/react"

// The banner picture: a bottle, paper and a can fall into a recycling bin.
// It is drawn with SVG, so it is sharp on every screen and costs almost nothing to load.
// Each part is an <m.g> / <m.circle> that Motion moves.

// One falling item. fx = where it falls (left or right), delay = when it starts.
// The bin is drawn AFTER the items, so they seem to drop inside it.
function FallingItem({ fx, delay, children }: { fx: number; delay: number; children: React.ReactNode }) {
  return (
    <m.g
      initial={{ x: fx, y: -60, opacity: 0 }}
      animate={{
        x: fx,
        y: [-60, -40, 170, 176],
        rotate: [-25, -20, 20, 22],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        times: [0, 0.12, 0.5, 0.6],
        ease: ["easeOut", "easeIn", "linear"],
      }}
    >
      {children}
    </m.g>
  )
}

// A small leaf that floats up and down
function Leaf({ x, y, size = 1, delay = 0, color = "#65A30D" }: { x: number; y: number; size?: number; delay?: number; color?: string }) {
  return (
    <m.g
      initial={{ x, y }}
      animate={{ x, y: [y, y - 14, y], rotate: [-10, 10, -10] }}
      transition={{ duration: 4.5, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M0 14C-2 4 3 -2 14 0C14 10 8 15 0 14Z" fill={color} transform={`scale(${size})`} />
    </m.g>
  )
}

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 440"
      role="img"
      aria-label="A bottle, paper and a can falling into a recycling bin"
      className="mx-auto w-full max-w-lg"
    >
      {/* soft circle behind everything, and a thin dotted ring that turns slowly */}
      <m.circle
        cx="240"
        cy="210"
        r="185"
        fill="#ECFCCB"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.circle
        cx="240"
        cy="210"
        r="205"
        fill="none"
        stroke="#A3E635"
        strokeWidth="2"
        strokeDasharray="4 12"
        strokeLinecap="round"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      {/* ground shadow */}
      <ellipse cx="240" cy="388" rx="125" ry="13" fill="#1A2E05" opacity="0.08" />

      {/* leaves */}
      <Leaf x={360} y={110} delay={0} />
      <Leaf x={90} y={290} size={1.3} delay={1.2} color="#A3E635" />
      <Leaf x={385} y={300} size={0.9} delay={2.2} color="#A3E635" />

      {/* sparkles */}
      <m.path
        d="M410 190l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"
        fill="#FACC15"
        animate={{ scale: [0.6, 1, 0.6], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.path
        d="M70 190l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"
        fill="#FACC15"
        animate={{ scale: [0.6, 1, 0.6], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.4, delay: 1.2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* location pin that floats (the brand idea: we pick up from your place) */}
      <m.g
        initial={{ x: 70, y: 70 }}
        animate={{ x: 70, y: [70, 58, 70] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M22 61C23 50 16 42 16 29a21 21 0 0 1 42 0C58 46 42 58 22 61Z" fill="#1A2E05" />
        <circle cx="37" cy="29" r="9" fill="#A3E635" />
        <circle cx="37" cy="29" r="4" fill="#1A2E05" />
      </m.g>

      {/* the three items that fall */}
      <FallingItem fx={205} delay={0}>
        {/* plastic bottle */}
        <rect x="-9" y="-8" width="18" height="30" rx="6" fill="#7DD3FC" />
        <rect x="-4" y="-17" width="8" height="10" rx="2" fill="#38BDF8" />
        <rect x="-5" y="-21" width="10" height="5" rx="2" fill="#1A2E05" />
      </FallingItem>
      <FallingItem fx={242} delay={1}>
        {/* paper */}
        <rect x="-14" y="-18" width="28" height="36" rx="3" fill="#FFFFFF" stroke="#CBD5A0" strokeWidth="1.5" />
        <path d="M-8 -8H8M-8 0H8M-8 8H3" stroke="#A3B18A" strokeWidth="2" strokeLinecap="round" />
      </FallingItem>
      <FallingItem fx={278} delay={2}>
        {/* metal can */}
        <rect x="-11" y="-16" width="22" height="32" rx="4" fill="#CBD5E1" />
        <rect x="-11" y="-6" width="22" height="10" fill="#FACC15" />
        <ellipse cx="0" cy="-16" rx="11" ry="3" fill="#94A3B8" />
      </FallingItem>

      {/* the recycling bin */}
      <path d="M165 200H315L297 368Q295 380 283 380H197Q185 380 183 368Z" fill="#3F6212" />
      <path d="M205 215L211 372M240 215V374M275 215L269 372" stroke="#4D7C0F" strokeWidth="3" strokeLinecap="round" />

      {/* the three recycle arrows from the logo, in the middle of the bin */}
      <g transform="translate(240 292) scale(2.4) translate(-37 -29)">
        <path d="M37 18A11 11 0 0 1 47.2 24.88" fill="none" stroke="#A3E635" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M50.52 22.98L47.83 30.91L43.58 26.07Z" fill="#A3E635" />
        <path d="M46.53 34.5A11 11 0 0 1 35.47 39.89" fill="none" stroke="#A3E635" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M35.45 43.72L29.93 37.43L36.25 36.16Z" fill="#A3E635" />
        <path d="M27.47 34.5A11 11 0 0 1 28.33 22.23" fill="none" stroke="#A3E635" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M25.03 20.3L33.24 18.66L31.18 24.77Z" fill="#A3E635" />
      </g>

      {/* lid */}
      <rect x="153" y="176" width="174" height="28" rx="12" fill="#A3E635" />
      <rect x="215" y="166" width="50" height="14" rx="7" fill="#65A30D" />
    </svg>
  )
}
