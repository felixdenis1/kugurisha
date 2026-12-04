import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import PromotionalBanner from "./PromotionalBanner"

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
  | "map-pin" | "arrow-right" | "plus" | "search" | "phone"
  | "spark" | "shield" | "globe" | "users" | "cart"
  | "copy" | "check" | "trending" | "clock" | "external-link"

function Icon({ name, size = 18, className = "" }: {
  name: IconName; size?: number; className?: string
}) {
  const common = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 2,
    strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
    className, "aria-hidden": true as const,
  }
  switch (name) {
    case "search": return <svg {...common}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
    case "map-pin": return <svg {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
    case "arrow-right": return <svg {...common}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
    case "plus": return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>
    case "phone": return <svg {...common}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
    case "spark": return <svg {...common}><path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></svg>
    case "shield": return <svg {...common}><path d="M12 21s8-3.5 8-10V5l-8-3-8 3v6c0 6.5 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>
    case "globe": return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /><path d="M2 12h20" /></svg>
    case "users": return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 20a5 5 0 0 0-3-4.6" /></svg>
    case "cart": return <svg {...common}><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
    case "copy": return <svg {...common}><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
    case "check": return <svg {...common}><path d="M20 6 9 17l-5-5" /></svg>
    case "trending": return <svg {...common}><path d="m22 7-8.5 8.5-5-5L2 17" /><path d="M16 7h6v6" /></svg>
    case "clock": return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
    case "external-link": return <svg {...common}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
    default: return null
  }
}

function formatPrice(listing: MarketplaceListing) {
  if (listing.listing_type === "free") return "Ubuntu"
  if (listing.price === null || listing.price === undefined) return "Twandikire ku giciro"
  return `FRW ${Number(listing.price).toLocaleString("en-US")}`
}

function formatLocation(listing: MarketplaceListing) {
  if (!listing.location) return "Rwanda"
  return [listing.location.sector, listing.location.district, listing.location.province]
    .filter(Boolean)
    .join(", ")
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
  const [isMobileDevice, setIsMobileDevice] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      const isTouch = window.matchMedia("(pointer: coarse)").matches
      const isSmallScreen = window.innerWidth <= 768
      setIsMobileDevice(isTouch || isSmallScreen)
    }
    checkMobile()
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
          scrollRef.current.scrollBy({ left: 240, behavior: "smooth" })
        }
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [isHovered, loading, filteredListings.length])

  const handleCallClick = (listing: MarketplaceListing) => {
    const phone = listing.contact_phone_number?.trim()
    if (!phone) return
    if (isMobileDevice) {
      window.location.href = `tel:${phone.replace(/\s+/g, "")}`
    } else {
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
    <div className="relative w-full overflow-hidden bg-[#f8fafc] py-12 transition-colors duration-300 dark:bg-[#070d14] sm:py-20">
      
      {/* ── Ambient orbs ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[620px] w-[620px] rounded-full bg-white blur-[130px] dark:bg-white/[0.02]" />
        <div className="absolute -bottom-40 right-0 h-[620px] w-[620px] rounded-full bg-[#4A839D]/10 blur-[130px] dark:bg-[#4A839D]/5" />
        <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5D00]/5 blur-[110px] dark:bg-[#FF5D00]/[0.02]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* ── HEADER (Small, clean, split layout) ── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4A839D]/30 bg-[#4A839D]/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#4A839D] shadow-sm dark:border-[#4A839D]/20 dark:bg-[#4A839D]/10 dark:text-[#5B9CB8] mb-3">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#4A839D] opacity-75" />
                <span className="relative flex h-1.5 w-1.5 rounded-full bg-[#4A839D]" />
              </span>
              Isoko Rishya
            </div>

            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              <span className="bg-gradient-to-r from-slate-900 via-[#4A839D] to-[#FF5D00] bg-clip-text text-transparent dark:from-white dark:via-[#5B9CB8] dark:to-[#FF5D00]">
                Ibiheruka
              </span>
            </h2>

            <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
              Shakisha ibicuruzwa bishya ku isoko ryizewe. Huza n'abagurisha ako kanya mu Rwanda hose.
            </p>
          </div>

          {/* Far Right Button (Responsive) */}
          <div className="mt-2 sm:mt-0">
            <button
              onClick={() => navigate("/Listings")}
              className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#4A839D] to-[#5B9CB8] px-6 py-2.5 text-[13px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(74,131,157,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(74,131,157,0.75)] active:scale-95"
            >
              <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
              Reba byose
              <Icon name="arrow-right" size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* ── PRODUCT CARDS ── */}
        {loading ? (
          <div className="flex gap-4 overflow-hidden">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-[220px] shrink-0 rounded-xl border border-slate-200 bg-white p-0 dark:border-white/10 dark:bg-[#0f1e2b]">
                <div className="aspect-[4/5] animate-pulse rounded-t-xl bg-slate-200/70 dark:bg-white/5" />
                <div className="space-y-2 p-3">
                  <div className="h-3 w-4/5 animate-pulse rounded bg-slate-200/70 dark:bg-white/5" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200/70 dark:bg-white/5" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200/70 dark:bg-white/5" />
                  <div className="mt-3 flex gap-2">
                    <div className="h-8 w-8 animate-pulse rounded-full bg-slate-200/70 dark:bg-white/5" />
                    <div className="h-8 w-8 animate-pulse rounded-full bg-slate-200/70 dark:bg-white/5" />
                  </div>
                </div>
              </div>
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
              const hasValidPhone = Boolean(listing.contact_phone_number && listing.contact_phone_number.trim().length > 0)
              const showPhonePopover = openPhoneId === listing.id && hasValidPhone

              return (
                <div
                  key={listing.id}
                  className="group relative flex w-[220px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_4px_14px_-6px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4A839D]/50 hover:shadow-[0_20px_40px_-15px_rgba(74,131,157,0.25)] dark:border-white/10 dark:bg-[#0f1e2b] dark:shadow-[0_4px_14px_-6px_rgba(0,0,0,0.5)] dark:hover:border-[#4A839D]/50 dark:hover:shadow-[0_24px_48px_-15px_rgba(0,0,0,0.7)]"
                >
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/20" />

                  {/* ── IMAGE (Full view, gray background framing) ── */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 p-2 dark:bg-slate-800/80">
                    <div className="relative h-full w-full overflow-hidden rounded-lg">
                      {image ? (
                        <>
                          <img
                            src={image}
                            alt={listing.title}
                            loading="lazy"
                            className="h-full w-full object-contain transition-transform duration-[700ms] ease-out group-hover:scale-[1.05]"
                          />
                          <div aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                        </>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-300 dark:text-slate-600">
                          <Icon name="search" size={26} />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* ── BODY ── */}
                  <div className="flex flex-1 flex-col p-3">
                    <h3 className="mb-1 line-clamp-2 text-[13px] font-bold leading-snug text-slate-900 dark:text-white">
                      {listing.title}
                    </h3>

                    <p className="mb-2 text-base font-black tracking-tight text-[#FF5D00] dark:text-[#FF5D00]">
                      {formatPrice(listing)}
                    </p>

                    <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-md bg-slate-100 px-2 py-0.5 text-[9px] font-semibold text-slate-600 dark:bg-white/5 dark:text-slate-300">
                      <Icon name="map-pin" size={9} className="text-[#4A839D] dark:text-[#5B9CB8]" />
                      <span className="truncate max-w-[120px]">{formatLocation(listing)}</span>
                    </div>

                    {showPhonePopover && (
                      <div className="mb-2 flex items-center justify-between gap-1.5 rounded-lg border border-[#4A839D]/30 bg-[#4A839D]/5 p-1.5 dark:border-[#4A839D]/30 dark:bg-[#4A839D]/10">
                        <a
                          href={`tel:${listing.contact_phone_number?.replace(/\s+/g, "")}`}
                          className="truncate text-[10px] font-bold text-[#4A839D] hover:underline dark:text-[#5B9CB8]"
                        >
                          {listing.contact_phone_number}
                        </a>
                        <button
                          onClick={() => copyPhoneNumber(listing)}
                          className="flex shrink-0 items-center gap-1 rounded bg-white px-1.5 py-0.5 text-[8px] font-bold text-[#4A839D] shadow-sm transition hover:bg-[#4A839D]/5 dark:bg-white/10 dark:text-[#5B9CB8]"
                        >
                          {copiedId === listing.id ? (
                            <><Icon name="check" size={8} />Kopi</>
                          ) : (
                            <><Icon name="copy" size={8} />Kopi</>
                          )}
                        </button>
                      </div>
                    )}

                    {/* ── CIRCULAR BUTTONS ── */}
                    <div className="mt-auto flex items-center justify-end gap-2 border-t border-slate-100 pt-2 dark:border-white/10">
                      <button
                        onClick={() => handleCallClick(listing)}
                        disabled={!hasValidPhone}
                        title={hasValidPhone ? (isMobileDevice ? "Hamagara ubu" : "Reba nimero") : "Nta nimero ihari"}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF5D00]/10 text-[#FF5D00] transition-all hover:bg-[#FF5D00] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#FF5D00]/20 dark:text-[#FF5D00] dark:hover:bg-[#FF5D00] dark:hover:text-white"
                      >
                        <Icon name="phone" size={13} />
                      </button>
                      
                      <button
                        onClick={() => navigate(`/listing/${listing.id}`)}
                        className="group/reba flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4A839D] text-white shadow-[0_4px_12px_-4px_rgba(74,131,157,0.5)] transition-all hover:bg-[#3b6980] hover:shadow-[0_8px_16px_-4px_rgba(74,131,157,0.65)] active:scale-95 dark:bg-[#4A839D] dark:hover:bg-[#5B9CB8]"
                        title="Reba ibisobanuro"
                      >
                        <Icon name="arrow-right" size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white py-20 text-center shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#4A839D]/10 text-[#4A839D] dark:bg-[#4A839D]/20 dark:text-[#5B9CB8]">
              <Icon name="search" size={32} />
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">Nta bintu bibonetse</h4>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Nta bicuruzwa bihuye n'ibyo ushakisha ubu.</p>
          </div>
        )}

        {/* Promotional Banner (Sits on clean background) */}
        <PromotionalBanner />
      </div>
    </div>
  )
}