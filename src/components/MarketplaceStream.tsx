import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

/* ──────────────────────────────────────────────────────────────────────────
   TYPES
   ────────────────────────────────────────────────────────────────────────── */
export type MarketplaceListing = {
  id: string
  title: string
  description: string | null
  price: number | null
  currency: string
  condition: string | null
  listing_type: string
  created_at: string
  contact_phone_number?: string | null
  category: { name: string } | null
  location: {
    province: string
    district: string | null
    sector: string | null
  } | null
}

type IconName =
  | "map-pin"
  | "arrow-right"
  | "plus"
  | "search"
  | "phone"
  | "spark"
  | "shield"
  | "globe"
  | "users"
  | "cart"
  | "copy"
  | "check"
  | "trending"
  | "clock"

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName
  size?: number
  className?: string
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true as const,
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
    case "phone":
      return <svg {...common}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
    case "spark":
      return <svg {...common}><path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></svg>
    case "shield":
      return <svg {...common}><path d="M12 21s8-3.5 8-10V5l-8-3-8 3v6c0 6.5 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>
    case "globe":
      return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" /></svg>
    case "users":
      return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 20a5 5 0 0 0-3-4.6" /></svg>
    case "cart":
      return <svg {...common}><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
    case "copy":
      return <svg {...common}><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
    case "check":
      return <svg {...common}><path d="M20 6 9 17l-5-5" /></svg>
    case "trending":
      return <svg {...common}><path d="m22 7-8.5 8.5-5-5L2 17" /><path d="M16 7h6v6" /></svg>
    case "clock":
      return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
    default:
      return null
  }
}

function formatPrice(listing: MarketplaceListing) {
  if (listing.listing_type === "free") return "Ubuntu"
  if (listing.price === null || listing.price === undefined) {
    return "Twandikire ku giciro"
  }
  return `FRW ${Number(listing.price).toLocaleString("en-US")}`
}

function formatLocation(listing: MarketplaceListing) {
  if (!listing.location) return "Rwanda"
  return [
    listing.location.sector,
    listing.location.district,
    listing.location.province,
  ].filter(Boolean).join(", ")
}

/* ──────────────────────────────────────────────────────────────────────────
   ANIMATION COMPONENTS
   ────────────────────────────────────────────────────────────────────────── */

function TypewriterText() {
  const phrases = [
    "Gura ibicuruzwa bishya ku isoko. Byose birizewe.",
    "Hamagara nyir'igicuruzwa ako kanya, utekanye.",
    "Reba aho ibintu biherereye mu Rwanda hose.",
    "Isoko ryuzuye amahirwe, ryubakiwe abanyarwanda."
  ]
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [reverse, setReverse] = useState(false)

  useEffect(() => {
    if (subIndex === phrases[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000)
      return () => clearTimeout(timeout)
    }
    if (subIndex === 0 && reverse) {
      setReverse(false)
      setIndex((prev) => (prev + 1) % phrases.length)
      return
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1))
    }, reverse ? 30 : 60)
    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse, phrases])

  return (
    <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400 max-w-md min-h-[40px] transition-colors duration-500">
      {phrases[index].substring(0, subIndex)}
      <span className="inline-block w-1 h-4 ml-1 bg-[#FF5D00] animate-pulse align-middle" />
    </p>
  )
}

function BannerTypewriter({ phrases, className }: { phrases: string[], className?: string }) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [reverse, setReverse] = useState(false)

  useEffect(() => {
    if (subIndex === phrases[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2500)
      return () => clearTimeout(timeout)
    }
    if (subIndex === 0 && reverse) {
      setReverse(false)
      setIndex((prev) => (prev + 1) % phrases.length)
      return
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1))
    }, reverse ? 25 : 50)
    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse, phrases])

  return (
    <span className={className}>
      {phrases[index].substring(0, subIndex)}
      <span className="inline-block w-1 h-[0.8em] ml-1 bg-[#FF5D00] animate-pulse align-middle" />
    </span>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   3D PROMOTIONAL BANNER (Light & Dark Mode Balanced)
   ────────────────────────────────────────────────────────────────────────── */

function PromotionalBanner() {
  const navigate = useNavigate()

  return (
    <div className="mt-20 sm:mt-28 mb-8 w-full relative rounded-[2.5rem] overflow-hidden bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/60 dark:bg-[#0a1120] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] dark:border-slate-800 transition-colors duration-500">
      
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] h-[500px] w-[500px] rounded-full bg-orange-100/50 blur-[120px] dark:bg-[#FF5D00]/10" />
        <div className="absolute -bottom-[20%] -right-[10%] h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-[120px] dark:bg-blue-500/10" />
      </div>

      <div className="grid lg:grid-cols-2 relative z-10">
        
        {/* ── LEFT SIDE: Typography & CTA ── */}
        <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          
          <h2 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black text-slate-900 dark:text-white leading-[1.15] tracking-tight mb-4 min-h-[140px] sm:min-h-[120px]">
            <BannerTypewriter 
              phrases={[
                "IBYO UFITE, BIGURISHE UYU MUNSI.",
                "INJIZA AMAFARANGA! KODESHA INZU YAWE.",
                "GURISHA IBINTU UTAGIKORESHA UBU."
              ]} 
            />
          </h2>
          
          <div className="w-24 h-1.5 bg-[#FF5D00] rounded-full mb-8" />

          <p className="text-slate-600 dark:text-slate-300 text-[15px] leading-relaxed max-w-md mb-10">
            Waba ufite inzu, imodoka,ikibanza, cyangwa ibindi bikoresho wagurisha, <span className="font-bold text-slate-900 dark:text-white">KUGURISHA.COM</span> niyo nzira yawe yihuse yo kubona abaguzi. Huza n'abantu bakeneye ibyo utanga vuba.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <button 
              onClick={() => navigate("/register")}
              className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#FF5D00] px-8 py-3.5 text-white transition-all hover:bg-[#e05200] hover:scale-105 active:scale-95 shadow-[0_8px_20px_-8px_rgba(255,93,0,0.5)]"
            >
              <Icon name="plus" size={18} />
              <span className="font-bold text-sm tracking-wide"> Kora Konti</span>
              <Icon name="arrow-right" size={16} className="ml-1 opacity-70 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-700 dark:bg-slate-800/50">
              <Icon name="map-pin" size={14} className="text-blue-500" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Mu Rwanda hose</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-700 dark:bg-slate-800/50">
              <Icon name="users" size={14} className="text-[#FF5D00]" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Abaguzi n'abagurisha</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-700 dark:bg-slate-800/50">
              <Icon name="spark" size={14} className="text-emerald-500" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Byoroshye gukoresha</span>
            </div>
          </div>
        </div>

        {/* ── RIGHT SIDE: 3D CSS Composition with 3 Cards ── */}
        <div className="relative min-h-[500px] lg:min-h-full overflow-hidden hidden md:flex items-center justify-center p-8 perspective-[1000px]">
          
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-[#1a2b4c] dark:via-[#0f172a] dark:to-[#0a1120]" />
          
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{
            backgroundImage: `linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            transform: 'rotateX(60deg) scale(2)',
            transformOrigin: 'top center'
          }} />

          <div className="absolute top-1/4 left-1/3 h-4 w-4 rounded-full bg-orange-400 blur-[4px] shadow-[0_0_20px_8px_rgba(251,146,60,0.5)] animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 h-3 w-3 rounded-full bg-blue-400 blur-[4px] shadow-[0_0_15px_6px_rgba(96,165,250,0.5)] animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 right-1/3 h-2 w-2 rounded-full bg-emerald-400 blur-[2px] shadow-[0_0_10px_4px_rgba(52,211,153,0.5)] animate-pulse" style={{ animationDelay: '2s' }} />

          <div className="relative z-10 flex flex-col gap-5 w-full max-w-[420px] transform transition-transform duration-700 hover:rotate-y-[-5deg] hover:rotate-x-[5deg]">
            
            <div className="rounded-2xl bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-5 dark:bg-white/[0.04] dark:border-white/10 dark:shadow-[0_15px_30px_rgba(0,0,0,0.4)] transform -translate-x-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 dark:bg-blue-500/20 dark:border-blue-400/30">
                  <Icon name="search" size={22} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white font-bold text-[15px]">
                    <BannerTypewriter phrases={["Kugura byoroshye", "Shakisha ibicuruzwa", "Kugura utekanye"]} />
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-[13px] mt-1 leading-relaxed">Shakisha ibicuruzwa, urebe ibisobanuro hanyuma uhuze n'ubigurisha.</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-5 dark:bg-white/[0.06] dark:border-white/10 dark:shadow-[0_15px_30px_rgba(0,0,0,0.5)] transform translate-x-6 z-20 scale-105">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 dark:bg-purple-500/20 dark:border-purple-400/30">
                  <Icon name="globe" size={22} className="text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white font-bold text-[15px]">
                    <BannerTypewriter phrases={["Kugurisha byoroshye", "Shyiraho itangazo", "Reba amahirwe"]} />
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-[13px] mt-1 leading-relaxed">Shyiraho amatangazo y'ibyo ugurisha, wongere amahirwe yo kubonwa n'ababikeneye.</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-5 dark:bg-white/[0.04] dark:border-white/10 dark:shadow-[0_15px_30px_rgba(0,0,0,0.4)] transform -translate-x-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 dark:bg-emerald-500/20 dark:border-emerald-400/30">
                  <Icon name="spark" size={22} className="text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-slate-900 dark:text-white font-bold text-[15px]">
                    <BannerTypewriter phrases={["Guhana amakuru", "Vugana n'abandi", "Bumvikane neza"]} />
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-[13px] mt-1 leading-relaxed">Abaguzi n'abacuruzi bashobora kuvugana kugira ngo bumvikane ku bicuruzwa.</p>
                </div>
              </div>
            </div>

          </div>

          <div className="absolute bottom-6 left-8 right-8 flex flex-col sm:flex-row items-center justify-between gap-3 pointer-events-none">
            <div className="flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-md px-4 py-2 border border-white shadow-sm dark:bg-black/40 dark:border-white/10 dark:shadow-lg">
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider dark:text-slate-300">Kigali</span>
              <span className="text-slate-300 dark:text-slate-600 text-[10px]">•</span>
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider dark:text-slate-300">Musanze</span>
              <span className="text-slate-300 dark:text-slate-600 text-[10px]">•</span>
              <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider dark:text-slate-300">Rubavu</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 backdrop-blur-md px-3 py-1.5 border border-emerald-200 shadow-sm dark:bg-emerald-500/20 dark:border-emerald-500/30 dark:shadow-lg">
              <Icon name="shield" size={12} className="text-emerald-600 dark:text-emerald-400" />
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide dark:text-emerald-300">Yizewe 100%</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   PROPS
   ────────────────────────────────────────────────────────────────────────── */
type MarketplaceStreamProps = {
  listings: MarketplaceListing[]
  images: Record<string, string>
  loading?: boolean
  search?: string
}

export default function MarketplaceStream({
  listings,
  images,
  loading = false,
  search = "",
}: MarketplaceStreamProps) {
  const navigate = useNavigate()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [openPhoneId, setOpenPhoneId] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // 🟢 IMPROVED MOBILE DETECTION
  // Uses matchMedia for highly accurate device detection (touch + screen size)
  const [isMobileDevice, setIsMobileDevice] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      const isTouch = window.matchMedia("(pointer: coarse)").matches
      const isSmallScreen = window.innerWidth <= 768
      setIsMobileDevice(isTouch || isSmallScreen)
    }
    
    // Check on mount
    checkMobile()
    
    // Listen for resize / orientation changes
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const filteredListings = useMemo(() => {
    const query = search.toLowerCase().trim()
    if (!query) return listings

    return listings.filter((listing) =>
      listing.title.toLowerCase().includes(query) ||
      listing.description?.toLowerCase().includes(query) ||
      listing.category?.name.toLowerCase().includes(query) ||
      formatLocation(listing).toLowerCase().includes(query)
    )
  }, [listings, search])

  useEffect(() => {
    if (isHovered || loading || filteredListings.length <= 1) return
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: "smooth" })
        } else {
          scrollRef.current.scrollBy({ left: 280, behavior: "smooth" })
        }
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [isHovered, loading, filteredListings.length])

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -300, behavior: "smooth" })
  }

  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 300, behavior: "smooth" })
  }

  const handleCallClick = (listing: MarketplaceListing) => {
    const phone = listing.contact_phone_number?.trim()
    if (!phone) return

    // 🟢 SMARTER CALL LOGIC
    if (isMobileDevice) {
      // Open native dialer immediately
      window.location.href = `tel:${phone.replace(/\s+/g, "")}`
    } else {
      // Show inline popover on desktop
      setOpenPhoneId((prev) => (prev === listing.id ? null : listing.id))
    }
  }

  const copyPhoneNumber = (listing: MarketplaceListing) => {
    const phone = listing.contact_phone_number?.trim()
    if (!phone) return
    navigator.clipboard.writeText(phone)
    setCopiedId(listing.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="relative w-full overflow-hidden bg-[#f8fafc] py-16 transition-colors duration-300 dark:bg-[#070d14] sm:py-24">
      
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-white blur-[120px] dark:bg-white/[0.02]" />
        <div className="absolute -bottom-40 right-0 h-[600px] w-[600px] rounded-full bg-blue-50/50 blur-[120px] dark:bg-[#102436]/30" />
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-50/30 blur-[100px] dark:bg-[#FF5D00]/[0.02]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* ── HEADER ── */}
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300 mb-3">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#FF5D00] opacity-75" />
                <span className="relative flex h-1.5 w-1.5 rounded-full bg-[#FF5D00]" />
              </span>
              Isoko Rishya
            </div>
            
            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Ibiheruka
            </h2>

            <TypewriterText />
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={scrollLeft} 
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10" 
              aria-label="Previous"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button 
              onClick={scrollRight} 
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10" 
              aria-label="Next"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
            <button
              onClick={() => navigate("/Listings")}
              className="group hidden sm:flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-95 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
            >
              Reba byose
              <Icon name="arrow-right" size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* ── PRODUCT CARDS ── */}
        {loading ? (
          <div className="flex gap-4 overflow-hidden">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-[240px] h-[340px] rounded-xl bg-slate-200/70 dark:bg-white/5 animate-pulse border border-slate-200 dark:border-white/10" />
            ))}
          </div>
        ) : filteredListings.length > 0 ? (
          <div 
            ref={scrollRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-6 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredListings.map((listing) => {
              const image = images[listing.id]
              const hasValidPhone = Boolean(
                listing.contact_phone_number &&
                listing.contact_phone_number.trim().length > 0
              )
              const showPhonePopover = openPhoneId === listing.id && hasValidPhone

              return (
                <div 
                  key={listing.id} 
                  className="group relative flex w-[240px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg dark:border-white/10 dark:bg-[#0f1e2b] dark:hover:border-white/20"
                >
                  <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
                    {image ? (
                      <img src={image} alt={listing.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-300 dark:text-slate-600">
                        <Icon name="search" size={28} />
                      </div>
                    )}
                    {listing.listing_type === "free" && (
                      <div className="absolute top-2 right-2 rounded-md bg-emerald-500 px-2 py-0.5 text-[9px] font-black uppercase tracking-wide text-white shadow-sm">
                        Ubuntu
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="mb-1.5 line-clamp-2 text-sm font-bold leading-snug text-slate-900 dark:text-white">
                      {listing.title}
                    </h3>

                    <p className="mb-2.5 text-lg font-black text-[#FF5D00]">
                      {formatPrice(listing)}
                    </p>

                    <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-300">
                      <Icon name="map-pin" size={10} className="text-[#FF5D00]" />
                      <span className="truncate max-w-[150px]">{formatLocation(listing)}</span>
                    </div>

                    {showPhonePopover && (
                      <div className="mb-3 flex items-center justify-between gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 p-2 dark:border-emerald-500/30 dark:bg-emerald-500/10">
                        <a
                          href={`tel:${listing.contact_phone_number?.replace(/\s+/g, "")}`}
                          className="truncate text-[11px] font-bold text-emerald-700 hover:underline dark:text-emerald-300"
                        >
                          {listing.contact_phone_number}
                        </a>
                        <button
                          onClick={() => copyPhoneNumber(listing)}
                          className="flex shrink-0 items-center gap-1 rounded-md bg-white px-2 py-1 text-[9px] font-bold text-emerald-600 shadow-sm transition hover:bg-emerald-50 dark:bg-white/10 dark:text-emerald-300"
                        >
                          {copiedId === listing.id ? (
                            <><Icon name="check" size={10} />Byakopewe</>
                          ) : (
                            <><Icon name="copy" size={10} />Kopi</>
                          )}
                        </button>
                      </div>
                    )}

                    <div className="mt-auto flex items-center gap-2 border-t border-slate-100 pt-3 dark:border-white/10">
                      <button 
                        onClick={() => navigate(`/listing/${listing.id}`)}
                        className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#FF5D00] px-3 text-xs font-black text-white transition-all hover:bg-[#e05200] active:scale-95"
                      >
                        Reba
                        <Icon name="arrow-right" size={13} />
                      </button>
                      
                      {/* 🟢 UPDATED CALL BUTTON WITH TITLE */}
                      <button 
                        onClick={() => handleCallClick(listing)}
                        disabled={!hasValidPhone}
                        title={hasValidPhone ? (isMobileDevice ? "Hamagara ubu" : "Reba nimero") : "Nta nimero ihari"}
                        className="flex h-9 w-10 items-center justify-center rounded-lg bg-emerald-500 text-white transition-all hover:bg-emerald-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Icon name="phone" size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-16 text-center dark:border-white/10 dark:bg-white/5">
            <Icon name="search" size={36} className="mb-3 text-slate-400 dark:text-slate-500" />
            <h4 className="text-base font-bold text-slate-900 dark:text-white">Nta bintu bibonetse</h4>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Nta bicuruzwa bihuye n'ibyo ushakisha ubu.</p>
          </div>
        )}

        <PromotionalBanner />
        
      </div>
    </div>
  )
}