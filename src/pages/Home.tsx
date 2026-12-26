import { useCallback, useEffect, useState } from "react"
import { Link, useSearchParams, useNavigate } from "react-router-dom"
import HomeStory from "../components/HomeStory"
import HomeRentStory from "../components/HomeRentStory"
import MovingStory from "../components/MovingStory"
import Header from "../components/Header"
import { supabase } from "../services/supabase"
import HomeFooter from "../components/HomeFooter"
import MarketplaceStream from "../components/MarketplaceStream"
import FeaturedRentals from "../components/FeaturedRentals"
import WantedFeed from "../components/WantedFeed"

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

type ListingImage = {
  listing_id: string
  image_url: string
}

type HomeStats = {
  users: number
  sellers: number
  listings: number
  sold: number
}

type IconName =
  | "check"
  | "plus"
  | "spark"
  | "shield"
  | "users"
  | "shop"
  | "map-pin"
  | "shopping-bag"
  | "arrow-right"
  | "tag"
  | "refresh"
  | "chevron-right"
  | "message"
  | "clock"
  | "heart"
  | "zap"
  | "flame"
  | "activity"
  | "warning"
  | "document"
  | "lightning"
  | "flask"
  | "book"
  | "search"

type HomeCache = {
  loaded: boolean
  listings: Listing[]
  images: Record<string, string>
}

const homeCache: HomeCache = {
  loaded: false,
  listings: [],
  images: {},
}

const SESSION_KEYS = {
  splashShown: "kugurisha_home_splash_shown",
  search: "kugurisha_home_search",
  scroll: "kugurisha_home_scroll",
  termsAccepted: "kugurisha_home_terms_accepted",
}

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
    case "check":
      return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>
    case "plus":
      return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>
    case "search":
      return <svg {...common}><circle cx="11" cy="11" r="7.5" /><path d="m20 20-3.5-3.5" /></svg>
    case "spark":
      return <svg {...common}><path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></svg>
    case "shield":
      return <svg {...common}><path d="M12 21s8-3.5 8-10V5l-8-3-8 3v6c0 6.5 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>
    case "users":
      return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 20a5 5 0 0 0-3-4.6" /></svg>
    case "shop":
      return <svg {...common}><path d="M3 10h18l-2-6H5l-2 6Z" /><path d="M5 10v10h14V10M9 20v-6h6v6" /><path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /></svg>
    case "map-pin":
      return <svg {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
    case "shopping-bag":
      return <svg {...common}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg>
    case "arrow-right":
      return <svg {...common}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
    case "tag":
      return <svg {...common}><path d="M20 13 13 20 4 11V4h7l9 9Z" /><circle cx="8" cy="8" r="1" /></svg>
    case "refresh":
      return <svg {...common}><path d="M20 11a8 8 0 1 0 2 5" /><path d="M20 5v6h-6" /></svg>
    case "chevron-right":
      return <svg {...common}><path d="m9 18 6-6-6-6" /></svg>
    case "message":
      return <svg {...common}><path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9.5 9.5 0 0 1-4-.9L3 21l1.9-4.5A8.5 8.5 0 1 1 21 11.5Z" /></svg>
    case "clock":
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
    case "heart":
      return <svg {...common}><path d="M20.8 8.7c0 5.2-8.8 10.3-8.8 10.3S3.2 13.9 3.2 8.7A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.5Z" /></svg>
    case "zap":
      return <svg {...common}><path d="m13 2-3 9h7l-6 11 2-9H6l7-11Z" /></svg>
    case "warning":
      return <svg {...common}><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
    case "document":
      return <svg {...common}><path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
    case "lightning":
      return <svg {...common}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
    case "flask":
      return (
        <svg {...common} strokeWidth={1.6}>
          <path d="M9 3h6" />
          <path d="M10 3v5.2L5.2 17.4A2 2 0 0 0 7 20.4h10a2 2 0 0 0 1.8-3L14 8.2V3" />
          <path d="M7.5 14.5h9" />
        </svg>
      )
    case "book":
      return (
        <svg {...common} strokeWidth={1.6}>
          <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v16H4.5A2.5 2.5 0 0 0 2 21.5v-16Z" />
          <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v16h6.5a2.5 2.5 0 0 1 2.5 2.5v-16Z" />
        </svg>
      )
    default:
      return null
  }
}

const initialStats: HomeStats = {
  users: 0,
  sellers: 0,
  listings: 0,
  sold: 0,
}

export default function Home() {
  const [listings, setListings] = useState<Listing[]>(homeCache.listings)
  const [images, setImages] = useState<Record<string, string>>(homeCache.images)
  const [, setStats] = useState<HomeStats>(initialStats)
  const [, setStatsLoading] = useState(true)
  const [loading, setLoading] = useState(!homeCache.loaded)

  const [termsAccepted, setTermsAccepted] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEYS.termsAccepted) === "1"
    } catch {
      return false
    }
  })
  const [termsChecked, setTermsChecked] = useState(false)

  const [showSplash, setShowSplash] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEYS.splashShown) !== "1"
    } catch {
      return true
    }
  })

  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const [search, setSearch] = useState(() => {
    const urlCategory = searchParams.get("category")
    if (urlCategory) return urlCategory
    try {
      return sessionStorage.getItem(SESSION_KEYS.search) ?? ""
    } catch {
      return ""
    }
  })

  const [userId, setUserId] = useState<string | null>(null)
  const [showSellHeadline, setShowSellHeadline] = useState(true)

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEYS.search, search)
    } catch { /* ignore */ }
  }, [search])

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEYS.scroll)
      if (saved) {
        const y = parseInt(saved, 10)
        if (!Number.isNaN(y) && y > 0) {
          requestAnimationFrame(() => window.scrollTo(0, y))
        }
      }
    } catch { /* ignore */ }

    const saveScroll = () => {
      try {
        sessionStorage.setItem(SESSION_KEYS.scroll, String(window.scrollY))
      } catch { /* ignore */ }
    }

    window.addEventListener("scroll", saveScroll, { passive: true })
    return () => window.removeEventListener("scroll", saveScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setShowSellHeadline((prev) => !prev)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    let active = true

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null)
    })

    void supabase.auth.getUser().then(({ data: { user } }) => {
      if (active) setUserId(user?.id ?? null)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  const loadHome = useCallback(async () => {
    if (homeCache.loaded) {
      setListings(homeCache.listings)
      setImages(homeCache.images)
      setLoading(false)
      setShowSplash(false)
      return
    }

    try {
      setLoading(true)

      const { data: listingData, error: listingError } = await supabase
        .from("listings")
        .select(`
          id,
          seller_id,
          title,
          description,
          price,
          currency,
          condition,
          listing_type,
          created_at,
          contact_phone_number,
          category:categories(name),
          location:locations(province, district, sector)
        `)
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(20)

      if (listingError) throw listingError

      const rawListings: Listing[] = (listingData || []).map((listing: any) => ({
        ...listing,
        category: Array.isArray(listing.category) ? listing.category[0] ?? null : listing.category ?? null,
        location: Array.isArray(listing.location) ? listing.location[0] ?? null : listing.location ?? null,
        contact_phone_number: listing.contact_phone_number?.trim() || null,
      }))

      const sellerIds = [
        ...new Set(rawListings.map((l) => l.seller_id).filter(Boolean)),
      ] as string[]

      const profilePhoneBySeller = new Map<string, string>()
      const priorPhoneBySeller = new Map<string, string>()

      if (sellerIds.length > 0) {
        const { data: profileData } = await supabase
          .from("profiles")
          .select("id, phone")
          .in("id", sellerIds)

        ;(profileData || []).forEach((p: any) => {
          const phone = p.phone?.trim()
          if (phone && !profilePhoneBySeller.has(p.id)) {
            profilePhoneBySeller.set(p.id, phone)
          }
        })

        const { data: priorData } = await supabase
          .from("listings")
          .select("seller_id, contact_phone_number, created_at")
          .in("seller_id", sellerIds)
          .not("contact_phone_number", "is", null)
          .order("created_at", { ascending: false })

        ;(priorData || []).forEach((row: any) => {
          const phone = row.contact_phone_number?.trim()
          if (phone && !priorPhoneBySeller.has(row.seller_id)) {
            priorPhoneBySeller.set(row.seller_id, phone)
          }
        })
      }

      const loadedListings: Listing[] = rawListings.map((l) => ({
        ...l,
        contact_phone_number:
          l.contact_phone_number ||
          (l.seller_id ? profilePhoneBySeller.get(l.seller_id) ?? null : null) ||
          (l.seller_id ? priorPhoneBySeller.get(l.seller_id) ?? null : null),
      }))

      const imageMap: Record<string, string> = {}
      const listingIds = loadedListings.map((listing) => listing.id)

      if (listingIds.length > 0) {
        const { data: imageData, error: imageError } = await supabase
          .from("listing_images")
          .select("listing_id, image_url")
          .in("listing_id", listingIds)
          .order("sort_order", { ascending: true })

        if (imageError) throw imageError

        ;(imageData || []).forEach((image: ListingImage) => {
          if (!imageMap[image.listing_id]) imageMap[image.listing_id] = image.image_url
        })
      }

      homeCache.loaded = true
      homeCache.listings = loadedListings
      homeCache.images = imageMap

      setListings(loadedListings)
      setImages(imageMap)
    } catch (error) {
      console.error("KUGURISHA Home loading error:", error)
    } finally {
      setLoading(false)
      try {
        sessionStorage.setItem(SESSION_KEYS.splashShown, "1")
      } catch { /* ignore */ }
      window.setTimeout(() => setShowSplash(false), 350)
    }
  }, [])

  const loadCategories = useCallback(async () => {
    const { error } = await supabase
      .from("categories")
      .select("id, name")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })

    if (error) {
      console.error("Categories loading error:", error)
    }
  }, [])

  const loadStats = useCallback(async () => {
    try {
      setStatsLoading(true)

      const [usersResult, listingsResult, soldResult, sellersResult] = await Promise.all([
        supabase.from("profiles").select("id", { count: "exact", head: true }).eq("is_active", true),
        supabase.from("listings").select("id", { count: "exact", head: true }),
        supabase.from("listings").select("id", { count: "exact", head: true }).eq("status", "sold"),
        supabase.from("listings").select("seller_id").not("seller_id", "is", null),
      ])

      if (usersResult.error) throw usersResult.error
      if (listingsResult.error) throw listingsResult.error
      if (soldResult.error) throw soldResult.error
      if (sellersResult.error) throw sellersResult.error

      const uniqueSellers = new Set((sellersResult.data || []).map((item) => item.seller_id))

      setStats({
        users: usersResult.count || 0,
        sellers: uniqueSellers.size,
        listings: listingsResult.count || 0,
        sold: soldResult.count || 0,
      })
    } catch (error) {
      console.error("Statistics loading error:", error)
    } finally {
      setStatsLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadHome()
    void loadCategories()
    void loadStats()
  }, [loadHome, loadCategories, loadStats])

  useEffect(() => {
    if (!userId) return

    const loadUnreadCount = async () => {
      const { error } = await supabase
        .from("notifications")
        .select("id", { count: "exact", head: true })
        .eq("user_id", userId)
        .eq("is_read", false)

      if (error) {
        console.error("Unread notification error:", error)
      }
    }

    void loadUnreadCount()

    const channel = supabase
      .channel(`home-notifications-${userId}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `user_id=eq.${userId}` }, () => void loadUnreadCount())
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "notifications", filter: `user_id=eq.${userId}` }, () => void loadUnreadCount())
      .subscribe()

    return () => {
      void supabase.removeChannel(channel)
    }
  }, [userId])

  const handleAcceptTerms = () => {
    setTermsAccepted(true)
    try {
      sessionStorage.setItem(SESSION_KEYS.termsAccepted, "1")
    } catch { /* ignore */ }
  }

  const handleAiNavigate = () => {
    navigate("/ai-search")
  }

  return (
    <main className="min-h-screen overflow-x-clip bg-[#ECEDEF] text-zinc-900 selection:bg-[#D96B52]/15 selection:text-[#B9523B] dark:bg-[#0B0D11] dark:text-zinc-100">
      <style>{`
        @keyframes kug-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes kug-glow {
          0%, 100% { opacity: .35; transform: scale(.96); }
          50% { opacity: .70; transform: scale(1.06); }
        }
        @keyframes kug-loader {
          0% { transform: translateX(-110%); }
          100% { transform: translateX(260%); }
        }
        @keyframes kug-reveal {
          from { opacity: 0; transform: translateY(16px) scale(0.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes kug-shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes kug-heading-slow {
          0% {
            opacity: 0;
            transform: translateY(8px);
          }
          18% {
            opacity: 1;
            transform: translateY(0);
          }
          84% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-6px);
          }
        }
        .kug-float { animation: kug-float 6s ease-in-out infinite; }
        .kug-glow { animation: kug-glow 4.5s ease-in-out infinite; }
        .kug-reveal { animation: kug-reveal .55s cubic-bezier(.16,1,.3,1) both; }
        .kug-shimmer {
          background: linear-gradient(90deg,rgba(161,161,170,.08),rgba(161,161,170,.22),rgba(161,161,170,.08));
          background-size: 200% 100%;
          animation: kug-shimmer 1.6s linear infinite;
        }
        .kug-heading-slow {
          animation: kug-heading-slow 5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .kug-classic-underline {
          text-decoration: underline;
          text-decoration-thickness: 1.5px;
          text-underline-offset: 8px;
          text-decoration-color: rgba(217, 107, 82, 0.68);
        }
        .dark .kug-classic-underline {
          text-decoration-color: rgba(226, 134, 114, 0.65);
        }

        /* Calibrated Soft Gray Lighting Card Surfaces */
        .kug-gray-surface {
          background: radial-gradient(120% 100% at 50% 0%, #F7F8FA 0%, #EAECEF 100%);
          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.88),
            0 10px 28px -12px rgba(24, 24, 27, 0.08),
            0 2px 6px -1px rgba(24, 24, 27, 0.04);
        }
        .dark .kug-gray-surface {
          background: radial-gradient(120% 100% at 50% 0%, #1B202B 0%, #12151C 100%);
          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.07),
            0 14px 32px -12px rgba(0, 0, 0, 0.55),
            0 2px 8px -1px rgba(0, 0, 0, 0.35);
        }
        .kug-gray-subcard {
          background: linear-gradient(180deg, #F3F4F6 0%, #E7E9ED 100%);
          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.82),
            0 4px 14px -4px rgba(24, 24, 27, 0.06);
        }
        .kug-gray-subcard:hover {
          background: linear-gradient(180deg, #F8F9FB 0%, #ECEEF2 100%);
        }
        .dark .kug-gray-subcard {
          background: linear-gradient(180deg, #1A1F29 0%, #141720 100%);
          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.06),
            0 6px 18px -4px rgba(0, 0, 0, 0.45);
        }
        .dark .kug-gray-subcard:hover {
          background: linear-gradient(180deg, #1F2532 0%, #171B25 100%);
        }

        /* Reference Design Gradient Border Card (Warning / Terms Modal) */
        .kug-warning-border-wrap {
          padding: 1.5px;
          background: linear-gradient(
            125deg,
            rgba(74, 179, 158, 0.72) 0%,
            rgba(116, 158, 198, 0.52) 34%,
            rgba(232, 122, 92, 0.68) 70%,
            rgba(229, 98, 66, 0.82) 100%
          );
          box-shadow:
            0 24px 60px -18px rgba(24, 24, 27, 0.22),
            0 10px 28px -12px rgba(217, 107, 82, 0.18),
            0 6px 20px -10px rgba(74, 179, 158, 0.18);
        }
        .dark .kug-warning-border-wrap {
          background: linear-gradient(
            125deg,
            rgba(74, 179, 158, 0.55) 0%,
            rgba(116, 158, 198, 0.38) 34%,
            rgba(217, 107, 82, 0.56) 72%,
            rgba(229, 98, 66, 0.66) 100%
          );
          box-shadow:
            0 26px 64px -18px rgba(0, 0, 0, 0.72),
            0 10px 28px -12px rgba(217, 107, 82, 0.16);
        }
        .kug-warning-inner {
          background:
            radial-gradient(circle at 0% 0%, rgba(214, 243, 240, 0.55) 0%, transparent 45%),
            radial-gradient(circle at 100% 100%, rgba(254, 226, 214, 0.65) 0%, transparent 48%),
            linear-gradient(180deg, #FFFFFF 0%, #FAFBFB 100%);
        }
        .dark .kug-warning-inner {
          background:
            radial-gradient(circle at 0% 0%, rgba(74, 179, 158, 0.12) 0%, transparent 48%),
            radial-gradient(circle at 100% 100%, rgba(217, 107, 82, 0.14) 0%, transparent 50%),
            linear-gradient(180deg, #171B24 0%, #12151C 100%);
        }

        /* Site-Aligned Soft Multi-Color AI Card Border */
        .kug-ai-border-wrap {
          padding: 1.5px;
          background: linear-gradient(
            95deg,
            rgba(74, 179, 158, 0.56) 0%,
            rgba(116, 158, 198, 0.48) 32%,
            rgba(217, 107, 82, 0.56) 68%,
            rgba(224, 146, 108, 0.58) 100%
          );
          box-shadow:
            0 10px 28px -14px rgba(217, 107, 82, 0.14),
            0 4px 14px -6px rgba(74, 179, 158, 0.10),
            0 2px 6px -1px rgba(24, 24, 27, 0.04);
          transition: box-shadow 0.3s ease, background 0.3s ease;
        }
        .kug-ai-border-wrap:hover {
          background: linear-gradient(
            95deg,
            rgba(74, 179, 158, 0.74) 0%,
            rgba(116, 158, 198, 0.62) 32%,
            rgba(217, 107, 82, 0.74) 68%,
            rgba(224, 146, 108, 0.76) 100%
          );
          box-shadow:
            0 14px 34px -12px rgba(217, 107, 82, 0.20),
            0 6px 18px -6px rgba(74, 179, 158, 0.14);
        }
        .dark .kug-ai-border-wrap {
          background: linear-gradient(
            95deg,
            rgba(74, 179, 158, 0.42) 0%,
            rgba(116, 158, 198, 0.36) 32%,
            rgba(217, 107, 82, 0.44) 68%,
            rgba(224, 146, 108, 0.42) 100%
          );
          box-shadow:
            0 16px 36px -14px rgba(0, 0, 0, 0.62),
            0 4px 16px -6px rgba(217, 107, 82, 0.12);
        }
        .kug-ai-inner {
          background: linear-gradient(180deg, #F8F9FA 0%, #EFF2F4 100%);
        }
        .dark .kug-ai-inner {
          background: linear-gradient(180deg, #181C24 0%, #12151C 100%);
        }

        /* Soft Pill Search Bar Trigger Inside AI Card */
        .kug-ai-pill-wrap {
          padding: 1.5px;
          background: linear-gradient(
            90deg,
            rgba(74, 179, 158, 0.68) 0%,
            rgba(116, 158, 198, 0.56) 34%,
            rgba(217, 107, 82, 0.68) 70%,
            rgba(224, 146, 108, 0.72) 100%
          );
          box-shadow:
            0 4px 14px -6px rgba(217, 107, 82, 0.14),
            0 2px 6px -2px rgba(24, 24, 27, 0.05);
          transition: transform 0.2s ease, box-shadow 0.25s ease;
        }
        .kug-ai-pill-wrap:hover {
          transform: translateY(-1px);
          box-shadow:
            0 8px 20px -6px rgba(217, 107, 82, 0.22),
            0 3px 10px -2px rgba(74, 179, 158, 0.14);
        }
        .kug-ai-pill-inner {
          background: #FAFBFB;
        }
        .dark .kug-ai-pill-inner {
          background: #141820;
        }

        @media(prefers-reduced-motion:reduce) {
          .kug-float,.kug-glow,.kug-reveal,.kug-shimmer,.kug-heading-slow { animation:none!important; }
        }
      `}</style>

      {/* SPLASH SCREEN — EDGE-TO-EDGE FULL LOGO CARD */}
      {showSplash && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#ECEDEF] dark:bg-[#0B0D11]"
          role="status"
          aria-label="KUGURISHA.COM irimo gufunguka"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(217,107,82,0.08),transparent_48%),radial-gradient(circle_at_70%_75%,rgba(86,154,181,0.10),transparent_48%)]" />
          <div className="kug-glow absolute h-80 w-80 rounded-full bg-zinc-400/20 blur-3xl dark:bg-zinc-700/20" />

          <div className="kug-reveal relative flex flex-col items-center px-6 text-center">
            <div className="mb-6 flex h-28 w-28 items-center justify-center overflow-hidden rounded-3xl border border-zinc-300/70 shadow-[0_18px_40px_-14px_rgba(24,24,27,0.22)] dark:border-zinc-800 sm:h-32 sm:w-32">
              <img
                src="/favicon.png"
                alt="KUGURISHA.COM"
                className="block h-full w-full scale-[1.02] object-cover"
              />
            </div>
            <div className="bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-900 bg-clip-text text-3xl font-extrabold tracking-[0.14em] text-transparent dark:from-white dark:via-zinc-300 dark:to-zinc-500 sm:text-5xl">
              Kugurisha
            </div>
            <p className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#D96B52]">
              Gurisha • Kodesha
            </p>
            <div className="mt-8 h-1.5 w-48 overflow-hidden rounded-full bg-zinc-300/80 dark:bg-zinc-800">
              <div
                className="h-full w-2/5 rounded-full bg-gradient-to-r from-zinc-500 via-[#D96B52] to-zinc-800 dark:to-zinc-300"
                style={{ animation: "kug-loader 1.1s cubic-bezier(0.4,0,0.2,1) infinite" }}
              />
            </div>
            <p className="mt-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Turategura isoko ryawe...
            </p>
          </div>
        </div>
      )}

      {/* TERMS / WARNING MODAL — REFERENCE DESIGN */}
      {!showSplash && !termsAccepted && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-zinc-900/40 p-4 backdrop-blur-md dark:bg-black/75">
          <div className="kug-reveal kug-warning-border-wrap relative z-10 w-full max-w-[540px] rounded-[30px]">
            <div className="kug-warning-inner relative overflow-hidden rounded-[28.5px] p-6 sm:p-8">
              {/* Centered Header matching reference card aesthetic */}
              <div className="mb-5 flex flex-col items-center text-center">
                <div className="mb-3.5 inline-flex items-center gap-2 rounded-full bg-[#FDECE7] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#D96B52] shadow-sm dark:bg-[#D96B52]/15 dark:text-[#F09A86]">
                  <Icon name="warning" size={14} />
                  <span>Icyitonderwa</span>
                </div>

                <h2 className="text-[22px] font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-[25px]">
                  Amategeko & <span className="text-[#C85337] dark:text-[#E8836B]">Amabwiriza</span>
                </h2>
                <p className="mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                  Ugomba kuyasoma mbere yo gukomeza kuri KUGURISHA.COM
                </p>
              </div>

              {/* Scrollable Rules Container */}
              <div className="max-h-[34vh] space-y-4 overflow-y-auto rounded-2xl border border-zinc-200/80 bg-white/75 p-4 text-[12.5px] leading-relaxed text-zinc-700 shadow-inner backdrop-blur-sm dark:border-zinc-800/80 dark:bg-[#0E1117]/75 dark:text-zinc-300">
                <section>
                  <h3 className="mb-1 font-bold text-zinc-900 dark:text-white">01. Kwiyandikisha n'ubushobozi</h3>
                  <p>Kugira ngo ugurishe cyangwa ugure binyuze kuri KUGURISHA.COM, ugomba kuba ufite nibura imyaka 18 y'amavuko kandi ukagurisha ikintu uzi neza ko ari icyawe.</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 marker:text-[#D96B52]">
                    <li>Ugomba gutanga amakuru y'ukuri igihe wiyandikisha.</li>
                    <li>Ugomba kugumana ibanga ry'ijambo banga (password) yawe.</li>
                    <li>Konti imwe ni iy'umuntu umwe.</li>
                  </ul>
                </section>
                <section>
                  <h3 className="mb-1 font-bold text-zinc-900 dark:text-white">02. Ibicuruzwa byemewe</h3>
                  <p>Kuri KUGURISHA.COM hashobora gushyirwaho ibicuruzwa byemewe n'amategeko y'u Rwanda. Ibicuruzwa bikurikira ntibyemewe:</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 marker:text-[#D96B52]">
                    <li>Intwaro, ibisasu, cyangwa ibikoresho by'urugamba.</li>
                    <li>Ibiyobyabwenge n'ibikoresho byabyo.</li>
                    <li>Ibinyabuzima cyangwa ibice byabyo bidafite uruhushya.</li>
                  </ul>
                </section>
                <section>
                  <h3 className="mb-1 font-bold text-zinc-900 dark:text-white">03. Ingwate n'ubwishingizi</h3>
                  <p>KUGURISHA.COM ni isoko rihuza abagurisha n'abagura. Ntitwishingira ubwiza cyangwa ukuri kw'ibicuruzwa byatanzwe n'umugurisha.</p>
                  <p>Gusa igihe habaye kubeshywa ,uburiganya tugufasha kugeza uwakuriganyije imbere yamategeko</p>
                </section>
                <section>
                  <h3 className="mb-1 font-bold text-zinc-900 dark:text-white">04. Ubwishyu</h3>
                  <p>Ubwishyu bw'ibicuruzwa bukorwa hagati y'umugura n'umugurisha.Twe tubahuriza Hano ubundi mwe mukavugana uburyo bwoguhura.</p>
                </section>
                <section>
                  <h3 className="mb-1 font-bold text-zinc-900 dark:text-white">05. Ihohoterwa n'ibyaha</h3>
                  <p>Birabujijwe gukoresha uru rubuga mu: gushyiraho ibicuruzwa bitemewe,gushyiraho ikintu udafite, kugerageza gushyiraho ikintu ukina, cyangwa kubeshya.</p>
                  <p>Uzagaragazwaho kimwe muribyo byihutirwa azakurikiranwa</p>
                </section>
              </div>

              {/* Agreement Checkbox */}
              <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl border border-zinc-200/90 bg-white/80 p-3.5 transition-all hover:border-[#D96B52]/50 dark:border-zinc-800 dark:bg-zinc-900/60">
                <input
                  type="checkbox"
                  checked={termsChecked}
                  onChange={(e) => setTermsChecked(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-[#D96B52]"
                />
                <span className="text-[12px] font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
                  Ndasomye kandi nemera <span className="font-semibold text-[#C85337] underline dark:text-[#E8836B]">Amabwiriza yo gukoresha</span> agenga urubuga rwa KUGURISHA.COM, ndetse n'amategeko y'u Rwanda agenga ubucuruzi.
                </span>
              </label>

              {/* Pill Action Button matching reference design */}
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  disabled={!termsChecked}
                  onClick={handleAcceptTerms}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#E86646] bg-white px-8 py-3 text-[14px] font-semibold text-zinc-900 shadow-[0_8px_22px_-8px_rgba(232,102,70,0.45)] transition-all duration-200 hover:bg-[#E86646] hover:text-white active:scale-[0.98] disabled:cursor-not-allowed disabled:border-zinc-300 disabled:bg-zinc-100 disabled:text-zinc-400 disabled:shadow-none dark:border-[#E86646]/80 dark:bg-zinc-900 dark:text-white dark:hover:bg-[#E86646] dark:disabled:border-zinc-800 dark:disabled:bg-zinc-900/50 dark:disabled:text-zinc-600 sm:w-auto sm:min-w-[230px]"
                >
                  <span>Emeza & Tangira</span>
                  <Icon
                    name="arrow-right"
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-disabled:translate-x-0"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MAIN APPLICATION SHELL */}
      {!showSplash && termsAccepted && (
        <>
          <Header searchValue={search} onSearchChange={setSearch} />

          <section
            className="relative isolate overflow-hidden bg-[#ECEDEF] pt-5 antialiased sm:pt-7 dark:bg-[#0B0D11]"
            style={{ fontFamily: '"Inter", system-ui, -apple-system, sans-serif' }}
          >
            {/* SUBTLE ARCHITECTURAL MESH & AMBIENT GLOW */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div
                className="absolute -right-28 -top-32 h-[620px] w-[620px] rounded-full opacity-80 dark:opacity-50"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(161,161,170,0.18) 0%, rgba(161,161,170,0.04) 45%, transparent 72%)",
                }}
              />
              <div
                className="absolute -left-32 top-1/4 h-[520px] w-[520px] rounded-full opacity-75 dark:opacity-40"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(217,107,82,0.055) 0%, rgba(74,179,158,0.025) 45%, transparent 70%)",
                }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(113,113,122,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(113,113,122,.04)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:radial-gradient(ellipse_at_50%_28%,black_30%,transparent_80%)] dark:bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)]" />
            </div>

            {/* MAIN CONTENT WRAPPER */}
            <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-10 sm:px-8 sm:pb-14 lg:px-12">
              <div className="space-y-6">
                {/* 1. AI ASSISTANT LAUNCHPAD CARD */}
                <div className="mx-auto w-full max-w-[1140px] px-2 sm:px-6 lg:px-10">
                  <div className="kug-ai-border-wrap group/aicard relative rounded-[26px]">
                    <div className="kug-ai-inner relative overflow-hidden rounded-[24.5px] px-6 py-7 sm:px-10 sm:py-9">
                      <div
                        className="pointer-events-none absolute left-1/4 top-0 h-36 w-64 -translate-y-1/2 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover/aicard:opacity-40 dark:opacity-15"
                        style={{ background: "rgba(74, 179, 158, 0.34)" }}
                      />
                      <div
                        className="pointer-events-none absolute right-1/4 top-0 h-36 w-64 -translate-y-1/2 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover/aicard:opacity-40 dark:opacity-15"
                        style={{ background: "rgba(217, 107, 82, 0.28)" }}
                      />

                      <div className="relative flex flex-col items-center text-center">
                        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-600 shadow-sm dark:border-zinc-700/70 dark:bg-zinc-800/60 dark:text-zinc-300">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D96B52]" />
                          Kugurisha AI
                        </div>

                        <h2 className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-[27px]">
                          <span>Tangira na</span>
                          <span className="text-[#D96B52] dark:text-[#E28672]">
                            AI
                          </span>
                        </h2>
                        <div
                          onClick={handleAiNavigate}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault()
                              handleAiNavigate()
                            }
                          }}
                          className="kug-ai-pill-wrap group mt-6 w-full max-w-[600px] cursor-pointer rounded-full"
                        >
                          <div className="kug-ai-pill-inner flex items-center justify-between gap-3 rounded-full py-2 pl-5 pr-2 sm:py-2.5 sm:pl-6 sm:pr-2.5">
                            <div className="flex min-w-0 items-center gap-3 text-left">
                              <Icon
                                name="search"
                                size={19}
                                className="shrink-0 text-zinc-400 transition-colors group-hover:text-[#D96B52] dark:text-zinc-500 dark:group-hover:text-[#E28672]"
                              />
                              <span className="truncate text-[14px] font-medium text-zinc-500 transition-colors group-hover:text-zinc-700 dark:text-zinc-400 dark:group-hover:text-zinc-200 sm:text-[15px]">
                                Shakisha telefone, imodoka, inzu muri Kigali...
                              </span>
                            </div>

                            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#D96B52] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_4px_12px_-4px_rgba(180,82,60,0.36)] transition-all duration-200 hover:bg-[#C65B43] group-active:scale-[0.98] sm:px-5 sm:text-[13.5px]">
                              <span>Baza AI</span>
                              <Icon
                                name="arrow-right"
                                size={14}
                                className="transition-transform duration-200 group-hover:translate-x-0.5"
                              />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. INTERACTIVE MARKETPLACE STREAM */}
                <div>
                  <MarketplaceStream
                    listings={listings}
                    images={images}
                    loading={loading}
                    search={search}
                  />
                </div>

                {/* 3. QUICK ACTION HUB */}
                <div className="mx-auto w-full max-w-[1280px] px-1 sm:px-4">
                  <div className="kug-gray-surface rounded-[22px] border border-zinc-300/80 p-4 dark:border-zinc-800/90 sm:p-6">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
                      {/* CARD 1: Tangira */}
                      <div
                        onClick={handleAiNavigate}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault()
                            handleAiNavigate()
                          }
                        }}
                        className="kug-gray-subcard group relative flex min-h-[184px] cursor-pointer flex-col justify-between rounded-2xl border border-zinc-300/75 p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/60 hover:shadow-[0_12px_26px_-8px_rgba(20,184,166,0.18)] dark:border-zinc-800 dark:hover:border-teal-500/50 sm:p-7"
                      >
                        <div className="flex items-center justify-between">
                          <span className="h-2 w-2 rounded-full bg-teal-500/75" />
                        </div>

                        <div className="mt-8 flex items-end justify-between gap-3">
                          <div>
                            <h2 className="text-[20px] font-semibold leading-snug tracking-tight text-zinc-800 dark:text-zinc-100">
                              Tangira
                            </h2>
                            <p className="mt-1 text-[13.5px] font-normal text-zinc-600 dark:text-zinc-400">
                              Konti & kodesha, Kugurisha Kugura
                            </p>
                          </div>
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-300/70 bg-[#E4E6EA]/90 text-[11px] font-bold text-teal-700 transition-all group-hover:translate-x-0.5 group-hover:border-teal-500/40 group-hover:bg-teal-500/15 dark:border-zinc-700 dark:bg-zinc-800 dark:text-teal-300">
                            AI
                          </div>
                        </div>
                      </div>

                      {/* CARD 2: Tumenye */}
                      <div
                        onClick={() => navigate("/how-it-works")}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault()
                            navigate("/how-it-works")
                          }
                        }}
                        className="kug-gray-subcard group relative flex min-h-[184px] cursor-pointer flex-col justify-between rounded-2xl border border-zinc-300/75 p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/60 hover:shadow-[0_12px_26px_-8px_rgba(245,158,11,0.18)] dark:border-zinc-800 dark:hover:border-amber-500/50 sm:p-7"
                      >
                        <div className="flex items-center justify-between">
                          <span className="h-2 w-2 rounded-full bg-amber-500/75" />
                        </div>

                        <div className="mt-8 flex items-end justify-between gap-3">
                          <div>
                            <h2 className="text-[20px] font-semibold leading-snug tracking-tight text-zinc-800 dark:text-zinc-100">
                              Tumenye
                            </h2>
                            <p className="mt-1 text-[13.5px] font-normal text-zinc-600 dark:text-zinc-400">
                              Turibande & Dukora iki?
                            </p>
                          </div>
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-300/70 bg-[#E4E6EA]/90 text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:border-amber-500/40 group-hover:bg-amber-500/15 group-hover:text-amber-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:text-amber-300">
                            <Icon name="chevron-right" size={16} />
                          </div>
                        </div>
                      </div>

                      {/* CARD 3: UBUFASHA */}
                      <div
                        onClick={() => navigate("/faq")}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault()
                            navigate("/help")
                          }
                        }}
                        className="kug-gray-subcard group relative flex min-h-[184px] cursor-pointer flex-col justify-between rounded-2xl border border-zinc-300/75 p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/60 hover:shadow-[0_12px_26px_-8px_rgba(14,165,233,0.18)] dark:border-zinc-800 dark:hover:border-sky-500/50 sm:p-7"
                      >
                        <div className="flex items-center justify-between">
                          <span className="h-2 w-2 rounded-full bg-sky-500/75" />
                        </div>

                        <div className="mt-8 flex items-end justify-between gap-3">
                          <div>
                            <h2 className="text-[20px] font-semibold leading-snug tracking-tight text-zinc-800 dark:text-zinc-100">
                              Ubufasha
                            </h2>
                            <p className="mt-1 text-[13.5px] font-normal text-zinc-600 dark:text-zinc-400">
                              Baza Menya, reba uko bikorwa
                            </p>
                          </div>
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-300/70 bg-[#E4E6EA]/90 text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:border-sky-500/40 group-hover:bg-sky-500/15 group-hover:text-sky-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:text-sky-300">
                            <Icon name="chevron-right" size={16} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. MAIN VALUE PROPOSITION & CTA HERO */}
              <div className="mx-auto mt-14 w-full max-w-[1060px] px-2 sm:mt-16 sm:px-6">
                <div className="kug-gray-surface relative overflow-hidden rounded-[26px] border border-zinc-300/80 px-6 py-10 text-center dark:border-zinc-800/90 sm:px-12 sm:py-12">
                  <div className="pointer-events-none absolute inset-x-16 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90 dark:via-zinc-500/40" />

                  <div className="flex min-h-[48px] items-center justify-center sm:min-h-[58px]">
                    <h1
                      key={showSellHeadline ? "rent" : "sell"}
                      className="kug-heading-slow kug-classic-underline text-[25px] font-semibold leading-tight tracking-[-0.02em] text-zinc-800 dark:text-white sm:text-[34px]"
                      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                    >
                      {showSellHeadline
                        ? "Kodesha Inzu, Cyangwa Imodoka."
                        : "Gurisha Ibibanza, Inzu, Ibinyabiziga."}
                    </h1>
                  </div>

                  <p className="mx-auto mt-4 max-w-xl text-[14px] font-normal leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15.5px]">
                    Gura, Gurisha, Kodesha kandi uhure n'abantu bafite ibyo ukeneye. Kuva ku bikoresho, imodoka n'imitungo itimukanwa,{" "}
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">KUGURISHA.COM</span> ni isoko rihuza abafite ibyo bashaka gutanga n'ababikeneye.
                  </p>

                  <div className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
                    <Link
                      to="/create-listing"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D96B52] px-9 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(180,82,60,0.42)] transition-all hover:bg-[#C65B43] hover:shadow-[0_8px_22px_-6px_rgba(180,82,60,0.50)] active:scale-[0.98] sm:w-auto"
                    >
                      <Icon name="plus" size={16} />
                      <span>Gurisha ubu</span>
                    </Link>
                  </div>

                  <div className="mx-auto mt-10 flex w-full max-w-2xl flex-col justify-center gap-x-8 gap-y-3.5 border-t border-zinc-300/70 pt-7 dark:border-zinc-800/80 sm:flex-row sm:flex-wrap">
                    <div className="flex items-center justify-center gap-2 text-[13px] font-medium text-zinc-700 dark:text-zinc-300 sm:text-[14px]">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <Icon name="check" size={13} />
                      </span>
                      Mu Rwanda hose
                    </div>
                    <div className="flex items-center justify-center gap-2 text-[13px] font-medium text-zinc-700 dark:text-zinc-300 sm:text-[14px]">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <Icon name="check" size={13} />
                      </span>
                      Abaguzi n'abagurisha
                    </div>
                    <div className="flex items-center justify-center gap-2 text-[13px] font-medium text-zinc-700 dark:text-zinc-300 sm:text-[14px]">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <Icon name="check" size={13} />
                      </span>
                      Byoroshye gukoresha
                    </div>
                  </div>
                </div>
              </div>

              {/* 5. FEATURED RENTALS & WANTED FEED */}
              <div className="mt-16 sm:mt-20">
                <FeaturedRentals limit={6} />
              </div>

              <div className="mt-8">
                <WantedFeed />
              </div>
            </div>
          </section>

          <HomeStory />
          <HomeRentStory />
          <MovingStory />

          <HomeFooter />
        </>
      )}
    </main>
  )
}