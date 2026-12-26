import { useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"

type Listing = {
  id: string
  seller_id: string | null
  title: string
  description: string | null
  price: number | null
  currency: string
  condition: string | null
  listing_type: string
  created_at: string
  contact_phone_number: string | null
  category: { name: string } | null
  location: {
    province: string
    district: string | null
    sector: string | null
  } | null
}

type MarketplaceStreamProps = {
  listings: Listing[]
  images: Record<string, string>
  loading: boolean
  search: string
}

const PROMO_PARAGRAPHS = [
  "Uziko ushobora kubona ibintu byiza muri Kicukiro?",
  "Gura cyangwa ukodeshe ibikoresho byizewe hafi yawe.",
  "Amahirwe mashya buri munsi kuri KUGURISHA.COM.",
  "Vugana n'abagurisha ako kanya nta kiguzi cy'inyongera.",
]

export default function MarketplaceStream({
  listings,
  images,
  loading,
  search,
}: MarketplaceStreamProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({})

  const [paragraphIndex, setParagraphIndex] = useState(0)
  const [spotlightIndex, setSpotlightIndex] = useState(0)

  const filteredListings = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return listings
    return listings.filter((item) => {
      const loc = [
        item.location?.sector,
        item.location?.district,
        item.location?.province,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
      return (
        item.title.toLowerCase().includes(q) ||
        (item.category?.name || "").toLowerCase().includes(q) ||
        loc.includes(q)
      )
    })
  }, [listings, search])

  // Keep all filtered listings so 9+ items appear in the auto-slider
  const displayListings = filteredListings

  useEffect(() => {
    if (activeIndex >= displayListings.length && displayListings.length > 0) {
      setActiveIndex(0)
    }
  }, [activeIndex, displayListings.length])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setParagraphIndex((prev) => (prev + 1) % PROMO_PARAGRAPHS.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (displayListings.length === 0) return
    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % displayListings.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [displayListings.length])

  useEffect(() => {
    if (isPaused || displayListings.length <= 1) return
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % displayListings.length
        scrollToCard(next)
        return next
      })
    }, 4800)
    return () => window.clearInterval(interval)
  }, [isPaused, displayListings.length])

  const scrollToCard = (index: number) => {
    const container = scrollRef.current
    if (!container) return
    const child = container.children[index] as HTMLElement | undefined
    if (child) {
      container.scrollTo({
        left: child.offsetLeft - 16,
        behavior: "smooth",
      })
    }
    setActiveIndex(index)
  }

  const handlePrev = () => {
    if (displayListings.length === 0) return
    const prev =
      (activeIndex - 1 + displayListings.length) % displayListings.length
    scrollToCard(prev)
  }

  const handleNext = () => {
    if (displayListings.length === 0) return
    const next = (activeIndex + 1) % displayListings.length
    scrollToCard(next)
  }

  const formatLocation = (loc: Listing["location"]) => {
    if (!loc) return "Kigali, Rwanda"
    return [loc.sector, loc.district, loc.province].filter(Boolean).join(", ")
  }

  const formatPrice = (price: number | null, currency: string) => {
    if (price == null) return "Baza igiciro"
    return `${price.toLocaleString()} ${currency || "Frw"}`
  }

  const currentSpotlight =
    displayListings[spotlightIndex % Math.max(displayListings.length, 1)]

  return (
    <div className="mx-auto w-full max-w-[1320px] space-y-5 px-1 sm:px-4">
      <style>{`
        @keyframes kug-slow-paragraph {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.985);
            filter: blur(6px);
          }
          16% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0px);
          }
          84% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0px);
          }
          100% {
            opacity: 0;
            transform: translateY(-10px) scale(0.985);
            filter: blur(6px);
          }
        }
        @keyframes kug-ambient-drift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, -10px, 0) scale(1.06); }
        }
        .kug-slow-paragraph {
          animation: kug-slow-paragraph 5.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .kug-ambient-drift {
          animation: kug-ambient-drift 11s ease-in-out infinite;
        }

        /* Soft Multi-Color Gradient Border Matched to Site Palette (Seafoam + Slate-Blue + Coral) */
        .kug-stream-border-wrap {
          padding: 1.5px;
          background: linear-gradient(
            95deg,
            rgba(74, 179, 158, 0.56) 0%,
            rgba(116, 158, 198, 0.48) 32%,
            rgba(245, 80, 54, 0.54) 68%,
            rgba(232, 134, 88, 0.58) 100%
          );
          box-shadow:
            0 14px 36px -16px rgba(245, 80, 54, 0.14),
            0 4px 14px -6px rgba(74, 179, 158, 0.10),
            0 2px 6px -1px rgba(24, 24, 27, 0.04);
          transition: box-shadow 0.3s ease, background 0.3s ease;
        }
        .kug-stream-border-wrap:hover {
          background: linear-gradient(
            95deg,
            rgba(74, 179, 158, 0.72) 0%,
            rgba(116, 158, 198, 0.60) 32%,
            rgba(245, 80, 54, 0.70) 68%,
            rgba(232, 134, 88, 0.74) 100%
          );
        }
        .dark .kug-stream-border-wrap {
          background: linear-gradient(
            95deg,
            rgba(74, 179, 158, 0.40) 0%,
            rgba(116, 158, 198, 0.34) 32%,
            rgba(245, 80, 54, 0.42) 68%,
            rgba(232, 134, 88, 0.40) 100%
          );
          box-shadow:
            0 18px 42px -16px rgba(0, 0, 0, 0.65);
        }
        .kug-hard-white-card {
          background: linear-gradient(
            180deg,
            rgba(250, 251, 252, 0.96) 0%,
            rgba(239, 242, 245, 0.92) 100%
          );
          backdrop-filter: blur(22px) saturate(140%);
          -webkit-backdrop-filter: blur(22px) saturate(140%);
          box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.88);
        }
        .dark .kug-hard-white-card {
          background: linear-gradient(
            180deg,
            rgba(24, 29, 39, 0.94) 0%,
            rgba(16, 20, 28, 0.90) 100%
          );
          backdrop-filter: blur(22px) saturate(140%);
          -webkit-backdrop-filter: blur(22px) saturate(140%);
          box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.08);
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* 1. CAROUSEL STREAM CONTAINER */}
      <div className="kug-stream-border-wrap rounded-[25px]">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="kug-hard-white-card relative overflow-hidden rounded-[23.5px] p-4 sm:p-5"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/80 via-white/30 to-transparent dark:from-white/[0.04] dark:via-transparent" />
          <div className="kug-ambient-drift pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#F55036]/10 blur-3xl" />
          <div className="kug-ambient-drift pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-[#4AB39E]/12 blur-3xl" />

          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="kug-shimmer h-[250px] rounded-[18px] border border-zinc-200/70 dark:border-zinc-800"
                />
              ))}
            </div>
          ) : displayListings.length === 0 ? (
            <div className="flex h-[200px] flex-col items-center justify-center text-center">
              <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                Nta bicuruzwa bibonetse kuri ubu.
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Gerageza gushakisha irindi jambo cyangwa urebe byose.
              </p>
            </div>
          ) : (
            <div
              ref={scrollRef}
              className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1"
            >
              {displayListings.map((item, idx) => {
                const imgUrl = images[item.id]
                const hasValidImg = Boolean(imgUrl) && !brokenImages[item.id]

                return (
                  <article
                    key={item.id}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className="group relative h-[252px] w-[275px] shrink-0 snap-start overflow-hidden rounded-[18px] border border-white/80 bg-zinc-800 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.28)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_38px_-12px_rgba(15,23,42,0.38)] dark:border-white/10 sm:w-[292px]"
                  >
                    <Link
                      to={`/listing/${item.id}`}
                      className="absolute inset-0 block"
                      aria-label={item.title}
                    >
                      {hasValidImg ? (
                        <img
                          src={imgUrl}
                          alt={item.title}
                          loading="lazy"
                          onError={() =>
                            setBrokenImages((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-950 p-6 text-center">
                          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 backdrop-blur-md">
                            {item.category?.name || "KUGURISHA"}
                          </span>
                        </div>
                      )}

                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(9,11,16,0.08) 0%, rgba(9,11,16,0.18) 38%, rgba(9,11,16,0.78) 72%, rgba(9,11,16,0.94) 100%)",
                        }}
                      />
                    </Link>

                    {item.category?.name && (
                      <div className="pointer-events-none absolute left-3 top-3 z-10">
                        <span className="inline-flex items-center rounded-full border border-white/25 bg-black/35 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-white backdrop-blur-md">
                          {item.category.name}
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-3.5">
                      <Link
                        to={`/listing/${item.id}`}
                        className="group/title block"
                      >
                        <h3 className="line-clamp-1 text-[15px] font-bold leading-snug tracking-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] transition-colors group-hover/title:text-white/90">
                          {item.title}
                        </h3>

                        <div className="mt-0.5 flex items-center justify-between gap-2">
                          <p className="line-clamp-1 text-[11.5px] font-medium text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                            {formatLocation(item.location)}
                          </p>
                          <span className="shrink-0 text-xs font-semibold text-white/85 transition-transform duration-300 group-hover/title:translate-x-0.5">
                            →
                          </span>
                        </div>
                      </Link>

                      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/15 pt-2.5">
                        <span className="text-[13.5px] font-extrabold tracking-tight text-[#FF7862] drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
                          {formatPrice(item.price, item.currency)}
                        </span>

                        {item.contact_phone_number ? (
                          <a
                            href={`tel:${item.contact_phone_number}`}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-[11.5px] font-semibold text-white backdrop-blur-md transition-all hover:border-white/60 hover:bg-[#F55036] hover:text-white active:scale-95"
                          >
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                            <span>Hamagara</span>
                          </a>
                        ) : (
                          <Link
                            to={`/listing/${item.id}`}
                            className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-[11.5px] font-semibold text-white backdrop-blur-md transition-all hover:border-white/60 hover:bg-white/25"
                          >
                            <span>Reba</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}

          {displayListings.length > 0 && (
            <div className="relative mt-4 flex items-center justify-between gap-4 border-t border-zinc-200/80 pt-3 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isPaused ? "bg-amber-500" : "animate-pulse bg-[#4AB39E]"
                  }`}
                />
                <span>
                  {isPaused ? "Byahagaze" : "Birakomeza"} •{" "}
                  {Math.min(activeIndex + 1, displayListings.length)}/
                  {displayListings.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {displayListings.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToCard(i)}
                    aria-label={`Hitamo igicuruzwa ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === activeIndex
                        ? "w-6 bg-[#F55036] shadow-[0_0_8px_rgba(245,80,54,0.45)]"
                        : "w-1.5 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Ibibanza"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/90 bg-white/90 text-zinc-700 shadow-xs transition-all hover:border-[#F55036]/50 hover:text-[#F55036] active:scale-95 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Ibikurikira"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/90 bg-white/90 text-zinc-700 shadow-xs transition-all hover:border-[#F55036]/50 hover:text-[#F55036] active:scale-95 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 2. SOFT MULTI-COLOR BORDER PROMO BANNER */}
      <div className="kug-stream-border-wrap rounded-[25px]">
        <div className="kug-hard-white-card relative overflow-hidden rounded-[23.5px] px-6 py-8 text-center sm:px-10 sm:py-10">
          <div
            className="pointer-events-none absolute inset-0 opacity-85 dark:opacity-45"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(244,246,248,0.45) 50%, rgba(245,80,54,0.05) 100%)",
            }}
          />
          <div className="kug-ambient-drift pointer-events-none absolute left-1/4 top-0 h-40 w-72 -translate-y-1/2 rounded-full bg-[#4AB39E]/12 blur-3xl" />
          <div className="kug-ambient-drift pointer-events-none absolute bottom-0 right-1/4 h-40 w-72 translate-y-1/2 rounded-full bg-[#F55036]/12 blur-3xl" />

          <div className="relative flex flex-col items-center">
            <h2 className="flex flex-wrap items-center justify-center gap-2 text-lg font-bold tracking-tight text-zinc-900 dark:text-white sm:text-[23px]">
              <span>Haraburiki ngo ugure</span>
              <span className="inline-flex items-center justify-center rounded-lg bg-[#F55036]/12 p-1 text-[#F55036]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </span>
              <span className="bg-gradient-to-r from-zinc-900 via-[#F55036] to-zinc-800 bg-clip-text text-transparent dark:from-white dark:via-[#FF7B63] dark:to-zinc-300">
                {currentSpotlight?.title || "Concrete mixer"}
              </span>
            </h2>

            <div className="mt-2.5 flex min-h-[28px] items-center justify-center overflow-hidden px-2">
              <p
                key={paragraphIndex}
                className="kug-slow-paragraph max-w-xl text-[13.5px] font-medium text-zinc-600 dark:text-zinc-300 sm:text-[14.5px]"
              >
                {PROMO_PARAGRAPHS[paragraphIndex]}
              </p>
            </div>

            <div className="mt-6">
              <Link
                to="/listings"
                className="group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#F55036] bg-white px-8 py-2.5 text-[14px] font-semibold text-zinc-900 shadow-[0_0_0_4px_rgba(245,80,54,0.08),0_8px_20px_-6px_rgba(245,80,54,0.22)] transition-all duration-300 hover:bg-[#F55036] hover:text-white hover:shadow-[0_12px_26px_-4px_rgba(245,80,54,0.42)] active:scale-[0.98] dark:bg-[#191E29] dark:text-white dark:hover:bg-[#F55036]"
              >
                <span>Reba byose</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}