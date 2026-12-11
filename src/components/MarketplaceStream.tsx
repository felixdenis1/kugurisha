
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
  | "map-pin" | "arrow-right" | "plus" | "search" | "phone"
  | "spark" | "shield" | "globe" | "users" | "cart"
  | "copy" | "check" | "trending" | "clock" | "external-link"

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
    strokeWidth: 2,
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
    case "external-link":
      return <svg {...common}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
    default:
      return null
  }
}

/* ──────────────────────────────────────────────────────────────────────────
   FORMATTERS
   ────────────────────────────────────────────────────────────────────────── */

function formatPrice(listing: MarketplaceListing) {
  if (listing.listing_type === "free") return "Ubuntu"
  if (listing.price === null || listing.price === undefined) return "Twandikire ku giciro"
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
   PROPS
   ────────────────────────────────────────────────────────────────────────── */

type MarketplaceStreamProps = {
  listings: MarketplaceListing[]
  images: Record<string, string>
  loading?: boolean
  search?: string
}

/* ──────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ────────────────────────────────────────────────────────────────────────── */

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

  /* ── Typewriter logic: unchanged ── */

  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [erasing, setErasing] = useState(false)

  const activeListings = useMemo(() => {
    return listings.slice(0, 5).map(l => ({
      title: l.title,
      district: l.location?.district || "Rwanda",
    }))
  }, [listings])

  const currentListing = activeListings[
    index % (activeListings.length || 1)
  ] || {
    title: "icyo ushaka",
    district: "Rwanda",
  }

  useEffect(() => {
    if (activeListings.length === 0) return

    const currentTitle = currentListing.title

    if (!erasing && subIndex === currentTitle.length) {
      const t = setTimeout(() => setErasing(true), 2500)
      return () => clearTimeout(t)
    }

    if (erasing && subIndex === 0) {
      const t = setTimeout(() => {
        setErasing(false)
        setIndex(i => (i + 1) % activeListings.length)
      }, 300)
      return () => clearTimeout(t)
    }

    const t = setTimeout(
      () => setSubIndex(s => s + (erasing ? -1 : 1)),
      erasing ? 30 : 60,
    )

    return () => clearTimeout(t)
  }, [subIndex, erasing, index, currentListing, activeListings.length])

  const shownTitle = currentListing.title.substring(0, subIndex)

  /* ── Search filtering: unchanged ── */

  const filteredListings = useMemo(() => {
    const query = search.toLowerCase().trim()

    if (!query) return listings

    return listings.filter(listing =>
      listing.title.toLowerCase().includes(query) ||
      listing.description?.toLowerCase().includes(query) ||
      listing.category?.name.toLowerCase().includes(query) ||
      formatLocation(listing).toLowerCase().includes(query),
    )
  }, [listings, search])

  /* ── Automatic scrolling: unchanged ── */

  useEffect(() => {
    if (isHovered || loading || filteredListings.length <= 1) return

    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current

        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({
            left: 0,
            behavior: "smooth",
          })
        } else {
          scrollRef.current.scrollBy({
            left: 240,
            behavior: "smooth",
          })
        }
      }
    }, 3500)

    return () => clearInterval(interval)
  }, [isHovered, loading, filteredListings.length])

  /* ── Contact actions: unchanged ── */

  const handleCallClick = (listing: MarketplaceListing) => {
    const phone = listing.contact_phone_number?.trim()
    if (!phone) return

    if (isMobileDevice) {
      window.location.href = `tel:${phone.replace(/\s+/g, "")}`
    } else {
      setOpenPhoneId(prev => prev === listing.id ? null : listing.id)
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
    <section className="relative isolate w-full overflow-hidden bg-[#f5f7f8] py-14 transition-colors duration-500 dark:bg-[#080f19] sm:py-20 lg:py-24">

      {/* ═══════════════════════════════════════════════════════════════════
          FULL-WIDTH ATMOSPHERIC BACKGROUND
      ═══════════════════════════════════════════════════════════════════ */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_15%,rgba(59,112,139,0.13),transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(196,90,31,0.09),transparent_42%)] dark:bg-[radial-gradient(ellipse_at_15%_15%,rgba(59,112,139,0.19),transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(196,90,31,0.10),transparent_42%)]" />

        <div className="absolute -left-48 top-20 h-[520px] w-[520px] rounded-full bg-[#3B708B]/[0.07] blur-[120px]" />

        <div className="absolute -right-48 bottom-0 h-[560px] w-[560px] rounded-full bg-[#C45A1F]/[0.07] blur-[130px]" />

        <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.035] [background-image:linear-gradient(rgba(59,112,139,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(59,112,139,0.8)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">

        {/* ═════════════════════════════════════════════════════════════════
            PREMIUM MAIN SURFACE
        ═════════════════════════════════════════════════════════════════ */}

        <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white/80 shadow-[0_24px_90px_-35px_rgba(15,35,55,0.18)] backdrop-blur-2xl transition-colors duration-500 dark:border-white/[0.09] dark:bg-[#101c2a]/85 dark:shadow-[0_30px_100px_-35px_rgba(0,0,0,0.75)] sm:rounded-[36px]">

          {/* Decorative top accent */}
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#3B708B] to-[#C45A1F]" />

          {/* Background lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-[380px] w-[65%] bg-[radial-gradient(ellipse_at_top_right,rgba(59,112,139,0.10),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(59,112,139,0.15),transparent_65%)]"
          />

          <div className="relative z-10 p-5 sm:p-8 lg:p-11 xl:p-14">

            {/* ═════════════════════════════════════════════════════════════
                HEADER
            ═════════════════════════════════════════════════════════════ */}

            <div className="mb-10 flex flex-col justify-between gap-7 sm:mb-12 lg:flex-row lg:items-end">

              <div className="max-w-3xl">

                {/* Section label */}
                <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#3B708B]/15 bg-[#3B708B]/[0.06] px-4 py-2 dark:border-[#5B9CB8]/20 dark:bg-[#3B708B]/[0.13]">

                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#C45A1F] opacity-60" />
                    <span className="relative h-2 w-2 rounded-full bg-[#C45A1F]" />
                  </span>

                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#315E75] dark:text-[#80B6CD]">
                    Isoko Rishya
                  </span>

                  <span className="h-3 w-px bg-[#3B708B]/25" />

                  <span className="text-[10px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                    Kugurisha.com
                  </span>
                </div>

                {/* Main headline */}
                <h2 className="max-w-3xl text-[32px] font-extrabold leading-[1.13] tracking-[-0.055em] text-[#142536] dark:text-[#F3F7FA] sm:text-[42px] lg:text-[52px] xl:text-[58px]">

                  Haraburiki ngo ugure

                  <br className="hidden sm:block" />

                  <span className="relative mt-1 inline-block bg-gradient-to-r from-[#3B708B] via-[#47849D] to-[#C45A1F] bg-clip-text text-transparent">

                    {shownTitle}

                    <span className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[3px] animate-pulse rounded-full bg-[#C45A1F]" />

                  </span>

                  <span className="text-[#C45A1F] dark:text-[#E8956B]">?</span>
                </h2>

                {/* Supporting text */}
                <p className="mt-5 max-w-2xl text-[13px] font-medium leading-[1.9] tracking-[0.005em] text-slate-500 dark:text-slate-400 sm:text-[15px]">

                  Uziko ushobora kubona{" "}

                  <span
                    key={`title-${index}`}
                    className="inline-block font-extrabold text-[#C45A1F] animate-in fade-in slide-in-from-bottom-2 duration-500 dark:text-[#E8956B]"
                  >
                    {currentListing.title}
                  </span>

                  {" "}muri{" "}

                  <span
                    key={`dist-${index}`}
                    className="inline-block font-extrabold text-[#3B708B] animate-in fade-in slide-in-from-bottom-2 duration-500 dark:text-[#80B6CD]"
                  >
                    {currentListing.district}
                  </span>

                  ?
                </p>

                {/* Small decorative line */}
                <div className="mt-7 flex items-center gap-2">
                  <div className="h-[3px] w-10 rounded-full bg-[#C45A1F]" />
                  <div className="h-[3px] w-5 rounded-full bg-[#3B708B]/40" />
                  <div className="h-[3px] w-2 rounded-full bg-[#3B708B]/20" />
                </div>

              </div>

              {/* CTA */}
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">

                <button
                  onClick={() => navigate("/Listings")}
                  className="group relative inline-flex min-h-[52px] items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#315F77] to-[#24485C] px-7 py-3.5 text-[12px] font-extrabold tracking-[0.045em] text-white shadow-[0_10px_25px_-10px_rgba(49,95,119,0.65)] ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_32px_-10px_rgba(49,95,119,0.6)] active:scale-[0.97]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />

                  <span className="relative">Reba byose</span>

                  <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                    <Icon name="arrow-right" size={15} />
                  </span>
                </button>

                <span className="hidden items-center gap-2 text-[10px] font-semibold tracking-[0.08em] text-slate-400 dark:text-slate-500 lg:flex">
                  <Icon name="shield" size={13} />
                  ISOKO RYAWE, AHANTU HOSE
                </span>

              </div>
            </div>

            {/* ═════════════════════════════════════════════════════════════
                PRODUCT COLLECTION
            ═════════════════════════════════════════════════════════════ */}

            <div className="relative">

              {/* Collection header */}
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/[0.08]">

                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B708B]/[0.09] text-[#3B708B] dark:bg-[#3B708B]/20 dark:text-[#80B6CD]">
                    <Icon name="spark" size={17} />
                  </div>

                  <div>
                    <h3 className="text-[12px] font-extrabold tracking-[0.08em] text-[#182C3D] dark:text-white sm:text-[13px]">
                      IBICURUZWA BIBONEKA
                    </h3>
                    <p className="mt-0.5 text-[10px] font-medium text-slate-400 dark:text-slate-500">
                      Menya amahirwe mashya ku isoko
                    </p>
                  </div>

                </div>

                <div className="hidden items-center gap-2 rounded-full border border-[#3B708B]/10 bg-[#3B708B]/[0.04] px-3 py-2 text-[10px] font-bold tracking-wide text-[#3B708B] dark:border-[#80B6CD]/15 dark:bg-[#3B708B]/10 dark:text-[#80B6CD] sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  ISOKO RIRIMO KUGENDA
                </div>

              </div>

              {/* Loading state */}
              {loading ? (

                <div className="flex gap-5 overflow-hidden pb-3">
                  {[1, 2, 3, 4, 5].map(i => (

                    <div
                      key={i}
                      className="w-[225px] shrink-0 overflow-hidden rounded-[20px] border border-slate-200/80 bg-white dark:border-white/[0.08] dark:bg-[#172535]"
                    >
                      <div className="aspect-[4/5] animate-pulse bg-gradient-to-br from-slate-100 via-slate-200 to-slate-100 dark:from-slate-800 dark:via-slate-700/60 dark:to-slate-800" />

                      <div className="space-y-3 p-4">
                        <div className="h-3 w-4/5 animate-pulse rounded-full bg-slate-200 dark:bg-white/10" />
                        <div className="h-5 w-2/3 animate-pulse rounded-full bg-slate-200 dark:bg-white/10" />
                        <div className="h-3 w-1/2 animate-pulse rounded-full bg-slate-100 dark:bg-white/5" />
                      </div>

                    </div>

                  ))}
                </div>

              ) : filteredListings.length > 0 ? (

                <div
                  ref={scrollRef}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-7 pt-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                >

                  {filteredListings.map(listing => {

                    const image = images[listing.id]

                    const hasValidPhone = Boolean(
                      listing.contact_phone_number &&
                      listing.contact_phone_number.trim().length > 0,
                    )

                    const showPhonePopover =
                      openPhoneId === listing.id && hasValidPhone

                    return (

                      <article
                        key={listing.id}
                        className="group relative flex w-[225px] shrink-0 snap-start flex-col overflow-hidden rounded-[21px] border border-slate-200/80 bg-white shadow-[0_5px_22px_-12px_rgba(15,35,55,0.20)] transition-all duration-500 hover:-translate-y-2 hover:border-[#3B708B]/30 hover:shadow-[0_22px_45px_-16px_rgba(35,80,105,0.23)] dark:border-white/[0.08] dark:bg-[#142333] dark:shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)] dark:hover:border-[#5B9CB8]/35 dark:hover:shadow-[0_22px_45px_-15px_rgba(0,0,0,0.75)]"
                      >

                        {/* Image area */}
                        <div className="relative aspect-[4/5] overflow-hidden bg-[#edf1f3] p-2 dark:bg-[#1b2b3a]">

                          <div className="relative h-full w-full overflow-hidden rounded-[14px] bg-white dark:bg-[#101b27]">

                            {image ? (

                              <>
                                <img
                                  src={image}
                                  alt={listing.title}
                                  loading="lazy"
                                  className="h-full w-full object-contain transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
                                />

                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[0.09] via-transparent to-white/[0.04]"
                                />

                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                                />
                              </>

                            ) : (

                              <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-slate-300 dark:text-slate-600">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/[0.05]">
                                  <Icon name="search" size={24} />
                                </div>
                                <span className="text-[9px] font-bold uppercase tracking-[0.15em]">
                                  Kugurisha.com
                                </span>
                              </div>

                            )}

                          </div>

                          {/* Image corner accent */}
                          <div className="pointer-events-none absolute right-4 top-4 h-7 w-7 rounded-tr-xl border-r border-t border-white/80 opacity-70" />

                        </div>

                        {/* Product information */}
                        <div className="flex flex-1 flex-col p-4">

                          <h3 className="mb-2 line-clamp-2 min-h-[36px] text-[13px] font-bold leading-[1.5] tracking-[-0.015em] text-[#1b3042] transition-colors duration-300 group-hover:text-[#3B708B] dark:text-slate-100 dark:group-hover:text-[#80B6CD]">
                            {listing.title}
                          </h3>

                          {/* Price */}
                          <p className="mb-3 text-[17px] font-extrabold tracking-[-0.04em] text-[#C45A1F] dark:text-[#E8956B]">
                            {formatPrice(listing)}
                          </p>

                          {/* Location */}
                          <div className="mb-4 flex min-w-0 items-center gap-1.5 self-start rounded-lg border border-[#3B708B]/10 bg-[#3B708B]/[0.045] px-2.5 py-1.5 dark:border-[#80B6CD]/10 dark:bg-[#3B708B]/[0.12]">

                            <Icon
                              name="map-pin"
                              size={11}
                              className="shrink-0 text-[#3B708B] dark:text-[#80B6CD]"
                            />

                            <span className="max-w-[145px] truncate text-[9px] font-bold tracking-[0.015em] text-[#416D82] dark:text-[#9BC4D5]">
                              {formatLocation(listing)}
                            </span>

                          </div>

                          {/* Phone number popover */}
                          {showPhonePopover && (

                            <div className="mb-3 flex items-center justify-between gap-2 rounded-xl border border-[#C45A1F]/15 bg-[#C45A1F]/[0.055] p-2 dark:border-[#E8956B]/20 dark:bg-[#C45A1F]/[0.09]">

                              <a
                                href={`tel:${listing.contact_phone_number?.replace(/\s+/g, "")}`}
                                className="min-w-0 truncate text-[10px] font-bold text-[#C45A1F] hover:underline dark:text-[#E8956B]"
                              >
                                {listing.contact_phone_number}
                              </a>

                              <button
                                onClick={() => copyPhoneNumber(listing)}
                                className="flex shrink-0 items-center gap-1 rounded-lg bg-white px-2 py-1.5 text-[9px] font-extrabold text-[#C45A1F] shadow-sm transition-colors hover:bg-[#C45A1F]/10 dark:bg-white/10 dark:text-[#E8956B]"
                              >
                                {copiedId === listing.id ? (
                                  <>
                                    <Icon name="check" size={10} />
                                    Kopi
                                  </>
                                ) : (
                                  <>
                                    <Icon name="copy" size={10} />
                                    Kopi
                                  </>
                                )}
                              </button>

                            </div>

                          )}

                          {/* Bottom actions */}
                          <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 dark:border-white/[0.07]">

                            <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">
                              Reba byinshi
                            </span>

                            <div className="flex items-center gap-2">

                              {/* Phone button */}
                              <button
                                onClick={() => handleCallClick(listing)}
                                disabled={!hasValidPhone}
                                title={
                                  hasValidPhone
                                    ? isMobileDevice
                                      ? "Hamagara ubu"
                                      : "Reba nimero"
                                    : "Nta nimero ihari"
                                }
                                aria-label="Hamagara ugurisha"
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C45A1F]/15 bg-[#C45A1F]/[0.07] text-[#C45A1F] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C45A1F] hover:bg-[#C45A1F] hover:text-white hover:shadow-[0_7px_16px_-5px_rgba(196,90,31,0.5)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 dark:border-[#E8956B]/20 dark:bg-[#C45A1F]/10 dark:text-[#E8956B] dark:hover:bg-[#C45A1F] dark:hover:text-white"
                              >
                                <Icon name="phone" size={14} />
                              </button>

                              {/* Listing details button */}
                              <button
                                onClick={() => navigate(`/listing/${listing.id}`)}
                                title="Reba ibisobanuro"
                                aria-label={`Reba ${listing.title}`}
                                className="group/reba flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4A8CAE] to-[#24485C] text-white shadow-[0_5px_12px_-5px_rgba(59,112,139,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_9px_18px_-5px_rgba(59,112,139,0.65)] active:scale-95"
                              >
                                <Icon
                                  name="arrow-right"
                                  size={15}
                                  className="transition-transform duration-300 group-hover/reba:translate-x-0.5"
                                />
                              </button>

                            </div>
                          </div>

                        </div>

                        {/* Hover border */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[21px] border border-white/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:border-white/[0.06]"
                        />

                      </article>

                    )
                  })}

                </div>

              ) : (

                /* Empty state */
                <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-[22px] border border-dashed border-slate-300/80 bg-slate-50/70 px-5 py-20 text-center backdrop-blur-sm dark:border-white/[0.12] dark:bg-white/[0.025]">

                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,112,139,0.07),transparent_65%)]" />

                  <div className="relative mb-5 flex h-[76px] w-[76px] items-center justify-center rounded-[25px] border border-[#3B708B]/10 bg-white text-[#3B708B] shadow-[0_12px_30px_-12px_rgba(59,112,139,0.25)] dark:border-white/[0.08] dark:bg-[#172838] dark:text-[#80B6CD]">
                    <Icon name="search" size={30} />
                  </div>

                  <h4 className="relative text-[17px] font-extrabold tracking-[-0.025em] text-[#182C3D] dark:text-white">
                    Nta bintu bibonetse
                  </h4>

                  <p className="relative mt-2 max-w-sm text-[12px] font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                    Nta bicuruzwa bihuye n'ibyo ushakisha ubu.
                  </p>

                  <div className="relative mt-5 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.17em] text-[#3B708B] dark:text-[#80B6CD]">
                    <Icon name="spark" size={12} />
                    Kugurisha.com
                  </div>

                </div>

              )}

            </div>

            {/* ═════════════════════════════════════════════════════════════
                BOTTOM BRAND SIGNATURE
            ═════════════════════════════════════════════════════════════ */}

            <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-slate-200/70 pt-5 dark:border-white/[0.07] sm:flex-row">

              <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400 dark:text-slate-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C45A1F]" />
                Kugurisha.com
                <span className="text-slate-300 dark:text-slate-700">/</span>
                <span>Isoko ry'Abanyarwanda</span>
              </div>

              <div className="flex items-center gap-2 text-[9px] font-semibold tracking-wide text-slate-400 dark:text-slate-500">
                <Icon name="globe" size={12} />
                Rwanda, Ahantu Hose
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
