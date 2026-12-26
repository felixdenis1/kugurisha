import { useEffect, useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import Header from "../components/Header"
import { supabase } from "../services/supabase"

type Listing = {
  id: string
  title: string
  description: string | null
  price: number | null
  currency: string
  condition: string | null
  listing_type: string
  created_at: string
  category: { name: string } | null
  location: {
    province: string
    district: string | null
    sector: string | null
  } | null
}

type ListingImage = {
  listing_id: string
  image_url: string
}

type SafetyTip = {
  badge: string
  title: string
  text: string
  dotColor: string
}

const SAFETY_TIPS: SafetyTip[] = [
  {
    badge: "Umutekano",
    title: "Suzuma igicuruzwa imbona nkubone",
    text: "Banza usuzume igicuruzwa imbona nkubone mbere yo kohereza amafaranga kuri Mobile Money. Hura n'umucuruzi ahantu hagaragara kandi hatekanye.",
    dotColor: "bg-[#D96B52]",
  },
  {
    badge: "Icyitonderwa",
    title: "Irinde gutanga avance mbere y'igihe",
    text: "Ntukishyure avance ku muntu utizeye cyangwa ugusaba amafaranga y'ubwikorezi utarabona igicuruzwa cyangwa ibimenyetso byizewe.",
    dotColor: "bg-[#3B708B]",
  },
  {
    badge: "Raporo",
    title: "Menyekanisha itangazo rikekwa",
    text: "Ubonye itangazo rikekwa, ifoto yibwe, cyangwa igiciro kidashoboka, kanda kuri Reba kugira ngo itsinda ryacu ribikurikirane vuba.",
    dotColor: "bg-[#4AB39E]",
  },
  {
    badge: "Inama",
    title: "Bika amakuru y'ubugure bwawe",
    text: "Hura n'umucuruzi ahantu hagaragara, genzura nomero ye ya telefone, kandi ubike inyemezabwishyu cyangwa ubutumwa bw'ubugure bwawe.",
    dotColor: "bg-amber-500",
  },
]

type IconProps = { className?: string }

const ModernIcon = {
  Menu: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  Grid: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  Tag: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V3a1 1 0 0 1 1-1h9l8.59 8.59a2 2 0 0 1 0 2.82Z" />
      <circle cx="7.5" cy="7.5" r="1.25" />
    </svg>
  ),
  Category: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="currentColor" fillOpacity=".12" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" fill="currentColor" fillOpacity=".22" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" fill="currentColor" fillOpacity=".22" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="currentColor" fillOpacity=".12" />
    </svg>
  ),
  Sparkle: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
      <path d="m19 14 1.1 3.1L23 18l-2.9 1-1.1 3-1-3-3-1 3-0.9L19 14Z" />
    </svg>
  ),
  Pin: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  Home: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v11h14V9" />
      <path d="M9 20v-6h6v6" />
    </svg>
  ),
  Store: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9 5 3h14l2 6" />
      <path d="M4 9v11h16V9" />
      <path d="M4 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 4 2.8" />
      <path d="M9 20v-6h6v6" />
    </svg>
  ),
  Image: ({ className = "w-8 h-8" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  ),
  Refresh: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 7v5h-5" />
      <path d="M20.5 12a8.5 8.5 0 1 0 1 4" />
    </svg>
  ),
  Key: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="16" r="5" />
      <path d="m11.5 12.5 8-8" />
      <path d="m16 8 3 3" />
      <path d="m18 6 2 2" />
    </svg>
  ),
}

export default function AllListings() {
  const [listings, setListings] = useState<Listing[]>([])
  const [images, setImages] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [searchParams] = useSearchParams()
  const [search, setSearch] = useState(() => searchParams.get("category") ?? "")
  const [menuOpen, setMenuOpen] = useState(false)
  const [tipIndex, setTipIndex] = useState(0)
  const [warningModalOpen, setWarningModalOpen] = useState(false)

  useEffect(() => {
    void loadAllListings()
  }, [])

  useEffect(() => {
    if (warningModalOpen) return
    const interval = window.setInterval(() => {
      setTipIndex((prev) => (prev + 1) % SAFETY_TIPS.length)
    }, 5500)
    return () => window.clearInterval(interval)
  }, [warningModalOpen])

  async function loadAllListings() {
    try {
      setLoading(true)
      const { data: listingData, error: listingError } = await supabase
        .from("listings")
        .select(`
          id, title, description, price, currency, condition, listing_type, created_at,
          category:categories ( name ),
          location:locations ( province, district, sector )
        `)
        .eq("status", "active")
        .order("created_at", { ascending: false })

      if (listingError) {
        console.error(listingError)
        return
      }

      const loadedListings: Listing[] = (listingData || []).map((listing: any) => ({
        ...listing,
        category: Array.isArray(listing.category) ? listing.category[0] ?? null : listing.category ?? null,
        location: Array.isArray(listing.location) ? listing.location[0] ?? null : listing.location ?? null,
      }))

      setListings(loadedListings)

      if (loadedListings.length > 0) {
        const listingIds = loadedListings.map((l) => l.id)
        const { data: imageData, error: imageError } = await supabase
          .from("listing_images")
          .select("listing_id, image_url")
          .in("listing_id", listingIds)
          .order("sort_order", { ascending: true })

        if (!imageError && imageData) {
          const imageMap: Record<string, string> = {}
          imageData.forEach((img: ListingImage) => {
            if (!imageMap[img.listing_id]) imageMap[img.listing_id] = img.image_url
          })
          setImages(imageMap)
        }
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  function formatPrice(listing: Listing) {
    if (listing.listing_type === "free") return "Ubuntu"
    if (listing.price === null || listing.price === undefined) return "Twandikire"
    return `${Number(listing.price).toLocaleString("en-US")} Frw`
  }

  function formatLocation(listing: Listing) {
    if (!listing.location) return "Rwanda"
    return [listing.location.sector, listing.location.district, listing.location.province]
      .filter(Boolean)
      .join(", ")
  }

  function conditionLabel(condition: string | null) {
    if (!condition) return null
    const map: Record<string, string> = {
      new: "Bishya",
      used: "Byakoreshejwe",
      refurbished: "Byavuguruwe",
      not_applicable: null as any,
    }
    return map[condition] || null
  }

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

  const categoryStats = useMemo(() => {
    const counts: Record<string, number> = {}
    listings.forEach((l) => {
      const name = l.category?.name
      if (name) counts[name] = (counts[name] || 0) + 1
    })
    return Object.entries(counts).sort((a, b) => b[1] - a[1])
  }, [listings])

  const rentalOrFreeCount = useMemo(
    () => listings.filter((l) => l.listing_type === "rent" || l.listing_type === "free").length,
    [listings]
  )

  const activeTip = SAFETY_TIPS[tipIndex]

  return (
    <>
      <style>{`
        @keyframes tipMorph {
          0% { opacity: 0; transform: translateY(5px); filter: blur(2px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .animate-tip-morph {
          animation: tipMorph 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .kug-dash-rim {
          padding: 1.5px;
          background: linear-gradient(
            95deg,
            rgba(74, 179, 158, 0.50) 0%,
            rgba(116, 158, 198, 0.44) 36%,
            rgba(217, 107, 82, 0.52) 72%,
            rgba(224, 146, 108, 0.54) 100%
          );
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-tip-morph { animation: none !important; }
        }
      `}</style>

      <Header
        searchValue={search}
        onSearchChange={setSearch}
        onSearchSubmit={() => {}}
      />

      <main className="relative z-10 min-h-screen overflow-x-clip bg-[#F6F7F9] text-slate-900 antialiased dark:bg-[#090D13] dark:text-slate-100">
        <div className="mx-auto flex min-h-[calc(100vh-76px)] max-w-[1720px]">
          {/* DESKTOP SIDEBAR */}
          <aside className="hidden w-[270px] shrink-0 border-r border-slate-200/80 bg-white/80 px-5 py-7 dark:border-slate-800/80 dark:bg-[#0D121A] lg:flex lg:flex-col">
            <div className="space-y-6">
              <div>
                <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  UBUYOBOZI
                </p>
                <nav className="space-y-1">
                  <Link
                    to="/"
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-zinc-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B708B]/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0D11] hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-[#171B24]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-100 text-slate-600 shadow-sm dark:border-slate-700 dark:from-slate-800 dark:to-slate-900 dark:text-slate-300">
                      <ModernIcon.Home className="h-[18px] w-[18px]" />
                    </span>
                    <span>Ahabanza</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors ${
                      !search
                        ? "bg-[#D96B52]/12 text-[#B9523B] dark:text-[#E28672]"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border shadow-sm ${!search ? "border-[#D96B52]/20 bg-gradient-to-br from-[#FCE9E4] to-[#F7D9D1] text-[#B9523B] dark:border-[#D96B52]/25 dark:from-[#48251F] dark:to-[#2C1A18] dark:text-[#F0A18E]" : "border-slate-200/80 bg-gradient-to-br from-white to-slate-100 text-slate-600 dark:border-slate-700 dark:from-slate-800 dark:to-slate-900 dark:text-slate-300"}`}>
                        <ModernIcon.Grid className="h-[18px] w-[18px]" />
                      </span>
                      <span>Ibicuruzwa byose</span>
                    </span>
                    <span className="text-[11px] font-semibold">{listings.length}</span>
                  </button>
                  <Link
                    to="/create-listing"
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-zinc-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B708B]/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0D11] hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-[#171B24]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 to-teal-100 text-emerald-700 shadow-sm dark:border-emerald-900/60 dark:from-emerald-950 dark:to-slate-900 dark:text-emerald-300">
                      <ModernIcon.Store className="h-[18px] w-[18px]" />
                    </span>
                    <span>Gurisha</span>
                  </Link>
                  <Link
                    to="/ai-search"
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-zinc-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B708B]/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0D11] hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-[#171B24]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-orange-200/70 bg-gradient-to-br from-orange-50 via-rose-50 to-amber-100 text-[#C45A3F] shadow-sm dark:border-orange-900/50 dark:from-orange-950 dark:via-rose-950 dark:to-slate-900 dark:text-orange-300">
                      <ModernIcon.Sparkle className="h-[18px] w-[18px]" />
                    </span>
                    <span>Baza AI</span>
                  </Link>
                </nav>
              </div>

              <div>
                <div className="flex items-center justify-between px-3 pb-2">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    IBYICIRO
                  </p>
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="text-[11px] font-medium text-[#D96B52] hover:underline"
                    >
                      Byose
                    </button>
                  )}
                </div>
                <div className="max-h-[420px] space-y-1 overflow-y-auto pr-1">
                  {categoryStats.map(([cat, count]) => {
                    const active = search.toLowerCase() === cat.toLowerCase()
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSearch(active ? "" : cat)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                          active
                            ? "bg-[#3B708B]/12 text-[#2E5B73] dark:text-[#7BB1CC]"
                            : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${active ? "border-[#3B708B]/20 bg-[#3B708B]/10 text-[#3B708B] dark:text-[#8CC4DF]" : "border-slate-200/80 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300"}`}>
                            <ModernIcon.Category className="h-[17px] w-[17px]" />
                          </span>
                          <span className="truncate">{cat}</span>
                        </span>
                        <span className="ml-2 min-w-6 rounded-full bg-slate-100 px-2 py-0.5 text-center text-[10px] font-semibold tabular-nums text-slate-500 dark:bg-slate-800 dark:text-slate-400">{count}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* MAIN DASHBOARD WORKSPACE */}
          <div className="min-w-0 flex-1 px-4 py-6 sm:px-7 lg:px-10 lg:py-8">
            {/* Top Workspace Header */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Fungura urutonde"
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-[#151C27] dark:text-slate-300 dark:hover:bg-[#1B2634] lg:hidden"
                >
                  <ModernIcon.Menu className="h-4 w-4" />
                </button>
                <div>
                  <h1 className="text-[25px] font-bold tracking-[-0.035em] text-slate-950 dark:text-white sm:text-[30px]">
                    Ikigo cy'Ibicuruzwa
                  </h1>
                  <p className="mt-1 max-w-2xl text-[13px] leading-6 text-slate-500 dark:text-slate-400">
                    Reba amatangazo yose agezweho, uyayungurure ukurikije icyiciro cyangwa agace.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to="/ai-search"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#151C27] dark:text-slate-200 dark:hover:bg-[#1B2634]"
                >
                  <ModernIcon.Sparkle className="h-4 w-4 text-[#D96B52]" />
                  <span>Baza AI</span>
                </Link>
                <button
                  type="button"
                  onClick={() => void loadAllListings()}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#151C27] dark:text-slate-200 dark:hover:bg-[#1B2634]"
                >
                  <ModernIcon.Refresh className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                  <span>Vugurura</span>
                </button>
              </div>
            </div>

            {/* KPI Summary Strip */}
            <section className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              <div className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_3px_14px_rgba(15,23,42,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)] dark:border-slate-800 dark:bg-[#121923] dark:hover:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    AMATANGAZO AHARI
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#D96B52]/12 text-[#D96B52]">
                    <ModernIcon.Store className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-[27px] font-bold tracking-tight text-slate-950 dark:text-white">
                  {listings.length}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Bikora ubu</p>
              </div>

              <div className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_3px_14px_rgba(15,23,42,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)] dark:border-slate-800 dark:bg-[#121923] dark:hover:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    IBYAYUNGURUWE
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#3B708B]/12 text-[#3B708B]">
                    <ModernIcon.Grid className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-[27px] font-bold tracking-tight text-slate-950 dark:text-white">
                  {filteredListings.length}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {search ? `Icyiciro: ${search}` : "Byose bigaragara"}
                </p>
              </div>

              <div className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_3px_14px_rgba(15,23,42,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)] dark:border-slate-800 dark:bg-[#121923] dark:hover:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    IBYICIRO
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#4AB39E]/14 text-[#2E8F7C]">
                    <ModernIcon.Category className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-[27px] font-bold tracking-tight text-slate-950 dark:text-white">
                  {categoryStats.length}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Amatsinda ahari</p>
              </div>

              <div className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_3px_14px_rgba(15,23,42,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)] dark:border-slate-800 dark:bg-[#121923] dark:hover:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    UBUNTU / GUKODESHA
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/12 text-amber-600">
                    <ModernIcon.Key className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-[27px] font-bold tracking-tight text-slate-950 dark:text-white">
                  {rentalOrFreeCount}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Ibikodeshwa n'ubuntu</p>
              </div>
            </section>

            {/* Safety Ticker Bar */}
            <section className="kug-dash-rim mt-5 rounded-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14.5px] bg-white px-5 py-4 shadow-sm dark:bg-[#121923]">
                <div key={tipIndex} className="animate-tip-morph flex min-w-0 flex-1 items-center gap-2.5">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${activeTip.dotColor}`} />
                  <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold tracking-wide text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {activeTip.badge}
                  </span>
                  <p className="truncate text-[13px] text-zinc-600 dark:text-zinc-300">
                    {activeTip.text}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setWarningModalOpen(true)}
                    className="rounded-full bg-[#D96B52]/12 px-4 py-2 text-[12px] font-bold text-[#B9523B] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B708B]/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0D11] hover:bg-[#D96B52] hover:text-white dark:text-[#E28672]"
                  >
                    Reba
                  </button>
                  <button
                    type="button"
                    onClick={() => setTipIndex((prev) => (prev + 1) % SAFETY_TIPS.length)}
                    title="Inama ikurikira"
                    aria-label="Inama ikurikira"
                    className="rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-zinc-500 hover:text-[#D96B52] dark:border-[#242934] dark:text-zinc-400"
                  >
                    {tipIndex + 1}/{SAFETY_TIPS.length} ↻
                  </button>
                </div>
              </div>
            </section>

            {/* Product Grid */}
            <section className="mt-6">
              {loading ? (
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <div
                      key={n}
                      className="aspect-[4/5] animate-pulse rounded-2xl bg-slate-200/80 dark:bg-slate-800/70"
                    />
                  ))}
                </div>
              ) : filteredListings.length > 0 ? (
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                  {filteredListings.map((listing) => {
                    const condition = conditionLabel(listing.condition)
                    return (
                      <Link
                        key={listing.id}
                        to={`/listing/${listing.id}`}
                        className="group relative block overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_3px_14px_rgba(15,23,42,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D96B52]/60 hover:shadow-[0_16px_34px_rgba(15,23,42,0.12)] dark:border-slate-800 dark:bg-[#121923] dark:hover:border-[#D96B52]/50"
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                          {images[listing.id] ? (
                            <img
                              src={images[listing.id]}
                              alt={listing.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 text-slate-400 dark:from-slate-900 dark:via-[#111925] dark:to-[#1A2635]">
                              <ModernIcon.Image className="opacity-40" />
                            </div>
                          )}

                          {condition && (
                            <div className="absolute right-3 top-3 z-10">
                              <span className="inline-flex items-center rounded-full border border-white/25 bg-slate-950/55 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white shadow-lg backdrop-blur-md">
                                {condition}
                              </span>
                            </div>
                          )}

                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

                          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-3 sm:p-3.5">
                            <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug tracking-[-0.01em] text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.65)] sm:text-[14px]">
                              {listing.title}
                            </h3>

                            <div className="mt-1.5 flex items-center">
                              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#D96B52] to-[#C65B43] px-3 py-1 text-[10px] font-bold text-white shadow-sm sm:text-[11px]">
                                {formatPrice(listing)}
                              </span>
                            </div>

                            <p className="mt-2 flex items-center gap-1.5 text-[10px] font-medium text-white/90 sm:text-[11px]">
                              <ModernIcon.Pin className="h-3 w-3 shrink-0 text-white" />
                              <span className="truncate text-white/90">{formatLocation(listing)}</span>
                            </p>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              ) : (
                <div className="mx-auto max-w-md rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm dark:border-slate-700 dark:bg-[#121923]">
                  <h3 className="text-[16px] font-semibold text-zinc-900 dark:text-white">
                    Nta bicuruzwa byabonetse
                  </h3>
                  <p className="mt-1.5 text-[13px] text-zinc-500 dark:text-zinc-400">
                    Nta bicuruzwa bihuje n'amakuru washakishije.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="mt-5 inline-flex items-center rounded-full bg-[#D96B52] px-5 py-2 text-[12px] font-medium text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B708B]/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0D11] hover:bg-[#C65B43]"
                  >
                    Kuraho amakuru
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Warning Modal */}
        {warningModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-slate-950/55 backdrop-blur-md" onClick={() => setWarningModalOpen(false)} />
            <div className="relative z-10 w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)] dark:border-slate-700 dark:bg-[#121923] sm:p-6">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-[#242934]">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${activeTip.dotColor}`} />
                  <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-[#242934] dark:text-zinc-300">
                    {activeTip.badge}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setWarningModalOpen(false)}
                  className="rounded-xl bg-slate-100 p-2 text-slate-500 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B708B]/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0D11] hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  ✕
                </button>
              </div>

              <h2 className="mt-4 text-[16px] font-semibold text-zinc-900 dark:text-white">
                {activeTip.title}
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                {activeTip.text}
              </p>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-[#242934]">
                <div className="flex items-center gap-1.5">
                  {SAFETY_TIPS.map((tip, idx) => (
                    <button
                      key={tip.badge}
                      type="button"
                      onClick={() => setTipIndex(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === tipIndex ? "w-5 bg-[#D96B52]" : "w-1.5 bg-zinc-300 dark:bg-[#242934]"
                      }`}
                      aria-label={`Inama ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setTipIndex((prev) => (prev + 1) % SAFETY_TIPS.length)}
                  className="rounded-full bg-[#D96B52] px-3 py-1.5 text-[12px] font-medium text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B708B]/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0D11] hover:bg-[#C65B43]"
                >
                  Indi nama →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu Drawer */}
        {menuOpen && (
          <div className="fixed inset-0 z-[100] flex lg:hidden">
            <div className="fixed inset-0 bg-slate-950/55 backdrop-blur-md" onClick={() => setMenuOpen(false)} />
            <aside className="relative flex h-full w-80 max-w-[88vw] flex-col border-r border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-[#101722]">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-[#242934]">
                <span className="text-[14px] font-semibold text-zinc-900 dark:text-white">Urutonde</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="rounded bg-zinc-100 p-1 text-zinc-500 dark:bg-[#242934] dark:text-zinc-400"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-5 overflow-y-auto pr-1">
                <div>
                  <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    UBUYOBOZI
                  </p>
                  <div className="space-y-1">
                    <Link
                      to="/"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-zinc-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B708B]/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0D11] hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-[#0F1115]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-100 text-slate-600 shadow-sm dark:border-slate-700 dark:from-slate-800 dark:to-slate-900 dark:text-slate-300"><ModernIcon.Home className="h-[18px] w-[18px]" /></span> Ahabanza
                    </Link>
                    <Link
                      to="/listings"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg bg-[#D96B52]/12 px-2.5 py-2 text-[13px] font-medium text-[#B9523B] dark:text-[#E28672]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D96B52]/20 bg-gradient-to-br from-[#FCE9E4] to-[#F7D9D1] text-[#B9523B] dark:from-[#48251F] dark:to-[#2C1A18] dark:text-[#F0A18E]"><ModernIcon.Grid className="h-[18px] w-[18px]" /></span> Ibicuruzwa
                    </Link>
                    <Link
                      to="/create-listing"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-zinc-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B708B]/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0D11] hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-[#0F1115]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 to-teal-100 text-emerald-700 shadow-sm dark:border-emerald-900/60 dark:from-emerald-950 dark:to-slate-900 dark:text-emerald-300"><ModernIcon.Store className="h-[18px] w-[18px]" /></span> Gurisha
                    </Link>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between px-2 pb-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      IBYICIRO
                    </p>
                    {search && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearch("")
                          setMenuOpen(false)
                        }}
                        className="text-[11px] font-medium text-[#D96B52]"
                      >
                        Byose ({listings.length})
                      </button>
                    )}
                  </div>
                  <div className="space-y-1">
                    {categoryStats.map(([cat, count]) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setSearch(cat)
                          setMenuOpen(false)
                        }}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-zinc-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B708B]/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0D11] hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-[#0F1115]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300"><ModernIcon.Category className="h-[17px] w-[17px]" /></span>
                          <span className="truncate">{cat}</span>
                        </span>
                        <span className="ml-2 min-w-6 rounded-full bg-slate-100 px-2 py-0.5 text-center text-[10px] font-semibold tabular-nums text-slate-500 dark:bg-slate-800 dark:text-slate-400">{count}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </>
  )
}