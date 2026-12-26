import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"

/* ═════════════════════════════════════════════════════════
   HOOKS
   ═════════════════════════════════════════════════════════ */

function useReveal<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced || !("IntersectionObserver" in window)) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return { ref, visible }
}

function useMagnetic<T extends HTMLElement>(strength = 6, radius = 120) {
  const ref = useRef<T | null>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const raf = useRef(0)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const focused = useRef(false)

  const enabled = useCallback(() => {
    if (typeof window === "undefined") return false
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
    if (window.matchMedia("(pointer: coarse)").matches) return false
    return true
  }, [])

  const tick = useCallback(() => {
    const el = ref.current
    const p = pointer.current
    if (!el || !p) return
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const dx = p.x - cx
    const dy = p.y - cy
    const dist = Math.hypot(dx, dy)
    if (dist > radius + Math.max(r.width, r.height) / 2) {
      setOffset({ x: 0, y: 0 })
      return
    }
    const mag = Math.min(1, strength / Math.max(1, dist))
    setOffset({ x: dx * mag * 0.06, y: dy * mag * 0.06 })
  }, [radius, strength])

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (!enabled() || focused.current) return
      pointer.current = { x: e.clientX, y: e.clientY }
      cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(tick)
    },
    [enabled, tick],
  )

  const onLeave = useCallback(() => {
    pointer.current = null
    cancelAnimationFrame(raf.current)
    setOffset({ x: 0, y: 0 })
  }, [])

  const onFocus = useCallback(() => {
    focused.current = true
    setOffset({ x: 0, y: 0 })
  }, [])
  const onBlur = useCallback(() => {
    focused.current = false
  }, [])

  return {
    ref,
    offset,
    handlers: { onMouseMove: onMove, onMouseLeave: onLeave, onFocus, onBlur },
  }
}

const MOVING_HEADINGS = [
  {
    prefix: "Ese ufite gahunda yo kwimuka?",
    highlight: "ukaba udashaka kwimukana byose?",
  },
  {
    prefix: "Ibyo udasigarana mu rugo,",
    highlight: "bihindure amafaranga vuba.",
  },
  {
    prefix: "Imuka nta mutwaro w'ibirenze,",
    highlight: "abaguzi barahari kuri make.",
  },
]

/* ═════════════════════════════════════════════════════════
   3D SPATIAL SCENE
   ═════════════════════════════════════════════════════════ */
function Scene({ visible }: { visible: boolean }) {
  const shellRef = useRef<HTMLDivElement | null>(null)
  const [tilt, setTilt] = useState({ rx: 4, ry: -6, px: 0, py: 0 })
  const raf = useRef(0)
  const target = useRef<{ x: number; y: number } | null>(null)

  const reduced = useMemo(() => {
    if (typeof window === "undefined") return false
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }, [])

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    if (window.matchMedia("(pointer: coarse)").matches) return
    const el = shellRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    target.current = {
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5,
    }
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const t = target.current
      if (!t) return
      setTilt({
        rx: -t.y * 16,
        ry: t.x * 20,
        px: t.x * 18,
        py: t.y * 12,
      })
    })
  }

  const onLeave = () => {
    cancelAnimationFrame(raf.current)
    target.current = null
    setTilt({ rx: 4, ry: -6, px: 0, py: 0 })
  }

  const layerStyle = (z: number, m = 1) => ({
    transform: `translate3d(${tilt.px * m}px, ${tilt.py * m}px, ${z}px)`,
    transition: "transform 520ms cubic-bezier(0.16, 1, 0.3, 1)",
    transformStyle: "preserve-3d" as const,
  })

  return (
    <div
      ref={shellRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative w-full py-3 [perspective:1100px]"
    >
      {/* Ambient 3D Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[3rem] motion-reduce:hidden"
        style={{
          background:
            "radial-gradient(65% 60% at 62% 45%, rgba(245,80,54,0.16) 0%, rgba(52,124,177,0.16) 48%, transparent 75%)",
          filter: "blur(38px)",
          animation: "kgWash 16s ease-in-out infinite",
        }}
      />

      {/* 3D Tilted Stage */}
      <div
        className={`relative mx-auto w-full max-w-[580px] rounded-[24px] border border-white/80 bg-gradient-to-b from-white/75 to-white/40 p-3 shadow-[0_28px_60px_-24px_rgba(15,23,42,0.28),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] dark:border-white/10 dark:from-[#1A202D]/85 dark:to-[#11151E]/75 dark:shadow-[0_32px_68px_-24px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.12)] ${
          visible ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"
        }`}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 900ms ease",
        }}
      >
        <svg
          viewBox="0 0 480 300"
          className="block h-auto w-full overflow-visible"
          role="img"
          aria-label="Umuntu uri kwimuka, afite ibikoresho, akoresha telefoni kugira ngo abishyire ku isoko"
        >
          <defs>
            <linearGradient id="kgBoxTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f3d5ad" />
              <stop offset="100%" stopColor="#d9a66f" />
            </linearGradient>
            <linearGradient id="kgBoxFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cf9f6c" />
              <stop offset="100%" stopColor="#9f7145" />
            </linearGradient>
            <linearGradient id="kgCard3d" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#dff1fc" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Ground Contact Shadow */}
          <ellipse
            cx="240"
            cy="272"
            rx="196"
            ry="14"
            fill="#0f172a"
            opacity=".14"
            className="kg-moving-ground"
          />

          {/* Depth Plane 1: Extruded 3D Moving Boxes */}
          <g style={layerStyle(18, 0.4)} aria-hidden="true">
            <g className={`kg-reveal ${visible ? "is-in" : ""}`} style={{ transitionDelay: visible ? "200ms" : "0ms" }}>
              <polygon points="48,174 62,162 165,162 151,174" fill="url(#kgBoxTop)" />
              <polygon points="151,174 165,162 165,246 151,258" fill="#8b6139" />
              <rect x="48" y="174" width="103" height="84" rx="7" fill="url(#kgBoxFront)" />
              <path d="M48 195H151M99 174V258" stroke="#7c5430" strokeWidth="3" />
              <rect x="65" y="211" width="35" height="22" rx="3" fill="#f6dfb9" />
            </g>
            <g className={`kg-reveal ${visible ? "is-in" : ""}`} style={{ transitionDelay: visible ? "300ms" : "0ms" }}>
              <polygon points="128,209 140,199 231,199 219,209" fill="url(#kgBoxTop)" />
              <polygon points="219,209 231,199 231,248 219,258" fill="#986c42" />
              <rect x="128" y="209" width="91" height="49" rx="6" fill="#ddb17f" />
              <path d="M128 224H219M173 209V258" stroke="#a67849" strokeWidth="3" />
            </g>
          </g>

          {/* Depth Plane 2: Mover + Phone */}
          <g style={layerStyle(42, 0.7)} className={`kg-reveal ${visible ? "is-in" : ""}`}>
            <g className="kg-moving-person">
              <ellipse cx="286" cy="256" rx="54" ry="8" fill="#0f172a" opacity=".16" />
              <path d="M267 158L254 252" stroke="#2c415c" strokeWidth="17" strokeLinecap="round" />
              <path d="M302 158L323 252" stroke="#2c415c" strokeWidth="17" strokeLinecap="round" />
              <path d="M246 252H267M313 252H337" stroke="#1b2c3f" strokeWidth="10" strokeLinecap="round" />
              <path d="M260 95Q281 83 303 97L317 173H247Z" fill="#347cb1" />
              <path d="M259 111L232 150L208 139" fill="none" stroke="#e5ad85" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M305 111L331 146L346 128" fill="none" stroke="#e5ad85" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="338" y="104" width="24" height="39" rx="5" fill="#1e3146" transform="rotate(12 350 123)" />
              <rect x="342" y="109" width="16" height="26" rx="2" fill="#a5dcf4" transform="rotate(12 350 123)" />
              <circle cx="281" cy="66" r="28" fill="#e9b48e" />
              <path d="M254 65Q248 29 280 32Q311 31 309 66L298 49Q274 58 254 65Z" fill="#263b50" />
              <circle cx="272" cy="68" r="2" fill="#263b50" />
              <circle cx="292" cy="68" r="2" fill="#263b50" />
              <path d="M276 81Q282 77 288 81" stroke="#8f5e4a" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
          </g>

          {/* Depth Plane 3: Floating 3D Question Orb */}
          <g style={layerStyle(64, 1.05)} className={`kg-reveal ${visible ? "is-in" : ""} kg-moving-question`}>
            <circle cx="191" cy="67" r="25" fill="#0f172a" opacity=".12" />
            <circle cx="191" cy="63" r="25" fill="#e7f3fb" stroke="#ffffff" strokeWidth="2" />
            <text x="191" y="73" textAnchor="middle" fontSize="28" fontWeight="800" fill="#F55036">?</text>
          </g>

          {/* Depth Plane 4: Floating Verified Listing Card */}
          <g style={layerStyle(84, 1.35)} className={`kg-reveal ${visible ? "is-in" : ""}`}>
            <g className="kg-moving-listing">
              <rect x="365" y="168" width="99" height="92" rx="14" fill="#0f172a" opacity=".16" />
              <rect x="361" y="160" width="99" height="92" rx="14" fill="url(#kgCard3d)" stroke="#ffffff" strokeWidth="2" />
              <rect x="373" y="172" width="75" height="43" rx="7" fill="#b6d9ec" />
              <path d="M380 208L397 191L408 201L423 183L442 208" fill="none" stroke="#347cb1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M376 225H436M376 235H416" stroke="#6b9db8" strokeWidth="4" strokeLinecap="round" />
              <circle cx="449" cy="162" r="12" fill="#22c55e" stroke="#ffffff" strokeWidth="2" />
              <path d="M444 162L448 166L455 158" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>

          {/* Spark Accent */}
          <g style={layerStyle(52, 0.55)} className={`kg-reveal ${visible ? "is-in" : ""}`} aria-hidden="true">
            <g className="kg-moving-spark">
              <path d="M370 130L390 115M370 115L390 130" stroke="#F55036" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>

      <style>{`
        @keyframes kgWash {
          0%, 100% { opacity: .6; transform: scale(1); }
          50%      { opacity: .92; transform: scale(1.04); }
        }
        @keyframes kgMovingFloat {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }
        @keyframes kgMovingThink {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes kgMovingAppear {
          0%, 18%  { opacity: .45; transform: translateY(8px); }
          45%, 88% { opacity: 1; transform: translateY(0); }
          100%     { opacity: .45; transform: translateY(4px); }
        }
        @keyframes kgMovingGround {
          0%, 100% { opacity: .14; transform: scaleX(1); }
          50%      { opacity: .1; transform: scaleX(.95); }
        }
        @keyframes kgMovingCheckPulse {
          0%, 55%, 100% { transform: scale(1); transform-origin: 449px 162px; }
          65%           { transform: scale(1.2); transform-origin: 449px 162px; }
          75%           { transform: scale(1); transform-origin: 449px 162px; }
        }

        .kg-reveal {
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 700ms cubic-bezier(0.16, 1, 0.3, 1),
                      transform 700ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .kg-reveal.is-in {
          opacity: 1;
          transform: translateY(0);
        }
        .kg-moving-person { animation: kgMovingFloat 6s ease-in-out infinite; transform-origin: center bottom; }
        .kg-moving-question { animation: kgMovingThink 4.5s ease-in-out infinite; transform-origin: 191px 63px; }
        .kg-moving-listing { animation: kgMovingAppear 8s ease-in-out infinite; }
        .kg-moving-listing > :is(circle, path):last-child { animation: kgMovingCheckPulse 8s ease-in-out infinite; transform-box: fill-box; }
        .kg-moving-spark { animation: kgMovingAppear 8s ease-in-out .5s infinite; }
        .kg-moving-ground { transform-box: fill-box; transform-origin: center; animation: kgMovingGround 6s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .kg-moving-person, .kg-moving-question, .kg-moving-listing, .kg-moving-listing > *, .kg-moving-spark, .kg-moving-ground { animation: none !important; }
          .kg-reveal { opacity: 1 !important; transform: none !important; transition: none !important; }
        }
      `}</style>
    </div>
  )
}

/* ═════════════════════════════════════════════════════════
   MAIN
   ═════════════════════════════════════════════════════════ */
export default function MovingStory() {
  const { ref, visible } = useReveal<HTMLElement>(0.2)
  const cta = useMagnetic<HTMLAnchorElement>(6, 120)
  const [headingIndex, setHeadingIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeadingIndex((prev) => (prev + 1) % MOVING_HEADINGS.length)
    }, 15_000)
    return () => window.clearInterval(timer)
  }, [])

  const currentHeading = MOVING_HEADINGS[headingIndex]

  return (
    <section
      ref={ref}
      className="relative isolate w-full overflow-x-clip bg-gradient-to-b from-[#ECEEF1] via-[#E4E7EB] to-[#DFE3E8] py-16 dark:from-[#10141C] dark:via-[#0C0F15] dark:to-[#090C11] sm:py-24"
    >
      <style>{`
        @keyframes kgHeadingSlow {
          0% { opacity: 0; transform: translateY(8px); filter: blur(5px); }
          8% { opacity: 1; transform: translateY(0); filter: blur(0); }
          92% { opacity: 1; transform: translateY(0); filter: blur(0); }
          100% { opacity: 0; transform: translateY(-8px); filter: blur(5px); }
        }
        @keyframes kgUnderlineSlow {
          0% { transform: scaleX(0); transform-origin: left; opacity: .4; }
          18% { transform: scaleX(1); transform-origin: left; opacity: 1; }
          82% { transform: scaleX(1); transform-origin: right; opacity: 1; }
          100% { transform: scaleX(0); transform-origin: right; opacity: .3; }
        }
        .kg-heading-slow {
          animation: kgHeadingSlow 15s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .kg-underline-slow {
          animation: kgUnderlineSlow 15s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .kg-3d-card {
          background: linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(248,250,252,0.88) 100%);
          backdrop-filter: blur(22px) saturate(145%);
          -webkit-backdrop-filter: blur(22px) saturate(145%);
          box-shadow:
            inset 0 1.5px 0 0 #ffffff,
            0 20px 44px -18px rgba(15, 23, 42, 0.16),
            0 2px 10px -2px rgba(15, 23, 42, 0.06);
        }
        .dark .kg-3d-card {
          background: linear-gradient(180deg, rgba(24,29,40,0.92) 0%, rgba(16,20,28,0.86) 100%);
          backdrop-filter: blur(22px) saturate(145%);
          -webkit-backdrop-filter: blur(22px) saturate(145%);
          box-shadow:
            inset 0 1px 0 0 rgba(255,255,255,0.11),
            0 24px 52px -20px rgba(0, 0, 0, 0.72);
        }
      `}</style>

      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#F55036]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-sky-400/12 blur-3xl dark:bg-sky-500/10" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ═════════ HERO CARD (Top) ═════════ */}
        <div
          className={`kg-3d-card relative mb-5 flex flex-col items-center justify-center overflow-hidden rounded-[24px] border border-white px-6 py-14 text-center transition-all duration-1000 dark:border-white/10 sm:px-10 sm:py-16 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-zinc-600 shadow-xs dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F55036]" />
            Kwimuka mu mucyo
          </div>

          <h2
            key={headingIndex}
            className="kg-heading-slow relative mt-4 flex flex-wrap items-center justify-center gap-2 text-center text-[21px] font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-[28px]"
          >
            <span>{currentHeading.prefix}</span>
            <span className="relative inline-flex items-center gap-1.5 text-[#F55036]">
              
              {currentHeading.highlight}
              <span className="kg-underline-slow absolute -bottom-1 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#F55036] via-[#FF8A75] to-transparent" />
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-center text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 sm:text-[15px]">
            Ese ugize gahunda yo kwimuka, ariko ukaba udafite gahunda yo kwimukana ibintu byose? Erekana ibyo udashaka kwimukana hano, ubone ababikeneye, muvugane babigure.
          </p>

          <Link
            to="/create-listing"
            ref={cta.ref}
            {...cta.handlers}
            style={{
              transform: `translate3d(${cta.offset.x}px, ${cta.offset.y}px, 0)`,
              transition: "transform 320ms cubic-bezier(0.16, 1, 0.3, 1), background-color 200ms ease, box-shadow 300ms ease",
            }}
            className="mt-8 inline-flex h-[44px] items-center justify-center gap-2 rounded-full border-[1.5px] border-[#F55036] bg-white px-8 text-[14px] font-semibold text-zinc-900 shadow-[0_0_0_4px_rgba(245,80,54,0.09),0_8px_20px_-6px_rgba(245,80,54,0.25)] transition-colors hover:bg-[#F55036] hover:text-white dark:bg-[#191E29] dark:text-white dark:hover:bg-[#F55036] motion-reduce:transform-none"
          >
            Erekana ibyo ushaka kugurisha
          </Link>
        </div>

        {/* ═════════ USAGE CARD (Bottom) ═════════ */}
        <div className="kg-3d-card overflow-hidden rounded-[24px] border border-white dark:border-white/10">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200/80 p-6 dark:border-white/10 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              
              <div>
                <h2 className="relative inline-block text-[20px] font-semibold tracking-tight text-zinc-900 dark:text-white">
                  Inzira Yoroshe
                  <span className="absolute -bottom-0.5 left-0 h-[2px] w-12 rounded-full bg-[#F55036]/75" />
                </h2>
                <p className="mt-1 text-[13.5px] text-zinc-600 dark:text-zinc-400">
                  Erekana ibyo udashaka kwimukana hano, ubone ababikeneye.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 p-6 lg:grid-cols-2">
            {/* Left: Text */}
            <div className="flex flex-col justify-center rounded-2xl border border-white/80 bg-white/65 p-6 dark:border-white/10 dark:bg-white/[0.03] lg:ml-2">
              <h3 className="text-[17px] font-semibold text-zinc-900 dark:text-white">
                Uburyo bworoshye
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-300/85">
                Ntugomba kwikorera ibintu byose. Erekana ibyo udashaka kwimukana hano, ubone ababikeneye, muvugane babigure.
              </p>

              <div className="mt-5 flex items-center gap-2">
                <span className="rounded-full bg-[#F55036]/12 px-3 py-1 text-[13px] font-semibold text-[#F55036]">
                  Byoroshye
                </span>
                <svg className="h-4 w-4 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>

            {/* Right: Interactive 3D Scene */}
            <div className="relative w-full">
              <Scene visible={visible} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
