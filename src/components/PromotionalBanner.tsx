import React, { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

/* ──────────────────────────────────────────────────────────────────────────
   STATIC PHRASES & PLATFORM VISION OBJECTIVES
   ────────────────────────────────────────────────────────────────────────── */
const HERO_PHRASES = [
  "IBYO UFITE, BIGURISHE UYU MUNSI.",
  "INJIZA AMAFARANGA! KODESHA INZU YAWE.",
  "GURISHA IBINTU UTAGIKORESHA UBU.",
]

const CARD_BUY_PHRASES = ["Kugura byoroshye", "Shakisha ibicuruzwa", "Kugura utekanye"]
const CARD_SELL_PHRASES = ["Kugurisha byoroshye", "Shyiraho itangazo", "Reba amahirwe"]
const CARD_CHAT_PHRASES = ["Guhana amakuru", "Vugana n'abandi", "Bumvikane neza"]

interface VisionObjective {
  id: string
  tag: string
  title: string
  objective: string
  accent: "primary" | "indigo" | "emerald"
}

const VISION_OBJECTIVES: VisionObjective[] = [
  {
    id: "liquidity",
    tag: "INTEGO 01",
    title: "Kwihutisha Isoko",
    objective: "Guha amazu, imodoka, ibibanza n'ibicuruzwa abaguzi vuba.",
    accent: "primary",
  },
  {
    id: "trust",
    tag: "INTEGO 02",
    title: "Ubwumvikane Buziguye",
    objective: "Guhuza nyir'ikintu n'umuguzi mu mucyo no kwizerana.",
    accent: "indigo",
  },
  {
    id: "reach",
    tag: "INTEGO 03",
    title: "Isoko Rya Buri Munsi",
    objective: "Guteza imbere ubucuruzi bw'Abanyarwanda mu gihugu hose.",
    accent: "emerald",
  },
]

/* ──────────────────────────────────────────────────────────────────────────
   ICON (Shared subset used by the banner)
   ────────────────────────────────────────────────────────────────────────── */
type BannerIconName =
  | "map-pin" | "arrow-right" | "plus" | "search"
  | "spark" | "shield" | "globe" | "users"

function Icon({ name, size = 18, className = "" }: {
  name: BannerIconName; size?: number; className?: string
}) {
  const common = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.8,
    strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
    className, "aria-hidden": true as const,
  }

  switch (name) {
    case "search":
      return <svg {...common}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
    case "map-pin":
      return <svg {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
    case "arrow-right":
      return <svg {...common}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
    case "plus":
      return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>
    case "spark":
      return <svg {...common}><path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></svg>
    case "shield":
      return <svg {...common}><path d="M12 21s8-3.5 8-10V5l-8-3-8 3v6c0 6.5 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>
    case "globe":
      return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" /></svg>
    case "users":
      return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 20a5 5 0 0 0-3-4.6" /></svg>
    default: return null
  }
}

/* ──────────────────────────────────────────────────────────────────────────
   3D SCULPTED PEOPLE (Recolored to Ubisanga Teal-Blue)
   ────────────────────────────────────────────────────────────────────────── */
function ThreeDPerson({ role, className = "" }: {
  role: "buyer" | "seller" | "connector"; className?: string
}) {
  if (role === "buyer") {
    return (
      <div aria-hidden="true" className={`relative shrink-0 select-none ${className}`}>
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-3 w-12 rounded-full bg-slate-900/20 dark:bg-black/60 blur-sm" />
        <svg width="68" height="76" viewBox="0 0 68 76" fill="none" className="relative z-10 drop-shadow-[0_10px_14px_rgba(74,131,157,0.3)] dark:drop-shadow-[0_12px_18px_rgba(0,0,0,0.65)]">
          <defs>
            <linearGradient id="buyerJacket" x1="16" y1="36" x2="52" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5B9CB8" /><stop offset="100%" stopColor="#4A839D" />
            </linearGradient>
            <linearGradient id="buyerSkin" x1="24" y1="12" x2="44" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDBA74" /><stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <radialGradient id="buyerGlass" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" /><stop offset="100%" stopColor="#A5C8D6" stopOpacity="0.45" />
            </radialGradient>
          </defs>
          <path d="M15 68C15 50 22 41 34 41C46 41 53 50 53 68H15Z" fill="url(#buyerJacket)" />
          <path d="M21 66C22 53 26 45 33 43" stroke="#A5C8D6" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          <rect x="30" y="34" width="8" height="9" rx="4" fill="#C2410C" />
          <circle cx="34" cy="23" r="12.5" fill="url(#buyerSkin)" />
          <path d="M21.5 22C21.5 14.2 27 10 34.5 10C41.5 10 46.5 14.5 46.5 21.5C43 18.5 38.5 17.5 33.5 18C28.5 18.5 24.5 19.8 21.5 22Z" fill="#1E293B" />
          <circle cx="30" cy="24.5" r="1.5" fill="#0F172A" /><circle cx="38" cy="24.5" r="1.5" fill="#0F172A" />
          <path d="M31.5 29C32.8 30.3 35.2 30.3 36.5 29" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" />
          <g transform="translate(42, 34)">
            <circle cx="10" cy="10" r="8.5" fill="url(#buyerGlass)" stroke="#4A839D" strokeWidth="2.6" />
            <path d="M16.2 16.2L22 22" stroke="#3b6980" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M6.5 7.5C7.6 6.2 9.4 5.8 11 6.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    )
  }

  if (role === "seller") {
    return (
      <div aria-hidden="true" className={`relative shrink-0 select-none ${className}`}>
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-3 w-12 rounded-full bg-slate-900/20 dark:bg-black/60 blur-sm" />
        <svg width="68" height="76" viewBox="0 0 68 76" fill="none" className="relative z-10 drop-shadow-[0_10px_14px_rgba(74,131,157,0.32)] dark:drop-shadow-[0_12px_18px_rgba(0,0,0,0.65)]">
          <defs>
            <linearGradient id="sellerTop" x1="16" y1="36" x2="52" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5B9CB8" /><stop offset="100%" stopColor="#4A839D" />
            </linearGradient>
            <linearGradient id="sellerSkin" x1="24" y1="12" x2="44" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FED7AA" /><stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="sellerTag" x1="40" y1="36" x2="62" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A5C8D6" /><stop offset="100%" stopColor="#4A839D" />
            </linearGradient>
          </defs>
          <path d="M15 68C15 50 22 41 34 41C46 41 53 50 53 68H15Z" fill="url(#sellerTop)" />
          <path d="M21 66C22 53 26 45 33 43" stroke="#E2F0F5" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          <rect x="30" y="34" width="8" height="9" rx="4" fill="#B45309" />
          <circle cx="34" cy="23" r="12.5" fill="url(#sellerSkin)" />
          <path d="M21.5 22C21.5 14 27 10 34.5 10C41.5 10 46.5 14.5 46.5 21.5C42 18.5 37.5 18 32.5 18.5C28 19 24.5 20 21.5 22Z" fill="#111827" />
          <circle cx="30" cy="24.5" r="1.5" fill="#0F172A" /><circle cx="38" cy="24.5" r="1.5" fill="#0F172A" />
          <path d="M31 29C32.5 30.8 35.5 30.8 37 29" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          <g transform="translate(41, 35)">
            <rect x="1" y="1" width="21" height="17" rx="5" fill="url(#sellerTag)" stroke="#FFFFFF" strokeWidth="1.4" />
            <circle cx="6.5" cy="9.5" r="1.5" fill="#1E3A8A" />
            <path d="M11 7H17.5M11 12H16" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    )
  }

  return (
    <div aria-hidden="true" className={`relative shrink-0 select-none ${className}`}>
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-3 w-12 rounded-full bg-emerald-950/20 dark:bg-black/60 blur-sm" />
      <svg width="68" height="76" viewBox="0 0 68 76" fill="none" className="relative z-10 drop-shadow-[0_10px_14px_rgba(16,185,129,0.26)] dark:drop-shadow-[0_12px_18px_rgba(0,0,0,0.65)]">
        <defs>
          <linearGradient id="connSuit" x1="16" y1="36" x2="52" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10B981" /><stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <linearGradient id="connSkin" x1="24" y1="12" x2="44" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDBA74" /><stop offset="100%" stopColor="#C2410C" />
          </linearGradient>
        </defs>
        <path d="M15 68C15 50 22 41 34 41C46 41 53 50 53 68H15Z" fill="url(#connSuit)" />
        <path d="M21 66C22 53 26 45 33 43" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <rect x="30" y="34" width="8" height="9" rx="4" fill="#9A3412" />
        <circle cx="34" cy="23" r="12.5" fill="url(#connSkin)" />
        <path d="M21.5 22C21.5 14 27 10 34.5 10C41.5 10 46.5 14.5 46.5 21.5C42.5 18.5 38 18 33 18.5C28.5 19 24.5 20 21.5 22Z" fill="#0F172A" />
        <circle cx="30" cy="24.5" r="1.5" fill="#0F172A" /><circle cx="38" cy="24.5" r="1.5" fill="#0F172A" />
        <path d="M31.5 29C32.8 30.4 35.2 30.4 36.5 29" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" />
        <g transform="translate(41, 34)">
          <path d="M3 5C3 2.8 4.8 1 7 1H18C20.2 1 22 2.8 22 5V13C22 15.2 20.2 17 18 17H10L5.5 20.5V17H7C4.8 17 3 15.2 3 13V5Z" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
          <path d="M9.5 9.2L11.5 11.2L15.8 6.8" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   BANNER TYPEWRITER (Custom Teal-Blue Cursor)
   ────────────────────────────────────────────────────────────────────────── */
function BannerTypewriter({ phrases, className = "", cursorHeight = "0.85em" }: {
  phrases: string[]; className?: string; cursorHeight?: string
}) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [reverse, setReverse] = useState(false)

  useEffect(() => {
    if (!phrases.length) return
    const currentPhrase = phrases[index] ?? ""
    if (subIndex === currentPhrase.length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2400)
      return () => clearTimeout(timeout)
    }
    if (subIndex === 0 && reverse) {
      setReverse(false)
      setIndex((prev) => (prev + 1) % phrases.length)
      return
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1))
    }, reverse ? 22 : 46)
    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse, phrases])

  const activeText = (phrases[index] ?? "").substring(0, subIndex)

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">
        {activeText}
        <span
          style={{ height: cursorHeight }}
          className="inline-block w-[3px] ml-1.5 rounded-full bg-[#4A839D] shadow-[0_0_10px_rgba(74,131,157,0.7)] animate-pulse align-middle"
        />
      </span>
    </span>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   FLAGSHIP PROMOTIONAL BANNER (Ubisanga Edition)
   ────────────────────────────────────────────────────────────────────────── */
export default function PromotionalBanner() {
  const navigate = useNavigate()
  const stageRef = useRef<HTMLDivElement>(null)
  const [activeObjectiveId, setActiveObjectiveId] = useState<string>("liquidity")
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 })

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({
      rotateX: (0.5 - y) * 9,
      rotateY: (x - 0.5) * 11,
      glowX: x * 100,
      glowY: y * 100,
    })
  }

  const handleStageMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 })

  /* Objective card styles */
  const getObjectiveStyles = (accent: VisionObjective["accent"], isActive: boolean) => {
    const base = "rounded-2xl border p-3.5 transition-all duration-300 cursor-pointer select-none backdrop-blur-sm"
    if (accent === "primary") {
      return `${base} ${isActive
        ? "border-[#4A839D]/70 bg-[#4A839D]/5 shadow-[0_10px_25px_-8px_rgba(74,131,157,0.3)] dark:bg-[#4A839D]/20 dark:border-[#4A839D]/70"
        : "border-slate-200/80 bg-white/80 hover:border-[#4A839D]/50 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-[#4A839D]/50"}`
    }
    if (accent === "indigo") {
      return `${base} ${isActive
        ? "border-indigo-500/70 bg-indigo-50/95 shadow-[0_10px_25px_-8px_rgba(79,70,229,0.3)] dark:bg-indigo-500/20 dark:border-indigo-400/70"
        : "border-slate-200/80 bg-white/80 hover:border-indigo-300 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-400/50"}`
    }
    return `${base} ${isActive
      ? "border-emerald-500/70 bg-emerald-50/95 shadow-[0_10px_25px_-8px_rgba(16,185,129,0.3)] dark:bg-emerald-500/20 dark:border-emerald-400/70"
      : "border-slate-200/80 bg-white/80 hover:border-emerald-300 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-emerald-400/50"}`
  }

  const getTagStyles = (accent: VisionObjective["accent"]) => {
    if (accent === "primary") return "text-[#4A839D] bg-[#4A839D]/10 dark:text-[#5B9CB8] dark:bg-[#4A839D]/25"
    if (accent === "indigo") return "text-indigo-700 bg-indigo-100/90 dark:text-indigo-300 dark:bg-indigo-500/25"
    return "text-emerald-700 bg-emerald-100/90 dark:text-emerald-300 dark:bg-emerald-500/25"
  }

  return (
    <section
      aria-label="KUGURISHA.COM Promotional Banner"
      className="group/banner mt-20 sm:mt-28 mb-10 w-full relative rounded-[2.5rem] overflow-hidden bg-white text-slate-900 border border-slate-200/80 shadow-[0_24px_70px_-18px_rgba(15,23,42,0.12)] dark:bg-[#060b16] dark:text-white dark:border-slate-800/90 dark:shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)] transition-colors duration-500"
    >
      {/* ── Ambient Atmospheric Orbs (Teal-Blue) ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute -top-[30%] -left-[15%] h-[560px] w-[560px] rounded-full bg-[#4A839D]/10 blur-[140px] dark:bg-[#4A839D]/20 transition-colors duration-500 animate-[float_18s_ease-in-out_infinite]" />
        <div className="absolute -bottom-[30%] -right-[12%] h-[560px] w-[560px] rounded-full bg-[#4A839D]/10 blur-[140px] dark:bg-[#4A839D]/15 transition-colors duration-500 animate-[float_22s_ease-in-out_infinite_reverse]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#4A839D]/5 blur-[120px] dark:bg-[#4A839D]/10 animate-[float_26s_ease-in-out_infinite]" />
        <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#4A839D]/40 to-transparent dark:via-[#4A839D]/30" />
      </div>

      <div className="grid lg:grid-cols-12 relative z-10">
        {/* ═════════ LEFT COLUMN ═════════ */}
        <div className="lg:col-span-6 p-7 sm:p-11 lg:p-14 flex flex-col justify-center">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#4A839D]/30 bg-[#4A839D]/5 px-3.5 py-1.5 mb-5 dark:border-[#4A839D]/20 dark:bg-[#4A839D]/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4A839D] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4A839D]" />
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#4A839D] dark:text-[#5B9CB8]">
              Icyerekezo & Isoko Rya KUGURISHA.COM
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-5xl lg:text-[3.1rem] font-black leading-[1.14] tracking-tight mb-5 min-h-[115px] sm:min-h-[135px] lg:min-h-[164px] flex items-start">
            <span className="bg-gradient-to-br from-slate-900 via-slate-800 to-[#4A839D] bg-clip-text text-transparent dark:from-white dark:via-slate-100 dark:to-[#5B9CB8]">
              <BannerTypewriter phrases={HERO_PHRASES} />
            </span>
          </h2>

          {/* Accent bar */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-20 h-1.5 bg-gradient-to-r from-[#4A839D] to-[#5B9CB8] rounded-full" />
            <div className="w-3 h-1.5 bg-[#4A839D]/30 rounded-full" />
          </div>

          <p className="text-slate-600 dark:text-slate-300/90 text-[15px] leading-[1.7] max-w-lg mb-7">
            Waba ufite inzu, imodoka, ikibanza, cyangwa ibindi bikoresho wagurisha,{" "}
            <span className="font-extrabold text-slate-900 dark:text-white underline decoration-[#4A839D]/50 decoration-2 underline-offset-4">
              KUGURISHA.COM
            </span>{" "}
            niyo nzira yawe yihuse yo kubona abaguzi. Huza n'abantu bakeneye ibyo utanga vuba.
          </p>

          {/* Objective cards */}
          <div className="grid sm:grid-cols-3 gap-3 mb-8">
            {VISION_OBJECTIVES.map((item) => {
              const isActive = activeObjectiveId === item.id
              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveObjectiveId(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      setActiveObjectiveId(item.id)
                    }
                  }}
                  className={getObjectiveStyles(item.accent, isActive)}
                >
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-extrabold tracking-wider uppercase mb-2 ${getTagStyles(item.accent)}`}>
                    {item.tag}
                  </span>
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white mb-1">
                    {item.title}
                  </div>
                  <p className="text-[11.5px] leading-snug text-slate-600 dark:text-slate-300/90">
                    {item.objective}
                  </p>
                </div>
              )
            })}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#4A839D] to-[#5B9CB8] px-8 py-4 text-white font-bold text-sm tracking-wide shadow-[0_12px_28px_-8px_rgba(74,131,157,0.6)] hover:shadow-[0_18px_36px_-8px_rgba(74,131,157,0.75)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#4A839D]/40"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover/btn:translate-x-full transition-transform duration-700"
              />
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                <Icon name="plus" size={15} />
              </span>
              <span>Kora Konti</span>
              <Icon
                name="arrow-right"
                size={16}
                className="ml-0.5 opacity-85 group-hover/btn:translate-x-1 transition-transform duration-300"
              />
            </button>
          </div>

          {/* Trust pills */}
          <div className="mt-9 pt-6 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-50/90 px-4 py-2 text-slate-700 shadow-2xs hover:border-[#4A839D]/40 hover:bg-[#4A839D]/5 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-[#4A839D]/50 dark:hover:bg-slate-800 transition-colors">
              <Icon name="map-pin" size={14} className="text-[#4A839D] dark:text-[#5B9CB8]" />
              <span className="text-xs font-bold">Mu Rwanda hose</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-50/90 px-4 py-2 text-slate-700 shadow-2xs hover:border-[#4A839D]/40 hover:bg-[#4A839D]/5 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-[#4A839D]/50 dark:hover:bg-slate-800 transition-colors">
              <Icon name="users" size={14} className="text-[#4A839D] dark:text-[#5B9CB8]" />
              <span className="text-xs font-bold">Abaguzi n'abagurisha</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-50/90 px-4 py-2 text-slate-700 shadow-2xs hover:border-emerald-300 hover:bg-emerald-50/60 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-emerald-500/50 dark:hover:bg-slate-800 transition-colors">
              <Icon name="spark" size={14} className="text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-bold">Byoroshye gukoresha</span>
            </div>
          </div>
        </div>

        {/* ═════════ RIGHT COLUMN ═════════ */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          className="lg:col-span-6 relative min-h-[560px] lg:min-h-full overflow-hidden flex items-center justify-center p-6 sm:p-10 lg:p-12 border-t lg:border-t-0 lg:border-l border-slate-200/70 dark:border-slate-800/80"
        >
          {/* Stage gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-[#4A839D]/5 to-[#4A839D]/10 dark:from-[#0b1530] dark:via-[#0a1222] dark:to-[#050a14] transition-colors duration-500" />

          {/* Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover/banner:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(460px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(74, 131, 157, 0.18), transparent 70%)`,
            }}
          />

          {/* Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 text-slate-900/[0.04] dark:text-white/[0.05] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
              backgroundSize: "38px 38px",
              transform: "perspective(600px) rotateX(55deg) scale(2)",
              transformOrigin: "top center",
            }}
          />

          {/* Floating nodes */}
          <div aria-hidden="true" className="absolute top-1/4 left-1/4 h-3.5 w-3.5 rounded-full bg-[#4A839D]/80 blur-[3px] shadow-[0_0_24px_8px_rgba(74,131,157,0.5)] animate-pulse" />
          <div aria-hidden="true" className="absolute bottom-1/3 right-1/4 h-3 w-3 rounded-full bg-[#5B9CB8]/80 blur-[3px] shadow-[0_0_20px_6px_rgba(91,156,184,0.5)] animate-pulse" style={{ animationDelay: "1s" }} />
          <div aria-hidden="true" className="absolute top-1/2 right-1/3 h-2 w-2 rounded-full bg-emerald-400/80 blur-[2px] shadow-[0_0_16px_5px_rgba(52,211,153,0.5)] animate-pulse" style={{ animationDelay: "2s" }} />

          {/* Card stack */}
          <div
            style={{
              transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transformStyle: "preserve-3d",
            }}
            className="relative z-10 flex flex-col gap-5 w-full max-w-[450px] mb-12 transition-transform duration-200 ease-out"
          >
            {/* Card 1 — Buyer */}
            <div
              className={`group/card rounded-2xl bg-white/90 backdrop-blur-xl border shadow-[0_14px_34px_-8px_rgba(15,23,42,0.10)] hover:shadow-[0_22px_44px_-10px_rgba(74,131,157,0.2)] p-4 sm:p-5 dark:bg-slate-900/75 dark:shadow-[0_18px_38px_rgba(0,0,0,0.55)] md:-translate-x-4 hover:md:-translate-x-2 transition-all duration-300 ${
                activeObjectiveId === "trust"
                  ? "border-[#4A839D]/70 ring-2 ring-[#4A839D]/20 dark:border-[#4A839D]/70"
                  : "border-slate-200/85 hover:border-[#4A839D]/50 dark:border-white/10 dark:hover:border-[#4A839D]/50"
              }`}
            >
              <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/20" />
              <div className="flex items-center gap-3.5 sm:gap-4">
                <ThreeDPerson role="buyer" className="group-hover/card:-translate-y-1 transition-transform duration-300" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Icon name="search" size={15} className="text-[#4A839D] dark:text-[#5B9CB8] shrink-0" />
                      <h3 className="text-slate-900 dark:text-white font-bold text-[15px] truncate">
                        <BannerTypewriter phrases={CARD_BUY_PHRASES} cursorHeight="0.9em" />
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-md bg-[#4A839D]/10 px-2 py-0.5 text-[10px] font-extrabold text-[#4A839D] dark:bg-[#4A839D]/20 dark:text-[#5B9CB8]">
                      UMUGUZI
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300/90 text-[13px] mt-1.5 leading-relaxed">
                    Shakisha ibicuruzwa, urebe ibisobanuro hanyuma uhuze n'ubigurisha.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 — Seller (Focal) */}
            <div
              className={`group/card relative rounded-2xl bg-white/95 backdrop-blur-xl border shadow-[0_20px_48px_-12px_rgba(74,131,157,0.28)] hover:shadow-[0_26px_54px_-10px_rgba(74,131,157,0.4)] p-4 sm:p-5 dark:bg-slate-900/90 dark:shadow-[0_24px_48px_rgba(0,0,0,0.7)] md:translate-x-4 hover:md:translate-x-2 z-20 md:scale-[1.03] transition-all duration-300 ${
                activeObjectiveId === "liquidity"
                  ? "border-[#4A839D]/80 ring-2 ring-[#4A839D]/25 dark:border-[#4A839D]/80"
                  : "border-[#4A839D]/40 hover:border-[#4A839D]/70 dark:border-[#4A839D]/30 dark:hover:border-[#4A839D]/70"
              }`}
            >
              {/* Animated conic border accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-60 group-hover/card:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "conic-gradient(from 90deg at 50% 50%, rgba(74,131,157,0) 0deg, rgba(74,131,157,0.35) 90deg, rgba(165,200,214,0.35) 180deg, rgba(74,131,157,0.35) 270deg, rgba(74,131,157,0) 360deg)",
                  mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  maskComposite: "exclude",
                  WebkitMaskComposite: "xor",
                  padding: "1px",
                }}
              />
              <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#4A839D]/40 to-transparent dark:via-[#4A839D]/40" />
              <div className="flex items-center gap-3.5 sm:gap-4">
                <ThreeDPerson role="seller" className="group-hover/card:-translate-y-1 transition-transform duration-300" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Icon name="globe" size={15} className="text-[#4A839D] dark:text-[#5B9CB8] shrink-0" />
                      <h3 className="text-slate-900 dark:text-white font-bold text-[15px] truncate">
                        <BannerTypewriter phrases={CARD_SELL_PHRASES} cursorHeight="0.9em" />
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-md bg-[#4A839D]/10 px-2 py-0.5 text-[10px] font-extrabold text-[#4A839D] dark:bg-[#4A839D]/20 dark:text-[#5B9CB8]">
                      UMUGURISHA
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300/90 text-[13px] mt-1.5 leading-relaxed">
                    Shyiraho amatangazo y'ibyo ugurisha, wongere amahirwe yo kubonwa n'ababikeneye.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 — Connector */}
            <div
              className={`group/card rounded-2xl bg-white/90 backdrop-blur-xl border shadow-[0_14px_34px_-8px_rgba(15,23,42,0.10)] hover:shadow-[0_22px_44px_-10px_rgba(16,185,129,0.28)] p-4 sm:p-5 dark:bg-slate-900/75 dark:shadow-[0_18px_38px_rgba(0,0,0,0.55)] md:-translate-x-2 hover:md:translate-x-0 transition-all duration-300 ${
                activeObjectiveId === "reach"
                  ? "border-emerald-500/70 ring-2 ring-emerald-500/20 dark:border-emerald-400/70"
                  : "border-slate-200/85 hover:border-emerald-300/90 dark:border-white/10 dark:hover:border-emerald-400/50"
              }`}
            >
              <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/20" />
              <div className="flex items-center gap-3.5 sm:gap-4">
                <ThreeDPerson role="connector" className="group-hover/card:-translate-y-1 transition-transform duration-300" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Icon name="spark" size={15} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <h3 className="text-slate-900 dark:text-white font-bold text-[15px] truncate">
                        <BannerTypewriter phrases={CARD_CHAT_PHRASES} cursorHeight="0.9em" />
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                      UBWUMVIKANE
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300/90 text-[13px] mt-1.5 leading-relaxed">
                    Abaguzi n'abacuruzi bashobora kuvugana kugira ngo bumvikane ku bicuruzwa.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Status bar */}
          <div className="absolute bottom-5 sm:bottom-6 inset-x-5 sm:inset-x-8 flex flex-wrap items-center justify-between gap-3 z-20">
            <div className="flex items-center gap-2.5 rounded-full bg-white/92 backdrop-blur-md px-4 py-2 border border-slate-200/85 shadow-sm dark:bg-slate-900/80 dark:border-white/10 dark:shadow-lg">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4A839D]" />
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider dark:text-slate-200">Kigali</span>
              <span className="text-slate-300 dark:text-slate-600 text-[10px]">•</span>
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider dark:text-slate-200">Musanze</span>
              <span className="text-slate-300 dark:text-slate-600 text-[10px]">•</span>
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider dark:text-slate-200">Rubavu</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-emerald-50/95 backdrop-blur-md px-3.5 py-2 border border-emerald-200/90 shadow-sm dark:bg-emerald-500/15 dark:border-emerald-500/30 dark:shadow-lg">
              <Icon name="shield" size={13} className="text-emerald-600 dark:text-emerald-400" />
              <span className="text-[10.5px] font-extrabold text-emerald-700 uppercase tracking-wide dark:text-emerald-300">
                Yizewe 100%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes for the aurora drift */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%      { transform: translate(30px, -20px) scale(1.05); }
        }
      `}</style>
    </section>
  )
}