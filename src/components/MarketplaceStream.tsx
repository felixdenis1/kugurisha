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
    stroke: "currentColor", strokeWidth: 2.2,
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

  // Typewriter Logic
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [erasing, setErasing] = useState(false)

  // Extract dynamic data for the typewriter & smart paragraph
  const activeListings = useMemo(() => {
    return listings.slice(0, 5).map(l => ({
      title: l.title,
      district: l.location?.district || "Rwanda"
    }))
  }, [listings])

  const currentListing = activeListings[index % (activeListings.length || 1)] || { title: "icyo ushaka", district: "Rwanda" }
  
  useEffect(() => {
    if (activeListings.length === 0) return
    const currentTitle = currentListing.title

    if (!erasing && subIndex === currentTitle.length) {
      const t = setTimeout(() => setErasing(true), 2500) // Pause when fully typed
      return () => clearTimeout(t)
    }

    if (erasing && subIndex === 0) {
      const t = setTimeout(() => {
        setErasing(false)
        setIndex((i) => (i + 1) % activeListings.length)
      }, 300)
      return () => clearTimeout(t)
    }

    const t = setTimeout(
      () => setSubIndex((s) => s + (erasing ? -1 : 1)),
      erasing ? 30 : 60
    )
    return () => clearTimeout(t)
  }, [subIndex, erasing, index, currentListing, activeListings.length])

  const shownTitle = currentListing.title.substring(0, subIndex)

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
    }, 3500)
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
    <div className="relative w-full overflow-hidden bg-[#f7faff] py-12 transition-colors duration-300 dark:bg-slate-950 sm:py-20">
      
      {/* ── Ambient Background (The whole page now has this!) ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[620px] w-[620px] rounded-full bg-[#3B708B]/10 blur-[130px] dark:bg-[#3B708B]/10" />
        <div className="absolute -bottom-40 right-0 h-[620px] w-[620px] rounded-full bg-[#C45A1F]/10 blur-[130px] dark:bg-[#C45A1F]/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* 🆕 THE ENTIRE PAGE IS NOW IN A GRADIENT BLUR CARD */}
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/60 bg-gradient-to-r from-[#FDF1E9]/90 via-white/80 to-[#3B708B]/10 p-6 shadow-[0_20px_60px_-15px_rgba(59,112,139,0.15)] backdrop-blur-xl dark:border-white/10 dark:from-[#C45A1F]/10 dark:via-slate-900/80 dark:to-[#3B708B]/20 sm:p-10 lg:p-12">
          
          {/* Inner Glow for the whole card */}
          <div className="pointer-events-none absolute -inset-10 bg-gradient-to-r from-[#C45A1F]/10 to-[#3B708B]/10 blur-3xl" />

          <div className="relative z-10">
            
            {/* ── HEADER (Typewriter & 3D Badge) ── */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                {/* 3D Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#3B708B]/20 bg-white/80 px-3 py-1.5 shadow-[0_4px_10px_-2px_rgba(59,112,139,0.15)] backdrop-blur-md dark:border-[#3B708B]/30 dark:bg-slate-900/80 mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#C45A1F] opacity-75" />
                    <span className="relative flex h-2 w-2 rounded-full bg-[#C45A1F]" />
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#3B708B] dark:text-[#5B9CB8]">
                    Isoko Rishya
                  </span>
                </div>

                {/* Headline with Typewriter */}
                <h2 className="text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl text-slate-900 dark:text-white">
                  Haraburiki ngo ugure <br className="hidden sm:block" />
                  <span className="text-[#3B708B] dark:text-[#5B9CB8]">
                    {shownTitle}
                    <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] rounded-full bg-[#C45A1F] animate-pulse" />
                  </span>?
                </h2>

                {/* Smart Motion Paragraph */}
                <p className="mt-4 text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  Uziko ushobora kubona{" "}
                  <span className="inline-flex items-center">
                    <span 
                      key={`title-${index}`} 
                      className="font-black text-[#C45A1F] dark:text-[#E8956B] animate-in fade-in slide-in-from-bottom-2 duration-500"
                    >
                      {currentListing.title}
                    </span>
                  </span>{" "}
                  muri{" "}
                  <span className="inline-flex items-center">
                    <span 
                      key={`dist-${index}`} 
                      className="font-black text-[#3B708B] dark:text-[#5B9CB8] animate-in fade-in slide-in-from-top-2 duration-500"
                    >
                      {currentListing.district}
                    </span>
                  </span>?
                </p>
              </div>

              {/* Far Right Button (Teal 3D) */}
              <div className="mt-2 sm:mt-0">
                <button
                  onClick={() => navigate("/Listings")}
                  className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-[#4A8CAE] to-[#2A5266] px-6 py-3 text-[13px] font-black text-white shadow-[0_8px_20px_-6px_rgba(59,112,139,0.6)] ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-6px_rgba(59,112,139,0.8)] active:scale-95"
                >
                  <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
                  Reba byose
                  <Icon name="arrow-right" size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* ── PRODUCT CARDS ── */}
            {loading ? (
              <div className="flex gap-4 overflow-hidden">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-[220px] shrink-0 rounded-2xl border border-slate-200 bg-white p-0 dark:border-white/10 dark:bg-slate-900">
                    <div className="aspect-[4/5] animate-pulse rounded-t-2xl bg-slate-200/70 dark:bg-white/5" />
                    <div className="space-y-2 p-4">
                      <div className="h-3 w-4/5 animate-pulse rounded bg-slate-200/70 dark:bg-white/5" />
                      <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200/70 dark:bg-white/5" />
                      <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200/70 dark:bg-white/5" />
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
                      className="group relative flex w-[220px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C45A1F]/30 hover:shadow-[0_20px_40px_-15px_rgba(196,90,31,0.15)] dark:border-white/10 dark:bg-[#0f1e2b] dark:hover:border-[#C45A1F]/30 dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)]"
                    >
                      {/* Inner 3D Ring */}
                      <div aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-2xl border border-white/40 ring-1 ring-inset ring-black/5 dark:border-white/10 dark:ring-white/5" />

                      {/* ── IMAGE ── */}
                      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 p-2.5 dark:bg-slate-800/50">
                        <div className="relative h-full w-full overflow-hidden rounded-xl bg-white dark:bg-black/20">
                          {image ? (
                            <>
                              <img
                                src={image}
                                alt={listing.title}
                                loading="lazy"
                                className="h-full w-full object-contain transition-transform duration-[800ms] ease-out group-hover:scale-[1.08]"
                              />
                              <div aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                            </>
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-slate-300 dark:text-slate-600">
                              <Icon name="search" size={26} />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* ── BODY ── */}
                      <div className="flex flex-1 flex-col p-4">
                        <h3 className="mb-1.5 line-clamp-2 text-[13px] font-black leading-snug text-slate-900 dark:text-white group-hover:text-[#C45A1F] transition-colors">
                          {listing.title}
                        </h3>

                        <p className="mb-2 text-lg font-black tracking-tight text-[#C45A1F] dark:text-[#E8956B]">
                          {formatPrice(listing)}
                        </p>

                        <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-md bg-[#3B708B]/5 px-2 py-1 text-[9px] font-bold text-[#3B708B] dark:bg-[#3B708B]/20 dark:text-[#5B9CB8]">
                          <Icon name="map-pin" size={10} />
                          <span className="truncate max-w-[120px]">{formatLocation(listing)}</span>
                        </div>

                        {showPhonePopover && (
                          <div className="mb-2 flex items-center justify-between gap-1.5 rounded-lg border border-[#C45A1F]/20 bg-[#C45A1F]/5 p-1.5 dark:border-[#C45A1F]/30 dark:bg-[#C45A1F]/10">
                            <a
                              href={`tel:${listing.contact_phone_number?.replace(/\s+/g, "")}`}
                              className="truncate text-[10px] font-bold text-[#C45A1F] hover:underline dark:text-[#E8956B]"
                            >
                              {listing.contact_phone_number}
                            </a>
                            <button
                              onClick={() => copyPhoneNumber(listing)}
                              className="flex shrink-0 items-center gap-1 rounded bg-white px-1.5 py-0.5 text-[8px] font-bold text-[#C45A1F] shadow-sm transition hover:bg-[#C45A1F]/5 dark:bg-white/10 dark:text-[#E8956B]"
                            >
                              {copiedId === listing.id ? (
                                <><Icon name="check" size={8} />Kopi</>
                              ) : (
                                <><Icon name="copy" size={8} />Kopi</>
                              )}
                            </button>
                          </div>
                        )}

                        {/* ── 3D CIRCULAR BUTTONS ── */}
                        <div className="mt-auto flex items-center justify-end gap-2 border-t border-slate-100 pt-3 dark:border-white/5">
                          {/* Phone Button (Brand Orange 3D) */}
                          <button
                            onClick={() => handleCallClick(listing)}
                            disabled={!hasValidPhone}
                            title={hasValidPhone ? (isMobileDevice ? "Hamagara ubu" : "Reba nimero") : "Nta nimero ihari"}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FDF1E9] to-[#FAE1CE] text-[#C45A1F] shadow-sm ring-1 ring-[#C45A1F]/20 transition-all hover:-translate-y-0.5 hover:from-[#D97435] hover:to-[#C45A1F] hover:text-white hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 dark:from-[#C45A1F]/20 dark:to-[#C45A1F]/10 dark:text-[#E8956B] dark:ring-[#C45A1F]/30 dark:hover:from-[#C45A1F] dark:hover:to-[#A84A15] dark:hover:text-white"
                          >
                            <Icon name="phone" size={14} />
                          </button>
                          
                          {/* View Button (Teal 3D) */}
                          <button
                            onClick={() => navigate(`/listing/${listing.id}`)}
                            className="group/reba flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#4A8CAE] to-[#2A5266] text-white shadow-[0_4px_12px_-4px_rgba(59,112,139,0.5)] ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:from-[#3B708B] hover:to-[#1F3E4D] hover:shadow-[0_8px_16px_-4px_rgba(59,112,139,0.7)] active:scale-95"
                            title="Reba ibisobanuro"
                          >
                            <Icon name="arrow-right" size={14} className="transition-transform duration-300 group-hover/reba:translate-x-0.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white/50 py-20 text-center shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#3B708B]/10 text-[#3B708B] dark:bg-[#3B708B]/20 dark:text-[#5B9CB8]">
                  <Icon name="search" size={32} />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">Nta bintu bibonetse</h4>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Nta bicuruzwa bihuye n'ibyo ushakisha ubu.</p>
              </div>
            )}

            {/* Promotional Banner */}
            <div className="mt-8">
              <PromotionalBanner />
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}