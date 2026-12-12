// src/pages/AllListings.tsx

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
    dotColor: "bg-emerald-500",
  },
  {
    badge: "Icyitonderwa",
    title: "Irinde gutanga avance mbere y'igihe",
    text: "Ntukishyure avance ku muntu utizeye cyangwa ugusaba amafaranga y'ubwikorezi utarabona igicuruzwa cyangwa ibimenyetso byizewe.",
    dotColor: "bg-[#FF5D00]",
  },
  {
    badge: "Raporo",
    title: "Menyekanisha itangazo rikekwa",
    text: "Ubonye itangazo rikekwa, ifoto yibwe, cyangwa igiciro kidashoboka, kanda kuri Report kugira ngo itsinda ryacu ribikurikirane vuba.",
    dotColor: "bg-violet-500",
  },
  {
    badge: "Inama",
    title: "Bika amakuru y'ubugure bwawe",
    text: "Hura n'umucuruzi ahantu hagaragara, genzura nomero ye ya telefone, kandi ubike inyemezabwishyu cyangwa ubutumwa bw'ubugure bwawe.",
    dotColor: "bg-sky-500",
  },
]

type IconProps = { className?: string }

const Icon3D = {
  Menu: ({ className = "w-5 h-5" }: IconProps) => (
    <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="menu3dBar" x1="3" y1="5" x2="25" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF8A3D" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <rect x="3.5" y="6" width="21" height="3.6" rx="1.8" fill="url(#menu3dBar)" />
      <rect x="3.5" y="12.2" width="15.5" height="3.6" rx="1.8" fill="url(#menu3dBar)" />
      <rect x="3.5" y="18.4" width="21" height="3.6" rx="1.8" fill="url(#menu3dBar)" />
    </svg>
  ),
  Grid: ({ className = "w-5 h-5" }: IconProps) => (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="g3d1" x1="4" y1="4" x2="14" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF8A3D" />
          <stop offset="1" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id="g3d2" x1="18" y1="4" x2="28" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="g3d3" x1="4" y1="18" x2="14" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="g3d4" x1="18" y1="18" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="10.5" height="10.5" rx="3" fill="url(#g3d1)" />
      <rect x="17.5" y="4" width="10.5" height="10.5" rx="3" fill="url(#g3d2)" />
      <rect x="4" y="17.5" width="10.5" height="10.5" rx="3" fill="url(#g3d3)" />
      <rect x="17.5" y="17.5" width="10.5" height="10.5" rx="3" fill="url(#g3d4)" />
    </svg>
  ),
  Tag: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tag3d" x1="5" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FB923C" />
          <stop offset="1" stopColor="#C2410C" />
        </linearGradient>
      </defs>
      <path d="M16 4.5H8.5C6.29 4.5 4.5 6.29 4.5 8.5V16C4.5 17.06 4.92 18.08 5.67 18.83L15.88 29.04C17.44 30.6 19.97 30.6 21.53 29.04L28.04 22.53C29.6 20.97 29.6 18.44 28.04 16.88L17.83 6.67C17.08 5.92 16.06 4.5 16 4.5Z" fill="url(#tag3d)" />
      <circle cx="10.2" cy="10.2" r="2.1" fill="#FFF7ED" />
    </svg>
  ),
  Sparkle: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sp3d" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="0.5" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#FF5D00" />
        </linearGradient>
      </defs>
      <path d="M15 3L17.6 10.4L25 13L17.6 15.6L15 23L12.4 15.6L5 13L12.4 10.4L15 3Z" fill="url(#sp3d)" />
      <path d="M24 19L25.2 22.2L28.5 23.5L25.2 24.8L24 28L22.8 24.8L19.5 23.5L22.8 22.2L24 19Z" fill="#FF5D00" />
    </svg>
  ),
  Pin: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="pin3d" x1="5" y1="2" x2="19" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF7A2F" />
          <stop offset="1" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <path d="M12 2.5C7.86 2.5 4.5 5.86 4.5 10C4.5 15.25 12 21.5 12 21.5C12 21.5 19.5 15.25 19.5 10C19.5 5.86 16.14 2.5 12 2.5Z" fill="url(#pin3d)" />
      <circle cx="12" cy="10" r="2.8" fill="#FFF" />
    </svg>
  ),
  Home: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="m3 10 9-7 9 7" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 9v11h14V9" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 20v-6h6v6" />
    </svg>
  ),
  Store: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
    </svg>
  ),
  Image: ({ className = "w-8 h-8" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  ),
}

export default function AllListings() {
  const [listings, setListings] = useState<Listing[]>([])
  const [images, setImages] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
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

  const activeTip = SAFETY_TIPS[tipIndex]

  return (
    <>
      <style>{`
        .yheza-prism-shell {
          position: relative;
          border-radius: 1.25rem;
          padding: 1.5px;
          background: linear-gradient(115deg, #10b981 0%, #8b5cf6 48%, #38bdf8 80%, #ff5d00 100%);
          box-shadow: 0 12px 32px -12px rgba(139, 92, 246, 0.22), 0 8px 20px -10px rgba(16, 185, 129, 0.18);
        }

        @keyframes tipMorph {
          0% { opacity: 0; transform: translateY(5px); filter: blur(2px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .animate-tip-morph {
          animation: tipMorph 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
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

      {/* Generous top offset clears fixed Header completely */}
      <main className="relative z-10 min-h-screen overflow-x-clip bg-[#FAF9F6] pt-28 text-[#0B192C] antialiased dark:bg-[#070C14] dark:text-slate-100 sm:pt-32 lg:pt-28">
        {/* MENU ICON + PRISMATIC SEARCH BOX + AI SEARCH + AUTO-REWRITING WARNING */}
        <section className="mx-auto max-w-[1600px] px-3.5 pt-2 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-center">
            {/* Menu Icon + Prismatic Search Box + AI Button */}
            <div className="flex items-center gap-2.5 lg:col-span-6">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Fungura Menu"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#FF5D00]/50 hover:shadow-md dark:border-white/10 dark:bg-[#0E1624]"
              >
                <Icon3D.Menu className="h-5 w-5" />
              </button>

              <div className="yheza-prism-shell min-w-0 flex-1">
                <div className="flex items-center gap-2.5 rounded-[1.15rem] bg-white px-3.5 py-2.5 dark:bg-[#0E1624]">
                  <svg className="h-4 w-4 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Shakisha telefone, imodoka, inzu muri Kigali..."
                    className="w-full bg-transparent text-xs font-medium text-[#0B192C] placeholder-slate-400 outline-none dark:text-white sm:text-sm"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("")
                        searchParams.delete("category")
                        setSearchParams(searchParams, { replace: true })
                      }}
                      aria-label="Siba"
                      className="rounded-full bg-slate-100 p-1 text-slate-500 hover:bg-slate-200 dark:bg-white/10 dark:text-slate-300"
                    >
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>

              <Link
                to="/ai-search"
                className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white px-3.5 text-xs font-extrabold text-[#0B192C] shadow-xs transition hover:border-violet-400 hover:shadow-md dark:border-white/10 dark:bg-[#111927] dark:text-white"
              >
                <Icon3D.Sparkle className="h-4 w-4" />
                <span>AI</span>
              </Link>
            </div>

            {/* Auto-Rewriting Safety Ticker with "Reba" Full-Message Action */}
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 shadow-2xs dark:border-white/[0.08] dark:bg-[#0E1624] lg:col-span-6">
              <div key={tipIndex} className="animate-tip-morph flex min-w-0 items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${activeTip.dotColor} animate-pulse`} />
                <span className="shrink-0 rounded-md bg-[#0B192C] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white dark:bg-white/15">
                  {activeTip.badge}
                </span>
                <p className="truncate text-xs font-medium text-slate-600 dark:text-slate-300">
                  {activeTip.text}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setWarningModalOpen(true)}
                  className="rounded-lg bg-[#FF5D00]/12 px-2.5 py-1 text-[10px] font-black text-[#FF5D00] transition hover:bg-[#FF5D00] hover:text-white"
                >
                  Reba
                </button>
                <button
                  type="button"
                  onClick={() => setTipIndex((prev) => (prev + 1) % SAFETY_TIPS.length)}
                  title="Inama ikurikira"
                  aria-label="Inama ikurikira"
                  className="rounded-lg border border-slate-200/80 px-2 py-1 text-[10px] font-extrabold text-slate-500 transition hover:border-[#FF5D00] hover:text-[#FF5D00] dark:border-white/10 dark:text-slate-400"
                >
                  {tipIndex + 1}/{SAFETY_TIPS.length} ↻
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FULL WARNING MESSAGE MODAL ("Reba") */}
        {warningModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-[#0B192C]/55 backdrop-blur-xs"
              onClick={() => setWarningModalOpen(false)}
            />
            <div className="relative z-10 w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-[#0E1624] sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${activeTip.dotColor}`} />
                  <span className="rounded-md bg-[#0B192C] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white dark:bg-white/15">
                    {activeTip.badge}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setWarningModalOpen(false)}
                  className="rounded-full bg-slate-100 p-1.5 text-slate-600 transition hover:bg-slate-200 dark:bg-white/10 dark:text-slate-300"
                >
                  ✕
                </button>
              </div>

              <h2 className="mt-4 text-base font-black text-[#0B192C] dark:text-white sm:text-lg">
                {activeTip.title}
              </h2>
              <p className="mt-2 text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                {activeTip.text}
              </p>

              {/* Quick Tip Switcher */}
              <div className="mt-5 flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-white/10">
                <div className="flex items-center gap-1.5">
                  {SAFETY_TIPS.map((tip, idx) => (
                    <button
                      key={tip.badge}
                      type="button"
                      onClick={() => setTipIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === tipIndex
                          ? "w-6 bg-[#FF5D00]"
                          : "w-2 bg-slate-300 dark:bg-slate-600"
                      }`}
                      aria-label={`Inama ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setTipIndex((prev) => (prev + 1) % SAFETY_TIPS.length)}
                  className="rounded-xl bg-[#0B192C] px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#FF5D00] dark:bg-white dark:text-[#0B192C] dark:hover:bg-[#FF5D00] dark:hover:text-white"
                >
                  Indi nama →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DASHBOARD MENU DRAWER */}
        {menuOpen && (
          <div className="fixed inset-0 z-[100] flex">
            <div
              className="fixed inset-0 bg-[#0B192C]/50 backdrop-blur-xs"
              onClick={() => setMenuOpen(false)}
            />
            <aside className="relative flex h-full w-72 max-w-[85vw] flex-col bg-white p-4 shadow-2xl dark:bg-[#0E1624]">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
                <span className="text-sm font-black text-[#0B192C] dark:text-white">Menu</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full bg-slate-100 p-1.5 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-5 overflow-y-auto pr-1">
                <div>
                  <p className="px-2 pb-2 text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Main Menu
                  </p>
                  <div className="space-y-1">
                    <Link
                      to="/"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                    >
                      <Icon3D.Home className="h-4 w-4 text-slate-400" /> Ahabanza
                    </Link>
                    <Link
                      to="/Listings"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl bg-[#FF5D00]/10 px-2.5 py-2 text-xs font-black text-[#FF5D00]"
                    >
                      <Icon3D.Grid className="h-4 w-4" /> Ibicuruzwa
                    </Link>
                    <Link
                      to="/create-listing"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                    >
                      <Icon3D.Store className="h-4 w-4 text-slate-400" /> Gurisha
                    </Link>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between px-2 pb-2">
                    <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Categories
                    </p>
                    {search && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearch("")
                          setMenuOpen(false)
                        }}
                        className="text-[10px] font-bold text-[#FF5D00]"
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
                        className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <Icon3D.Tag className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{cat}</span>
                        </span>
                        <span className="ml-2 text-[11px] font-bold text-slate-400">{count}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* PRODUCTS GRID */}
        <section className="mx-auto max-w-[1600px] px-3.5 py-5 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-5">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div
                  key={n}
                  className="aspect-[4/5] animate-pulse rounded-[1.25rem] bg-slate-200/60 dark:bg-white/5"
                />
              ))}
            </div>
          ) : filteredListings.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-5">
              {filteredListings.map((listing) => {
                const condition = conditionLabel(listing.condition)
                return (
                  <Link
                    key={listing.id}
                    to={`/listing/${listing.id}`}
                    className="group relative block overflow-hidden rounded-[1.25rem] border border-slate-200/70 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5D00]/40 hover:shadow-lg dark:border-white/10 dark:bg-[#0f1a26]"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      {images[listing.id] ? (
                        <img
                          src={images[listing.id]}
                          alt={listing.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400 dark:bg-slate-800">
                          <Icon3D.Image className="opacity-50" />
                        </div>
                      )}

                      <div className="absolute left-2.5 right-2.5 top-2.5 flex items-start justify-between gap-1.5">
                        <span className="rounded-md bg-black/60 px-1.5 py-1 text-[8px] font-black uppercase tracking-wider text-white backdrop-blur-md sm:text-[9px]">
                          {listing.category?.name || "Ibindi"}
                        </span>
                        {condition && (
                          <span className="rounded-md bg-white/90 px-1.5 py-1 text-[8px] font-black uppercase tracking-wider text-slate-900 shadow-xs backdrop-blur-md sm:text-[9px] dark:bg-black/70 dark:text-white">
                            {condition}
                          </span>
                        )}
                      </div>

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-2.5 sm:p-3.5">
                        <h3 className="line-clamp-2 text-[11px] font-black leading-tight !text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] sm:text-sm">
                          {listing.title}
                        </h3>

                        <div className="mt-1.5 flex items-center">
                          <span className="inline-flex items-center rounded-full bg-[#FF5D00] px-2 py-0.5 text-[10px] font-black text-white shadow-xs sm:text-xs">
                            {formatPrice(listing)}
                          </span>
                        </div>

                        <p className="mt-1 flex items-center gap-1 text-[9px] font-semibold text-white/90 sm:text-[11px]">
                          <Icon3D.Pin className="h-3 w-3 shrink-0" />
                          <span className="truncate">{formatLocation(listing)}</span>
                        </p>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-3xl border border-slate-200/70 bg-white/80 px-6 py-14 text-center shadow-xs dark:border-white/10 dark:bg-slate-900/60">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Nta bicuruzwa byabonetse
              </h3>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Nta bicuruzwa bihuje n&apos;amakuru washakishije.
              </p>
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-5 inline-flex items-center rounded-full bg-slate-900 px-5 py-2 text-xs font-black text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900"
              >
                Kuraho amakuru
              </button>
            </div>
          )}
        </section>
      </main>
    </>
  )
}