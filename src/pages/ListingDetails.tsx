import { useEffect, useMemo, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { supabase } from "../services/supabase"
import ShareButtons from "../components/ShareButtons"
import SimilarListings from "../components/SimilarListings"

type Listing = {
  id: string
  seller_id: string
  title: string
  description: string | null
  price: number | null
  currency: string
  condition: string | null
  status: string
  listing_type: string
  category_id: string | null
  rental_category: string | null
  property_type: string | null
  bedrooms: number | null
  bathrooms: number | null
  furnished: boolean | null
  contact_phone: boolean
  contact_phone_number: string | null
  contact_chat: boolean
  created_at: string
  categories: { name: string } | null
  locations: {
    province: string
    district: string | null
    sector: string | null
    cell: string | null
    village: string | null
  } | null
}

type ListingImage = {
  id: string
  image_url: string
  sort_order: number
}

/* ──────────────────────────────────────────────────────────────────────────
   ICON SYSTEM
   ────────────────────────────────────────────────────────────────────────── */
type IconProps = { className?: string }
const Icon = {
  ArrowLeft: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
  ),
  Heart: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
  HeartFilled: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
    </svg>
  ),
  Chat: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
    </svg>
  ),
  Phone: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  ),
  Pin: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  ),
  Check: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  ),
  Alert: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
    </svg>
  ),
  Sparkles: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
  ),
  Image: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25z" />
    </svg>
  ),
  Copy: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
    </svg>
  ),
  Pencil: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
    </svg>
  ),
  Plus: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  Flag: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 3v18m0-13.5c0 0 3-1.5 6-1.5s6 1.5 6 1.5 3-1.5 6-1.5v9c-3 0-6 1.5-6 1.5s-3-1.5-6-1.5-6 1.5-6 1.5" />
    </svg>
  ),
  Bed: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M3 14h18M3 18h18M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3" />
    </svg>
  ),
  Bath: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12h18M5 12v5a3 3 0 003 3h8a3 3 0 003-3v-5M7 12V6a2 2 0 012-2h1a2 2 0 012 2" />
    </svg>
  ),
  Sofa: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 12V8a3 3 0 013-3h10a3 3 0 013 3v4M4 12h16v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5zM7 19v2M17 19v2" />
    </svg>
  ),
}

/* ──────────────────────────────────────────────────────────────────────────
   HELPERS
   ────────────────────────────────────────────────────────────────────────── */
function formatPrice(price: number | null, listingType: string) {
  if (listingType === "free") return "Ubuntu"
  if (price === null || price === undefined) return "Vugana n'ugurisha"
  return `${new Intl.NumberFormat("rw-RW").format(price)} RWF`
}

function conditionLabel(condition: string | null) {
  switch (condition) {
    case "new": return "Gishya"
    case "used": return "Cyakoreshejwe"
    case "refurbished": return "Cyasanwe neza"
    case "not_applicable": return "Ntabwo bireba"
    default: return "Ntabwo byavuzwe"
  }
}

function listingTypeLabel(type: string) {
  switch (type) {
    case "sale": return "Kugurisha"
    case "rent": return "Gukodesha"
    case "free": return "Ubuntu"
    case "wanted": return "Ndabishaka"
    default: return type
  }
}

function extractHighlights(description: string | null | undefined): string[] {
  if (!description) return []
  const cleaned = description.replace(/\s+/g, " ").trim()
  if (!cleaned) return []

  const parts = cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean)

  const highlights = parts.filter((s) => s.length >= 20 && s.length <= 130)
  if (highlights.length > 0) return highlights.slice(0, 6)

  if (cleaned.length > 130) {
    const words = cleaned.split(" ")
    const chunks: string[] = []
    let current = ""
    for (const w of words) {
      if ((current + " " + w).trim().length > 95) {
        if (current) chunks.push(current.trim() + "…")
        current = w
      } else {
        current = (current + " " + w).trim()
      }
    }
    if (current) chunks.push(current.trim())
    return chunks.slice(0, 5)
  }

  return [cleaned]
}

/* ──────────────────────────────────────────────────────────────────────────
   TYPEWRITER + BLUR PANEL HEADLINE
   ────────────────────────────────────────────────────────────────────────── */
function TypewriterHeadline({ highlights }: { highlights: string[] }) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [erasing, setErasing] = useState(false)

  useEffect(() => {
    if (highlights.length === 0) return
    const current = highlights[index]

    if (!erasing && subIndex === current.length) {
      const t = setTimeout(() => setErasing(true), 1600)
      return () => clearTimeout(t)
    }

    if (erasing && subIndex === 0) {
      const t = setTimeout(() => {
        setErasing(false)
        setIndex((i) => (i + 1) % highlights.length)
      }, 240)
      return () => clearTimeout(t)
    }

    const t = setTimeout(
      () => setSubIndex((s) => s + (erasing ? -1 : 1)),
      erasing ? 18 : 34
    )
    return () => clearTimeout(t)
  }, [subIndex, erasing, index, highlights])

  if (highlights.length === 0) return null

  const current = highlights[index]
  const shown = current.substring(0, subIndex)

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[1.5rem]">
        <div
          className="pointer-events-none absolute -inset-[1px] rounded-[1.5rem] opacity-70 blur-[1px]"
          style={{
            background:
              "conic-gradient(from 0deg, rgba(255,93,0,0.55), rgba(130,191,212,0.45), rgba(255,93,0,0.15), rgba(130,191,212,0.45), rgba(255,93,0,0.55))",
            animation: "ldRingSpin 8s linear infinite",
          }}
        />
        <div className="relative rounded-[1.5rem] border border-white/40 bg-white/60 px-5 py-5 shadow-[0_16px_40px_-24px_rgba(16,36,54,0.45)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] sm:px-6 sm:py-6">
          <div className="mb-2 flex items-center gap-2">
            <span className="relative flex h-6 w-6 items-center justify-center rounded-md bg-[#FF5D00]/15 text-[#FF5D00]">
              <Icon.Sparkles className="w-3 h-3" />
              <span className="absolute inset-0 rounded-md bg-[#FF5D00]/20 blur-md" />
            </span>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-500 dark:text-slate-300">
              Mu magambo make
            </p>
          </div>

          <p
            className="min-h-[3.4rem] text-base font-bold leading-relaxed tracking-tight text-slate-800 dark:text-slate-100 sm:min-h-[3.8rem] sm:text-lg"
            aria-live="polite"
          >
            {shown}
            <span
              className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] rounded-full bg-[#FF5D00]"
              style={{ animation: "ldBlink 0.9s steps(1) infinite" }}
            />
          </p>

          {highlights.length > 1 && (
            <div className="mt-3 flex items-center gap-1.5">
              {highlights.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setIndex(i)
                    setSubIndex(0)
                    setErasing(false)
                  }}
                  aria-label={`Highlight ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === index
                      ? "w-6 bg-[#FF5D00] shadow-[0_0_10px_rgba(255,93,0,0.55)]"
                      : "w-1.5 bg-slate-400/50 hover:bg-slate-500/70 dark:bg-white/20 dark:hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   COMPONENT
   ────────────────────────────────────────────────────────────────────────── */
export default function ListingDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [listing, setListing] = useState<Listing | null>(null)
  const [images, setImages] = useState<ListingImage[]>([])
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [favorite, setFavorite] = useState(false)
  const [favoriteLoading, setFavoriteLoading] = useState(false)
  const [contactLoading, setContactLoading] = useState(false)
  const [reportLoading, setReportLoading] = useState(false)
  const [showDesktopPhone, setShowDesktopPhone] = useState(false)
  const [copied, setCopied] = useState(false)

  const [currentUserId, setCurrentUserId] = useState<string | null>(null)
  const [editingPhone, setEditingPhone] = useState(false)
  const [newPhoneNumber, setNewPhoneNumber] = useState("")
  const [savingPhone, setSavingPhone] = useState(false)

  useEffect(() => {
    if (!id) return
    void loadListing()
    void checkUser()
    void checkFavorite()
  }, [id])

  async function checkUser() {
    const { data: { user } } = await supabase.auth.getUser()
    if (user) setCurrentUserId(user.id)
  }

  async function loadListing() {
    try {
      setLoading(true); setError("")
      const { data, error } = await supabase
        .from("listings")
        .select(`
          id, seller_id, title, description, price, currency, condition, status, listing_type,
          category_id, rental_category, property_type, bedrooms, bathrooms, furnished,
          contact_phone, contact_phone_number, contact_chat, created_at,
          categories ( name ),
          locations ( province, district, sector, cell, village )
        `)
        .eq("id", id).maybeSingle()

      if (error) throw error
      if (!data) { setError("Iyi listing ntibonetse."); return }

      let activePhoneNumber = data.contact_phone_number?.trim() || null

      if (!activePhoneNumber && data.seller_id) {
        const { data: profileData } = await supabase
          .from("profiles").select("phone").eq("id", data.seller_id).maybeSingle()
        if (profileData?.phone && profileData.phone.trim().length > 0) activePhoneNumber = profileData.phone.trim()
      }

      if (!activePhoneNumber && data.seller_id) {
        const { data: userPrevListings } = await supabase
          .from("listings").select("contact_phone_number")
          .eq("seller_id", data.seller_id)
          .not("contact_phone_number", "is", null)
          .order("created_at", { ascending: false }).limit(1)
        if (userPrevListings && userPrevListings.length > 0 && userPrevListings[0].contact_phone_number) {
          activePhoneNumber = userPrevListings[0].contact_phone_number.trim()
        }
      }

      const normalizedListing: Listing = {
        ...data,
        contact_phone_number: activePhoneNumber,
        categories: Array.isArray(data.categories) ? data.categories[0] ?? null : data.categories,
        locations: Array.isArray(data.locations) ? data.locations[0] ?? null : data.locations,
      }

      setListing(normalizedListing)
      if (activePhoneNumber) setNewPhoneNumber(activePhoneNumber)

      const { data: imageData, error: imageError } = await supabase
        .from("listing_images").select("id, image_url, sort_order")
        .eq("listing_id", id).order("sort_order", { ascending: true })

      if (imageError) throw imageError

      const loadedImages = (imageData || []) as ListingImage[]
      setImages(loadedImages)
      if (loadedImages.length > 0) setSelectedImage(loadedImages[0].image_url)
    } catch (err) {
      console.error(err)
      setError("Habaye ikibazo mu kuzana listing.")
    } finally {
      setLoading(false)
    }
  }

  async function checkFavorite() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user || !id) return
      const { data } = await supabase.from("favorites").select("listing_id")
        .eq("user_id", user.id).eq("listing_id", id).maybeSingle()
      setFavorite(!!data)
    } catch (err) { console.error(err) }
  }

  async function toggleFavorite() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { navigate("/login"); return }
      if (!id) return

      setFavoriteLoading(true)
      if (favorite) {
        const { error } = await supabase.from("favorites").delete().eq("user_id", user.id).eq("listing_id", id)
        if (error) throw error
        setFavorite(false)
      } else {
        const { error } = await supabase.from("favorites").insert({ user_id: user.id, listing_id: id })
        if (error) throw error
        setFavorite(true)
      }
    } catch (err) { console.error(err); alert("Habaye ikibazo. Ongera ugerageze.") }
    finally { setFavoriteLoading(false) }
  }

  async function handleContactSeller() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { navigate("/login"); return }
      if (!listing) return
      if (user.id === listing.seller_id) { alert("Ntushobora kwandikira wowe ubwawe."); return }
      if (!listing.contact_chat) { alert("Uyu mucuruzi ntabwo yemeye ubutumwa."); return }

      setContactLoading(true)
      const { data: existingConversation, error: existingError } = await supabase
        .from("conversations").select("id")
        .eq("listing_id", listing.id).eq("buyer_id", user.id).eq("seller_id", listing.seller_id).maybeSingle()
      if (existingError) throw existingError

      if (existingConversation) { navigate(`/messages/${existingConversation.id}`); return }

      const { data: newConversation, error: createError } = await supabase
        .from("conversations")
        .insert({ listing_id: listing.id, buyer_id: user.id, seller_id: listing.seller_id })
        .select("id").single()
      if (createError) throw createError

      navigate(`/messages/${newConversation.id}`)
    } catch (err) {
      console.error(err)
      alert("Ntibyakunze gutangiza conversation. Ongera ugerageze.")
    } finally { setContactLoading(false) }
  }

  function handleCallClick() {
    if (!listing?.contact_phone_number) return
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    if (isMobile) {
      window.location.href = `tel:${listing.contact_phone_number.replace(/\s+/g, "")}`
    } else {
      setShowDesktopPhone((prev) => !prev)
    }
  }

  function copyPhoneNumber() {
    if (listing?.contact_phone_number) {
      navigator.clipboard.writeText(listing.contact_phone_number)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  async function handleSavePhoneNumber() {
    if (!listing) return
    if (!newPhoneNumber.trim()) { alert("Nyamuneka andika nimero ya telefoni."); return }

    setSavingPhone(true)
    try {
      const { error } = await supabase.from("listings").update({
        contact_phone: true,
        contact_phone_number: newPhoneNumber.trim(),
      }).eq("id", listing.id).eq("seller_id", currentUserId)
      if (error) throw error

      setListing((prev) => prev ? { ...prev, contact_phone: true, contact_phone_number: newPhoneNumber.trim() } : null)
      setEditingPhone(false)
      alert("Nimero ya telefoni yabitswe neza!")
    } catch (err) {
      console.error(err)
      alert("Habaye ikibazo mu kubika nimero. Ongera ugerageze.")
    } finally { setSavingPhone(false) }
  }

  async function handleReport() {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { navigate("/login"); return }
      if (!listing) return

      const reason = window.prompt("Ni iki kibazo wabonye kuri iyi listing?")
      if (!reason || !reason.trim()) return

      setReportLoading(true)
      const { error } = await supabase.from("reports").insert({
        reporter_id: user.id, listing_id: listing.id, reason: reason.trim(),
      })
      if (error) throw error
      alert("Raporo yawe yakiriwe. Murakoze.")
    } catch (err) { console.error(err); alert("Raporo ntiyoherejwe. Ongera ugerageze.") }
    finally { setReportLoading(false) }
  }

  function locationText() {
    if (!listing?.locations) return "Aho biherereye ntihavuzwe"
    const l = listing.locations
    return [l.village, l.cell, l.sector, l.district, l.province].filter(Boolean).join(", ")
  }

  const highlights = useMemo(
    () => extractHighlights(listing?.description ?? ""),
    [listing?.description]
  )

  /* ─────────── LOADING ─────────── */
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f9fc] dark:bg-[#080f19]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="space-y-6">
            <div className="h-24 animate-pulse rounded-3xl bg-slate-200/70 dark:bg-white/10" />
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="aspect-[3/2] animate-pulse rounded-3xl bg-white dark:bg-white/[0.04]" />
              <div className="space-y-4">
                <div className="h-10 w-4/5 animate-pulse rounded-xl bg-slate-200 dark:bg-white/10" />
                <div className="h-12 w-2/5 animate-pulse rounded-xl bg-slate-200 dark:bg-white/10" />
                <div className="h-14 animate-pulse rounded-2xl bg-slate-200 dark:bg-white/10" />
                <div className="h-14 animate-pulse rounded-2xl bg-slate-200 dark:bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  /* ─────────── ERROR ─────────── */
  if (error || !listing) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-[#f7f9fc] px-4 dark:bg-[#080f19]">
        <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#0e1a27]">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">
            <Icon.Alert className="w-8 h-8" />
          </div>
          <h1 className="mt-5 text-2xl font-black text-slate-900 dark:text-white">Listing ntiyabonetse</h1>
          <p className="mt-2 text-sm font-medium leading-6 text-slate-500 dark:text-slate-400">
            {error || "Iyi listing ntabwo ikiboneka."}
          </p>
          <Link
            to="/"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF5D00] px-6 py-3 text-xs font-black text-white shadow-lg shadow-[#FF5D00]/30 transition hover:-translate-y-0.5 hover:bg-[#e05200]"
          >
            <Icon.ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            Subira ahabanza
          </Link>
        </div>
      </div>
    )
  }

  const hasValidPhone = Boolean(listing.contact_phone_number && listing.contact_phone_number.trim().length > 0)
  const isOwner = currentUserId && currentUserId === listing.seller_id
  const isHouseRental = listing.listing_type === "rent" && listing.rental_category === "inzu"
  const showHouseSpecs = isHouseRental && (listing.bedrooms != null || listing.bathrooms != null || listing.furnished)

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f7f9fc] text-[#102436] dark:bg-[#080f19] dark:text-slate-100">
      {/* ── LOCAL KEYFRAMES ── */}
      <style>{`
        @keyframes ldBlink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
        @keyframes ldRingSpin { to { transform: rotate(360deg); } }
        @keyframes ldDriftA {
          0%,100% { transform: translate3d(-6%, -4%, 0) scale(1); }
          50%     { transform: translate3d(6%, 4%, 0) scale(1.08); }
        }
        @keyframes ldDriftB {
          0%,100% { transform: translate3d(5%, 3%, 0) scale(1.05); }
          50%     { transform: translate3d(-5%, -3%, 0) scale(1); }
        }
        @keyframes ldBeam {
          0%   { transform: translateX(-30%) rotate(8deg); opacity: .25; }
          50%  { transform: translateX(30%) rotate(8deg); opacity: .55; }
          100% { transform: translateX(-30%) rotate(8deg); opacity: .25; }
        }
        .ld-lift { transition: transform .35s cubic-bezier(.16,1,.3,1), box-shadow .35s cubic-bezier(.16,1,.3,1), border-color .35s ease; }
        .ld-lift:hover { transform: translateY(-3px); box-shadow: 0 24px 50px -26px rgba(16,36,54,.35); }
        .ld-glow:hover { border-color: rgba(255,93,0,.45) !important; }
        .ld-shine { position: relative; overflow: hidden; }
        .ld-shine::after {
          content:""; position:absolute; inset:0;
          background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,.28) 50%, transparent 65%);
          transform: translateX(-120%);
          transition: transform .8s cubic-bezier(.16,1,.3,1);
        }
        .ld-shine:hover::after { transform: translateX(120%); }
        @media (prefers-reduced-motion: reduce) {
          .ld-lift, .ld-shine, .ld-shine::after { transition: none !important; }
          [style*="ldRingSpin"], [style*="ldDriftA"], [style*="ldDriftB"], [style*="ldBeam"], [style*="ldBlink"] { animation: none !important; }
        }
      `}</style>

      {/* ── AMBIENT LIGHTING ── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,93,0,0.20), rgba(255,93,0,0.05) 55%, transparent 75%)",
            animation: "ldDriftA 18s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle at center, rgba(86,154,181,0.22), rgba(86,154,181,0.05) 55%, transparent 75%)",
            animation: "ldDriftB 22s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle at center, rgba(99,102,241,0.14), transparent 70%)",
            animation: "ldDriftA 26s ease-in-out infinite",
          }}
        />
        <div
          className="absolute inset-x-0 top-10 h-[280px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,93,0,0.10) 25%, rgba(255,93,0,0.18) 50%, rgba(255,93,0,0.10) 75%, transparent 100%)",
            filter: "blur(60px)",
            animation: "ldBeam 14s ease-in-out infinite",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-24 h-[220px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(86,154,181,0.10) 30%, rgba(86,154,181,0.16) 55%, rgba(86,154,181,0.10) 78%, transparent 100%)",
            filter: "blur(60px)",
            animation: "ldBeam 18s ease-in-out infinite reverse",
          }}
        />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(#102436_1px,transparent_1px),linear-gradient(90deg,#102436_1px,transparent_1px)] [background-size:44px_44px] dark:opacity-[0.025] dark:[background-image:linear-gradient(#82bfd4_1px,transparent_1px),linear-gradient(90deg,#82bfd4_1px,transparent_1px)]" />
      </div>

      {/* ── MINIMAL TOP BAR ── */}
      <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 pt-6 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="ld-shine group inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-2 text-xs font-bold text-slate-600 shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#FF5D00] hover:text-[#FF5D00] dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
        >
          <Icon.ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          Subira
        </button>

        <button
          onClick={handleReport}
          disabled={reportLoading}
          className="ld-shine inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-2 text-xs font-bold text-slate-500 shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:border-rose-500/40 hover:text-rose-600 disabled:opacity-50 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-400"
        >
          <Icon.Flag className="w-3.5 h-3.5" />
          {reportLoading ? "Kohereza..." : "Report"}
        </button>
      </div>

      {/* ── MAIN CONTENT ── */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 py-6 pb-24 sm:px-6 sm:py-8 sm:pb-8 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            {listing.categories && (
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-blue-600 dark:text-blue-400">
                {listing.categories.name}
              </p>
            )}
            <h1 className="mt-1 text-2xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl">
              {listing.title}
            </h1>
            <p className="mt-2 text-3xl font-black tracking-tight text-[#FF5D00] sm:text-4xl">
              {formatPrice(listing.price, listing.listing_type)}
            </p>

            {/* 🆕 Share buttons under the price */}
            <div className="mt-4 max-w-sm">
              <ShareButtons
                title={listing.title}
                price={listing.price}
                url={typeof window !== "undefined" ? window.location.href : undefined}
              />
            </div>
          </div>

          <div className="w-full max-w-xl lg:w-[46%]">
            <TypewriterHeadline highlights={highlights} />
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
          {/* LEFT: GALLERY + DESCRIPTION */}
          <div className="space-y-5">
            <div className="ld-lift ld-glow group overflow-hidden rounded-[1.4rem] border border-slate-200/70 bg-white shadow-sm dark:border-white/10 dark:bg-[#0e1a27]">
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 p-2 dark:bg-slate-900/60 sm:aspect-[16/10]">
                {selectedImage ? (
                  <div className="flex h-full w-full items-center justify-center">
                    <img
                      src={selectedImage}
                      alt={listing.title}
                      className="max-h-full max-w-full rounded-[1rem] object-contain shadow-[0_10px_30px_-18px_rgba(16,36,54,0.55)] transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-slate-400">
                    <Icon.Image className="w-12 h-12" />
                    <p className="mt-3 text-xs font-bold">Nta foto iriho</p>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {listing.categories && (
                  <div className="absolute left-3.5 top-3.5 rounded-full bg-black/60 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-white backdrop-blur-md">
                    {listing.categories.name}
                  </div>
                )}

                <div className="absolute bottom-3.5 right-3.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-black text-white backdrop-blur-md">
                  {images.length > 0 ? `${images.length} ${images.length === 1 ? "foto" : "amafoto"}` : "Nta foto"}
                </div>

                <button
                  onClick={toggleFavorite}
                  disabled={favoriteLoading}
                  className={`absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 ${
                    favorite
                      ? "bg-rose-500 text-white shadow-[0_0_22px_-4px_rgba(244,63,94,0.8)]"
                      : "bg-white/90 text-slate-700 hover:bg-white dark:bg-black/50 dark:text-white"
                  }`}
                >
                  {favorite ? <Icon.HeartFilled className="w-4 h-4" /> : <Icon.Heart className="w-4 h-4" />}
                </button>
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto border-t border-slate-100 bg-slate-50/60 p-2.5 dark:border-white/10 dark:bg-white/[0.02]">
                  {images.map((image) => (
                    <button
                      key={image.id}
                      onClick={() => setSelectedImage(image.image_url)}
                      className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 bg-slate-100 p-0.5 transition-all duration-300 hover:-translate-y-0.5 hover:opacity-100 dark:bg-slate-900/60 ${
                        selectedImage === image.image_url
                          ? "border-[#FF5D00] ring-2 ring-[#FF5D00]/25"
                          : "border-transparent opacity-70"
                      }`}
                    >
                      <img src={image.image_url} alt="" className="h-full w-full rounded-[0.4rem] object-contain" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="ld-lift ld-glow overflow-hidden rounded-[1.4rem] border border-slate-200/70 bg-white/80 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#0e1a27]/70">
              <div className="border-b border-slate-100 px-5 py-3 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <Icon.Sparkles className="w-3 h-3" />
                  </span>
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Ibisobanuro byose
                  </h2>
                </div>
              </div>
              <div className="p-5">
                <p className="whitespace-pre-wrap text-sm font-medium leading-7 text-slate-600 dark:text-slate-300">
                  {listing.description || "Nta bisobanuro byashyizweho kuri iyi listing."}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: STICKY SIDEBAR */}
          <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
            <div className="ld-lift ld-glow overflow-hidden rounded-[1.4rem] border border-slate-200/70 bg-white/80 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#0e1a27]/70">
              <div className="p-5">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-slate-50 p-2.5 transition-colors hover:bg-slate-100 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]">
                    <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Ubwoko</p>
                    <p className="mt-0.5 text-xs font-black text-slate-900 dark:text-white">
                      {listingTypeLabel(listing.listing_type)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2.5 transition-colors hover:bg-slate-100 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]">
                    <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">Imimerere</p>
                    <p className="mt-0.5 text-xs font-black text-slate-900 dark:text-white">
                      {conditionLabel(listing.condition)}
                    </p>
                  </div>
                </div>

                {/* 🏠 House rental specs */}
                {showHouseSpecs && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {listing.bedrooms != null && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-extrabold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                        <Icon.Bed className="w-3 h-3" />
                        {listing.bedrooms} {Number(listing.bedrooms) === 1 ? "icyumba" : "ibyumba"}
                      </span>
                    )}
                    {listing.bathrooms != null && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-extrabold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                        <Icon.Bath className="w-3 h-3" />
                        {listing.bathrooms} ubwiherero
                      </span>
                    )}
                    {listing.furnished && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-extrabold text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400">
                        <Icon.Sofa className="w-3 h-3" />
                        Ifite ibikoresho
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-3 flex items-start gap-2 rounded-xl bg-emerald-500/5 p-2.5 transition-colors hover:bg-emerald-500/10 dark:bg-emerald-500/[0.08] dark:hover:bg-emerald-500/[0.12]">
                  <Icon.Pin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div className="min-w-0">
                    <p className="text-[9px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Aho biherereye</p>
                    <p className="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">{locationText()}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 bg-slate-50/60 p-3.5 space-y-2 dark:border-white/10 dark:bg-white/[0.02]">
                {listing.contact_chat && (
                  <button
                    onClick={handleContactSeller}
                    disabled={contactLoading}
                    className="ld-shine group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#FF5D00] via-[#FF7424] to-[#e05200] py-3 text-sm font-black text-white shadow-md shadow-[#FF5D00]/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#FF5D00]/50 active:scale-95 disabled:opacity-50"
                  >
                    <Icon.Chat className="relative w-4 h-4" />
                    <span className="relative">{contactLoading ? "Birategurwa..." : "Vugisha ugurisha"}</span>
                  </button>
                )}

                {hasValidPhone && (
                  <button
                    onClick={handleCallClick}
                    className="ld-shine flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-sm font-black text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF5D00] hover:text-[#FF5D00] active:scale-95 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    <Icon.Phone className="w-4 h-4" />
                    Hamagara ugurisha
                  </button>
                )}

                {showDesktopPhone && hasValidPhone && (
                  <div className="flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon.Phone className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <a
                        href={`tel:${listing.contact_phone_number?.replace(/\s+/g, "")}`}
                        className="truncate text-xs font-black text-emerald-700 hover:underline dark:text-emerald-300"
                      >
                        {listing.contact_phone_number}
                      </a>
                    </div>
                    <button
                      onClick={copyPhoneNumber}
                      className="flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-black text-emerald-600 shadow-sm transition hover:bg-emerald-50 dark:bg-white/10 dark:text-emerald-300"
                    >
                      {copied ? <><Icon.Check className="w-3 h-3" />Byakopewe</> : <><Icon.Copy className="w-3 h-3" />Kopi</>}
                    </button>
                  </div>
                )}

                {isOwner && (
                  <div className="pt-1">
                    {!editingPhone ? (
                      <button
                        onClick={() => setEditingPhone(true)}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-500/10 py-2.5 text-[11px] font-black text-blue-600 transition hover:bg-blue-500/20 dark:text-blue-400"
                      >
                        {listing.contact_phone_number ? (
                          <><Icon.Pencil className="w-3 h-3" />Hindura nimero</>
                        ) : (
                          <><Icon.Plus className="w-3 h-3" />Ongeramo nimero</>
                        )}
                      </button>
                    ) : (
                      <div className="space-y-2 rounded-xl border border-blue-500/20 bg-blue-500/5 p-3">
                        <input
                          type="tel"
                          value={newPhoneNumber}
                          onChange={(e) => setNewPhoneNumber(e.target.value)}
                          placeholder="+250 788 000 000"
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 outline-none transition focus:border-[#FF5D00] focus:ring-2 focus:ring-[#FF5D00]/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={handleSavePhoneNumber}
                            disabled={savingPhone}
                            className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-blue-600 py-2 text-[11px] font-black text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
                          >
                            {savingPhone ? "Bikwa..." : <><Icon.Check className="w-3 h-3" />Bika</>}
                          </button>
                          <button
                            onClick={() => setEditingPhone(false)}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-black text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                          >
                            Hagarika
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="ld-lift rounded-[1.4rem] border border-amber-500/25 bg-amber-500/[0.06] p-4 shadow-sm backdrop-blur-md dark:border-amber-500/20 dark:bg-amber-500/[0.05]">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                  <Icon.Alert className="w-3.5 h-3.5" />
                </span>
                <h3 className="text-xs font-black text-amber-900 dark:text-amber-300">Umutekano wawe ni ingenzi</h3>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-[11px] font-medium leading-5 text-amber-800/90 dark:text-amber-200/80">
                {[
                  "Ntukohereze amafaranga mbere yo kubona icyo ugura.",
                  "Niba bishoboka, bonanira ahantu hizewe.",
                  "Reba neza ibintu n'inyandiko mbere yo kwishyura.",
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-1.5 transition-transform duration-300 hover:translate-x-0.5">
                    <Icon.Check className="w-3 h-3 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* 🆕 Similar listings — auto-hides if none */}
        <SimilarListings
          current={{
            id: listing.id,
            category_id: listing.category_id,
            listing_type: listing.listing_type,
            rental_category: listing.rental_category,
            price: listing.price,
          }}
          limit={3}
        />
      </main>

      {/* Mobile floating share bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/70 bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] pt-2.5 shadow-[0_-8px_30px_-10px_rgba(16,36,54,0.15)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#080f19]/95 sm:hidden">
        <div className="mx-auto max-w-md">
          <ShareButtons title={listing.title} price={listing.price} />
        </div>
      </div>
    </div>
  )
}