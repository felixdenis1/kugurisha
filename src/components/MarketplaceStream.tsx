import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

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
  | "search"
  | "phone"
  | "globe"
  | "copy"
  | "check"

function Icon({
  name,
  size = 16,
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
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      )
    case "map-pin":
      return (
        <svg {...common}>
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      )
    case "arrow-right":
      return (
        <svg {...common}>
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      )
    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      )
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          <path d="M2 12h20" />
        </svg>
      )
    case "copy":
      return (
        <svg {...common}>
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )
    case "check":
      return (
        <svg {...common}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )
    default:
      return null
  }
}

function formatPrice(listing: MarketplaceListing) {
  if (listing.listing_type === "free") return "Ubuntu"
  if (listing.price === null || listing.price === undefined) return "Twandikire"
  return `${Number(listing.price).toLocaleString("en-US")} Frw`
}

function formatLocation(listing: MarketplaceListing) {
  if (!listing.location) return "Rwanda"
  return [
    listing.location.sector,
    listing.location.district,
    listing.location.province,
  ]
    .filter(Boolean)
    .join(", ")
}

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
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})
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

  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [erasing, setErasing] = useState(false)

  const activeListings = useMemo(() => {
    return listings.slice(0, 5).map((l) => ({
      title: l.title,
      district: l.location?.district || "Rwanda",
    }))
  }, [listings])

  const currentListing = activeListings[index % (activeListings.length || 1)] || {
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

    return listings.filter(
      (listing) =>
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
          scrollRef.current.scrollBy({ left: 260, behavior: "smooth" })
        }
      }
    }, 3600)

    return () => clearInterval(interval)
  }, [isHovered, loading, filteredListings.length])

  const handleCallClick = (e: React.MouseEvent, listing: MarketplaceListing) => {
    e.stopPropagation()
    const phone = listing.contact_phone_number?.trim()
    if (!phone) return

    if (isMobileDevice) {
      window.location.href = `tel:${phone.replace(/\s+/g, "")}`
    } else {
      setOpenPhoneId((prev) => (prev === listing.id ? null : listing.id))
    }
  }

  const copyPhoneNumber = (e: React.MouseEvent, listing: MarketplaceListing) => {
    e.stopPropagation()
    const phone = listing.contact_phone_number?.trim()
    if (!phone) return

    navigator.clipboard.writeText(phone)
    setCopiedId(listing.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <section className="relative mt-[76px] w-full max-w-none overflow-x-clip border-y border-slate-200/80 bg-white text-[#0B192C] transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#0B1320] dark:text-slate-100">
      <style>{`
        .kugurisha-grad-underline {
          position: relative;
          display: inline-block;
        }
        .kugurisha-grad-underline::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -5px;
          height: 4px;
          border-radius: 9999px;
          background: linear-gradient(90deg, #FF5D00 0%, #F59E0B 48%, #38748C 100%);
        }
        .kugurisha-cta-ring {
          border-radius: 9999px;
          padding: 1.5px;
          background: linear-gradient(115deg, #FF5D00 0%, #38748C 100%);
          box-shadow: 0 12px 26px -14px rgba(56, 116, 140, 0.45);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .kugurisha-cta-ring:hover {
          transform: translateY(-1px);
          box-shadow: 0 16px 30px -12px rgba(255, 93, 0, 0.35);
        }
      `}</style>

      {/* Full-width top accent bar matching reference gradient */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#FF5D00] via-[#F59E0B] to-[#38748C]" />

      <div className="w-full px-4 py-7 sm:px-6 sm:py-9 lg:px-10">
        {/* Left-aligned hero header */}
        <div className="mb-7 flex flex-col items-start gap-3.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#38748C]/25 bg-[#38748C]/[0.07] px-3 py-1 dark:border-[#38748C]/40 dark:bg-[#38748C]/15">
            <span className="h-2 w-2 rounded-full bg-[#38748C]" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#38748C] dark:text-[#7BB2C7]">
              Isoko Rishya
            </span>
            <span className="h-2.5 w-px bg-[#38748C]/25" />
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              Kugurisha.com
            </span>
          </div>

          <h2 className="text-[28px] font-black leading-[1.18] tracking-[-0.035em] text-[#0B192C] dark:text-white sm:text-[40px] lg:text-[46px]">
            <span className="kugurisha-grad-underline">Haraburiki ngo ugure</span>{" "}
            <span className="inline-block text-[#FF5D00]">
              {shownTitle}
              <span className="ml-0.5 inline-block h-[0.82em] w-[2.5px] translate-y-[2px] animate-pulse rounded-full bg-[#FF5D00]" />
            </span>
            <span className="text-[#FF5D00]">?</span>
          </h2>

          <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
            Uziko ushobora kubona{" "}
            <span key={`title-${index}`} className="font-bold text-[#0B192C] dark:text-white">
              {currentListing.title}
            </span>{" "}
            muri{" "}
            <span
              key={`dist-${index}`}
              className="font-bold text-[#38748C] underline decoration-[#38748C]/40 underline-offset-4 dark:text-[#7BB2C7]"
            >
              {currentListing.district}
            </span>
            ?
          </p>

          {/* Left-aligned Reba byose CTA */}
          <div className="kugurisha-cta-ring mt-1">
            <button
              type="button"
              onClick={() => navigate("/Listings")}
              className="group inline-flex h-10 items-center gap-2.5 rounded-full bg-white px-5 text-xs font-extrabold tracking-tight text-[#0B192C] transition hover:text-[#38748C] active:scale-[0.98] dark:bg-[#0B1320] dark:text-white dark:hover:text-[#7BB2C7]"
            >
              <span>Reba byose</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#38748C] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-[#FF5D00]">
                <Icon name="arrow-right" size={11} />
              </span>
            </button>
          </div>
        </div>

        {/* Full-bleed horizontal product stream */}
        {loading ? (
          <div className="flex gap-3.5 overflow-hidden pb-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="w-[230px] shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-white/[0.08] dark:bg-[#121D2D]"
              >
                <div className="aspect-[4/5] animate-pulse bg-slate-100 dark:bg-white/5" />
                <div className="space-y-2.5 p-3.5">
                  <div className="h-3 w-4/5 animate-pulse rounded-full bg-slate-200 dark:bg-white/10" />
                  <div className="h-4 w-1/2 animate-pulse rounded-full bg-slate-200 dark:bg-white/10" />
                  <div className="h-7 w-full animate-pulse rounded-full bg-slate-100 dark:bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredListings.length > 0 ? (
          <div
            ref={scrollRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3 pt-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredListings.map((listing) => {
              const image = images[listing.id]
              const showImage = Boolean(image && !failedImages[listing.id])
              const hasValidPhone = Boolean(
                listing.contact_phone_number &&
                  listing.contact_phone_number.trim().length > 0
              )
              const showPhonePopover = openPhoneId === listing.id && hasValidPhone

              return (
                <article
                  key={listing.id}
                  onClick={() => navigate(`/listing/${listing.id}`)}
                  className="group relative flex w-[230px] shrink-0 cursor-pointer snap-start flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#38748C]/45 hover:shadow-[0_20px_38px_-18px_rgba(56,116,140,0.25)] dark:border-white/[0.09] dark:bg-[#121D2D] dark:hover:border-[#38748C]/50 sm:w-[248px]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 dark:bg-[#09101B]">
                    {showImage ? (
                      <img
                        src={image}
                        alt={listing.title}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [listing.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-300 dark:text-slate-600">
                        <Icon name="search" size={22} />
                        <span className="text-[9px] font-bold uppercase tracking-widest">
                          Kugurisha
                        </span>
                      </div>
                    )}

                    {listing.category?.name && (
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-[#0B192C]/85 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">
                        {listing.category.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-3.5">
                    <h3 className="mb-1 line-clamp-2 min-h-[34px] text-[13px] font-bold leading-snug text-[#0B192C] transition-colors group-hover:text-[#38748C] dark:text-slate-100 dark:group-hover:text-[#7BB2C7]">
                      {listing.title}
                    </h3>

                    <p className="mb-2 text-[15px] font-black tracking-tight text-[#FF5D00]">
                      {formatPrice(listing)}
                    </p>

                    <div className="mb-3 flex min-w-0 items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      <Icon
                        name="map-pin"
                        size={11}
                        className="shrink-0 text-[#38748C] dark:text-[#7BB2C7]"
                      />
                      <span className="truncate text-[11px] font-medium">
                        {formatLocation(listing)}
                      </span>
                    </div>

                    {showPhonePopover && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="mb-2.5 flex items-center justify-between gap-1.5 rounded-xl border border-[#38748C]/30 bg-[#38748C]/10 px-2.5 py-1.5"
                      >
                        <a
                          href={`tel:${listing.contact_phone_number?.replace(/\s+/g, "")}`}
                          className="min-w-0 truncate text-[10px] font-extrabold text-[#38748C] hover:underline dark:text-[#7BB2C7]"
                        >
                          {listing.contact_phone_number}
                        </a>
                        <button
                          type="button"
                          onClick={(e) => copyPhoneNumber(e, listing)}
                          className="flex shrink-0 items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[9px] font-extrabold text-[#38748C] dark:bg-white/10 dark:text-[#7BB2C7]"
                        >
                          <Icon name={copiedId === listing.id ? "check" : "copy"} size={10} />
                          {copiedId === listing.id ? "Byakopewe" : "Kopi"}
                        </button>
                      </div>
                    )}

                    {/* Compact Hamagara + Reba Arrow */}
                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-white/[0.06]">
                      <button
                        type="button"
                        onClick={(e) => handleCallClick(e, listing)}
                        disabled={!hasValidPhone}
                        title={
                          hasValidPhone
                            ? isMobileDevice
                              ? "Hamagara ubu"
                              : "Reba nimero"
                            : "Nta nimero ihari"
                        }
                        aria-label="Hamagara ugurisha"
                        className="inline-flex h-7 items-center gap-1 rounded-full border border-[#38748C]/25 bg-[#38748C]/[0.07] px-2.5 text-[10px] font-bold text-[#38748C] transition hover:border-[#38748C] hover:bg-[#38748C] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 dark:bg-[#38748C]/15 dark:text-[#7BB2C7] dark:hover:bg-[#38748C] dark:hover:text-white"
                      >
                        <Icon name="phone" size={10} />
                        <span>Hamagara</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          navigate(`/listing/${listing.id}`)
                        }}
                        aria-label={`Reba ${listing.title}`}
                        className="group/reba inline-flex h-7 items-center gap-1 rounded-full bg-[#38748C] px-3 text-[10px] font-extrabold text-white transition hover:bg-[#FF5D00] active:scale-95"
                      >
                        <span>Reba</span>
                        <Icon
                          name="arrow-right"
                          size={11}
                          className="transition-transform duration-200 group-hover/reba:translate-x-0.5"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-5 py-14 text-center dark:border-white/10 dark:bg-white/[0.02]">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#38748C] shadow-xs dark:bg-white/5">
              <Icon name="search" size={20} />
            </div>
            <h4 className="text-sm font-black text-[#0B192C] dark:text-white">
              Nta bintu bibonetse
            </h4>
            <p className="mt-1 max-w-xs text-xs text-slate-500 dark:text-slate-400">
              Nta bicuruzwa bihuye n&apos;ibyo ushakisha ubu.
            </p>
          </div>
        )}

        {/* Footer Signature */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-white/[0.06] sm:flex-row">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38748C]" />
            Kugurisha.com
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <span>Isoko ry&apos;Abanyarwanda</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400">
            <Icon name="globe" size={12} />
            Rwanda, Ahantu Hose
          </div>
        </div>
      </div>
    </section>
  )
}