import Link from "next/link"
import { cn } from "@/lib/utils"

// The KipClin logo: a picture (SVG) and the name.
// It stays still. When the mouse is over it, the pin lifts and the arrows turn.
// dark = for a dark background (white name)
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" aria-label="KipClin home" className="group flex items-center gap-2">
      <svg viewBox="0 0 72 72" className="size-10" aria-hidden="true">
        {/* lime square */}
        <rect width="72" height="72" rx="20" fill="#A3E635" />

        {/* everything inside lifts up a little on hover */}
        <g className="transition-transform duration-300 group-hover:-translate-y-[2px]">
          {/* speed lines */}
          <path d="M5 30H12M7 38H12M10 46H14" stroke="#3F6212" strokeWidth="2.5" strokeLinecap="round" />
          {/* location pin */}
          <path d="M22 61C23 50 16 42 16 29a21 21 0 0 1 42 0C58 46 42 58 22 61Z" fill="#1A2E05" />
          {/* three recycle arrows (they turn on hover) */}
          <g
            className="transition-transform duration-700 group-hover:rotate-[120deg]"
            style={{ transformOrigin: "37px 29px" }}
          >
            <path d="M37 18A11 11 0 0 1 47.2 24.88" fill="none" stroke="#A3E635" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M50.52 22.98L47.83 30.91L43.58 26.07Z" fill="#A3E635" />
            <path d="M46.53 34.5A11 11 0 0 1 35.47 39.89" fill="none" stroke="#A3E635" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M35.45 43.72L29.93 37.43L36.25 36.16Z" fill="#A3E635" />
            <path d="M27.47 34.5A11 11 0 0 1 28.33 22.23" fill="none" stroke="#A3E635" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M25.03 20.3L33.24 18.66L31.18 24.77Z" fill="#A3E635" />
          </g>
          {/* leaf */}
          <path d="M33 33C32 26 36 23.5 42 24.5C42.5 31 38.5 34 33 33Z" fill="#FFFFFF" />
        </g>
      </svg>

      <span className={cn("font-heading text-xl font-semibold", dark && "text-white")}>
        Kip<span className={dark ? "text-primary" : "text-deep"}>Clin</span>
      </span>
    </Link>
  )
}
