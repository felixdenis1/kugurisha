import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { supabase } from "../services/supabase"
import { trackListingEvent } from "../services/listingEvents"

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

type IconProps = { className?: string }

const Icon = {
  ArrowLeft: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
  ),
  ChevronLeft: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  ),
  ChevronRight: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  ),
  Heart: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.85} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
  HeartFilled: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
    </svg>
  ),
  Chat: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  Phone: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  ),
  Pin: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  ),
  Check: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  ),
  Alert: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
    </svg>
  ),
  Sparkles: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  Image: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25z" />
    </svg>
  ),
  Copy: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
    </svg>
  ),
  Pencil: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
    </svg>
  ),
  Plus: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  Flag: ({ className = "w-3.5 h-3.5" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 3v18m0-13.5c0 0 3-1.5 6-1.5s6 1.5 6 1.5 3-1.5 6-1.5v9c-3 0-6 1.5-6 1.5s-3-1.5-6-1.5-6 1.5-6 1.5" />
    </svg>
  ),
}

function formatPrice(price: number | null, listingType: string, currency = "RWF") {
  if (listingType === "free") return "Ubuntu"
  if (price === null || price === undefined) return "Vugana n'ugurisha"
  return `${new Intl.NumberFormat("rw-RW").format(price)} ${currency || "RWF"}`
}

function conditionLabel(condition: string | null) {
  switch (condition) {
    case "new":
      return "Gishya"
    case "used":
      return "Cyakoreshejwe"
    case "refurbished":
      return "Cyasanwe neza"
    case "not_applicable":
      return "Ntabwo bireba"
    default:
      return condition || "Ntabwo byavuzwe"
  }
}

function listingTypeLabel(type: string) {
  switch (type) {
    case "sale":
      return "Kugurisha"
    case "rent":
      return "Gukodesha"
    case "free":
      return "Ubuntu"
    case "wanted":
      return "Ndabishaka"
    default:
      return type
  }
}

function formatDateLabel(dateStr: string) {
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) return dateStr
  return parsed.toLocaleDateString("rw-RW", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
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
  if (highlights.length > 0) return highlights.slice(0, 5)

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
    return chunks.slice(0, 4)
  }

  return [cleaned]
}

function TypewriterHeadline({ highlights }: { highlights: string[] }) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [erasing, setErasing] = useState(false)

  useEffect(() => {
    if (highlights.length === 0) return
    const current = highlights[index]

    if (!erasing && subIndex === current.length) {
      const t = setTimeout(() => setErasing(true), 1800)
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
    <div className="kug-ai-border-wrap rounded-[22px]">
      <div className="kug-ai-inner rounded-[20.5px] px-4 py-3.5">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#D96B52]/12 text-[#D96B52] dark:text-[#E28672]">
              <Icon.Sparkles className="w-3 h-3" />
            </span>
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-400">
              Mu magambo make
            </p>
          </div>

          {highlights.length > 1 && (
            <div className="flex items-center gap-1">
              {highlights.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setIndex(i)
                    setSubIndex(0)
                    setErasing(false)
                  }}
                  aria-label={`Incamake ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index
                      ? "w-4 bg-[#D96B52]"
                      : "w-1.5 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-500"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <p
          className="min-h-[2.75rem] text-[13.5px] font-medium leading-snug text-zinc-800 dark:text-zinc-100"
          aria-live="polite"
        >
          {shown}
          <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse rounded-full bg-[#D96B52]" />
        </p>
      </div>
    </div>
  )
}

export default function ListingDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const trackedViewIdRef = useRef<string | null>(null)

  const [listing, setListing] = useState<Listing | null>(null)
  const [images, setImages] = useState<ListingImage[]>([])
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const [favorite, setFavorite] = useState(false)
  const [favoriteLoading, setFavoriteLoading] = useState(false)
  const [contactLoading, setContactLoading] = useState(false)

  const [reportOpen, setReportOpen] = useState(false)
  const [reportReason, setReportReason] = useState("")
  const [reportLoading, setReportLoading] = useState(false)

  const [showDesktopPhone, setShowDesktopPhone] = useState(false)
  const [copied, setCopied] = useState(false)

  const [currentUserId, setCurrentUserId] = useState<string | null>(null)
  const [editingPhone, setEditingPhone] = useState(false)
  const [newPhoneNumber, setNewPhoneNumber] = useState("")
  const [savingPhone, setSavingPhone] = useState(false)

  useEffect(() => {
    if (!id) return
    trackedViewIdRef.current = null
    void loadListing()
    void checkUser()
    void checkFavorite()
  }, [id])

  async function checkUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (user) setCurrentUserId(user.id)
  }

  async function loadListing() {
    try {
      setLoading(true)
      setError("")
      setNotice(null)

      const { data, error } = await supabase
        .from("listings")
        .select(`
          id, seller_id, title, description, price, currency, condition, status, listing_type,
          category_id, rental_category, property_type, bedrooms, bathrooms, furnished,
          contact_phone, contact_phone_number, contact_chat, created_at,
          categories ( name ),
          locations ( province, district, sector, cell, village )
        `)
        .eq("id", id)
        .maybeSingle()

      if (error) throw error
      if (!data) {
        setError("Iyi listing ntibonetse.")
        return
      }

      let activePhoneNumber = data.contact_phone_number?.trim() || null

      if (!activePhoneNumber && data.seller_id) {
        const { data: profileData } = await supabase
          .from("profiles")
          .select("phone")
          .eq("id", data.seller_id)
          .maybeSingle()
        if (profileData?.phone && profileData.phone.trim().length > 0) {
          activePhoneNumber = profileData.phone.trim()
        }
      }

      if (!activePhoneNumber && data.seller_id) {
        const { data: userPrevListings } = await supabase
          .from("listings")
          .select("contact_phone_number")
          .eq("seller_id", data.seller_id)
          .not("contact_phone_number", "is", null)
          .order("created_at", { ascending: false })
          .limit(1)
        if (
          userPrevListings &&
          userPrevListings.length > 0 &&
          userPrevListings[0].contact_phone_number
        ) {
          activePhoneNumber = userPrevListings[0].contact_phone_number.trim()
        }
      }

      const normalizedListing: Listing = {
        ...data,
        contact_phone_number: activePhoneNumber,
        categories: Array.isArray(data.categories)
          ? data.categories[0] ?? null
          : data.categories,
        locations: Array.isArray(data.locations)
          ? data.locations[0] ?? null
          : data.locations,
      }

      setListing(normalizedListing)
      if (activePhoneNumber) setNewPhoneNumber(activePhoneNumber)

      if (trackedViewIdRef.current !== normalizedListing.id) {
        trackedViewIdRef.current = normalizedListing.id
        void trackListingEvent({
          listingId: normalizedListing.id,
          sellerId: normalizedListing.seller_id,
          eventType: "view",
        })
      }

      const { data: imageData, error: imageError } = await supabase
        .from("listing_images")
        .select("id, image_url, sort_order")
        .eq("listing_id", id)
        .order("sort_order", { ascending: true })

      if (imageError) throw imageError

      const loadedImages = (imageData || []) as ListingImage[]
      setImages(loadedImages)
      setSelectedImage(loadedImages.length > 0 ? loadedImages[0].image_url : null)
    } catch (err) {
      console.error(err)
      setError("Habaye ikibazo mu kuzana listing.")
    } finally {
      setLoading(false)
    }
  }

  async function checkFavorite() {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user || !id) return
      const { data } = await supabase
        .from("favorites")
        .select("listing_id")
        .eq("user_id", user.id)
        .eq("listing_id", id)
        .maybeSingle()
      setFavorite(!!data)
    } catch (err) {
      console.error(err)
    }
  }

  async function toggleFavorite() {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        navigate("/login")
        return
      }
      if (!id) return

      setFavoriteLoading(true)
      if (favorite) {
        const { error } = await supabase
          .from("favorites")
          .delete()
          .eq("user_id", user.id)
          .eq("listing_id", id)
        if (error) throw error
        setFavorite(false)
        void trackListingEvent({
          listingId: id,
          sellerId: listing?.seller_id ?? null,
          eventType: "favorite_remove",
        })
      } else {
        const { error } = await supabase
          .from("favorites")
          .insert({ user_id: user.id, listing_id: id })
        if (error) throw error
        setFavorite(true)
        void trackListingEvent({
          listingId: id,
          sellerId: listing?.seller_id ?? null,
          eventType: "favorite_add",
        })
      }
    } catch (err) {
      console.error(err)
      setNotice({ type: "error", text: "Habaye ikibazo. Ongera ugerageze." })
    } finally {
      setFavoriteLoading(false)
    }
  }

  async function handleContactSeller() {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        navigate("/login")
        return
      }
      if (!listing) return
      if (user.id === listing.seller_id) {
        setNotice({ type: "error", text: "Ntushobora kwandikira wowe ubwawe." })
        return
      }
      if (!listing.contact_chat) {
        setNotice({ type: "error", text: "Uyu mucuruzi ntabwo yemeye ubutumwa." })
        return
      }

      setContactLoading(true)
      const { data: existingConversation, error: existingError } = await supabase
        .from("conversations")
        .select("id")
        .eq("listing_id", listing.id)
        .eq("buyer_id", user.id)
        .eq("seller_id", listing.seller_id)
        .maybeSingle()
      if (existingError) throw existingError

      if (existingConversation) {
        void trackListingEvent({
          listingId: listing.id,
          sellerId: listing.seller_id,
          eventType: "chat_start",
          metadata: { conversation_id: existingConversation.id, existing: true },
        })
        navigate(`/messages/${existingConversation.id}`)
        return
      }

      const { data: newConversation, error: createError } = await supabase
        .from("conversations")
        .insert({
          listing_id: listing.id,
          buyer_id: user.id,
          seller_id: listing.seller_id,
        })
        .select("id")
        .single()
      if (createError) throw createError

      void trackListingEvent({
        listingId: listing.id,
        sellerId: listing.seller_id,
        eventType: "chat_start",
        metadata: { conversation_id: newConversation.id, existing: false },
      })
      navigate(`/messages/${newConversation.id}`)
    } catch (err) {
      console.error(err)
      setNotice({
        type: "error",
        text: "Ntibyakunze gutangiza ikiganiro. Ongera ugerageze.",
      })
    } finally {
      setContactLoading(false)
    }
  }

  function handleCallClick() {
    if (!listing?.contact_phone_number) return
    const normalizedPhone = listing.contact_phone_number.trim()
    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      )

    void trackListingEvent({
      listingId: listing.id,
      sellerId: listing.seller_id,
      eventType: "call_click",
      phoneNumber: normalizedPhone,
      metadata: { channel: isMobile ? "mobile_tel" : "desktop_reveal" },
    })

    if (isMobile) {
      window.location.href = `tel:${normalizedPhone.replace(/\s+/g, "")}`
    } else {
      setShowDesktopPhone((prev) => !prev)
    }
  }

  function copyPhoneNumber() {
    if (listing?.contact_phone_number) {
      const normalizedPhone = listing.contact_phone_number.trim()
      navigator.clipboard.writeText(normalizedPhone)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)

      void trackListingEvent({
        listingId: listing.id,
        sellerId: listing.seller_id,
        eventType: "phone_copy",
        phoneNumber: normalizedPhone,
      })
    }
  }

  async function handleSavePhoneNumber() {
    if (!listing || !currentUserId) return
    if (!newPhoneNumber.trim()) {
      setNotice({ type: "error", text: "Nyamuneka andika nimero ya telefoni." })
      return
    }

    setSavingPhone(true)
    try {
      const { error } = await supabase
        .from("listings")
        .update({
          contact_phone: true,
          contact_phone_number: newPhoneNumber.trim(),
        })
        .eq("id", listing.id)
        .eq("seller_id", currentUserId)
      if (error) throw error

      setListing((prev) =>
        prev
          ? {
              ...prev,
              contact_phone: true,
              contact_phone_number: newPhoneNumber.trim(),
            }
          : null
      )
      setEditingPhone(false)
      setNotice({ type: "success", text: "Nimero ya telefoni yabitswe neza." })
    } catch (err) {
      console.error(err)
      setNotice({
        type: "error",
        text: "Habaye ikibazo mu kubika nimero. Ongera ugerageze.",
      })
    } finally {
      setSavingPhone(false)
    }
  }

  async function handleReportSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) {
        navigate("/login")
        return
      }
      if (!listing) return
      if (!reportReason.trim()) {
        setNotice({ type: "error", text: "Andika impamvu ya raporo mbere yo kohereza." })
        return
      }

      setReportLoading(true)
      const trimmedReason = reportReason.trim()
      const { error } = await supabase.from("reports").insert({
        reporter_id: user.id,
        listing_id: listing.id,
        reason: trimmedReason,
      })
      if (error) throw error

      void trackListingEvent({
        listingId: listing.id,
        sellerId: listing.seller_id,
        eventType: "report_submit",
        metadata: { reason: trimmedReason },
      })

      setReportReason("")
      setReportOpen(false)
      setNotice({ type: "success", text: "Raporo yawe yakiriwe. Murakoze." })
    } catch (err) {
      console.error(err)
      setNotice({
        type: "error",
        text: "Raporo ntiyoherejwe. Ongera ugerageze.",
      })
    } finally {
      setReportLoading(false)
    }
  }

  function locationText() {
    if (!listing?.locations) return "Aho biherereye ntihavuzwe"
    const l = listing.locations
    return [l.village, l.cell, l.sector, l.district, l.province]
      .filter(Boolean)
      .join(", ")
  }

  const highlights = useMemo(
    () => extractHighlights(listing?.description ?? ""),
    [listing?.description]
  )

  const currentIndex = useMemo(() => {
    if (!selectedImage || images.length === 0) return -1
    return images.findIndex((img) => img.image_url === selectedImage)
  }, [images, selectedImage])

  function cycleImage(dir: -1 | 1) {
    if (images.length <= 1) return
    const base = currentIndex >= 0 ? currentIndex : 0
    const next = (base + dir + images.length) % images.length
    setSelectedImage(images[next].image_url)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#ECEDEF] dark:bg-[#0B0D11]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="space-y-5">
            <div className="h-8 w-24 animate-pulse rounded-full bg-zinc-300/80 dark:bg-zinc-800" />
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
              <div className="kug-gray-surface aspect-[4/3] animate-pulse rounded-[26px]" />
              <div className="kug-gray-surface h-64 animate-pulse rounded-[26px]" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !listing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#ECEDEF] px-4 dark:bg-[#0B0D11]">
        <div className="kug-warning-border-wrap w-full max-w-md rounded-[30px]">
          <div className="kug-warning-inner rounded-[28.5px] p-7 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D96B52]/12 text-[#D96B52] dark:text-[#E8836B]">
              <Icon.Alert className="w-6 h-6" />
            </div>
            <h1 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">
              Listing ntiyabonetse
            </h1>
            <p className="mt-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {error || "Iyi listing ntabwo ikiboneka."}
            </p>
            <Link
              to="/"
              className="mt-5 inline-flex h-9 items-center gap-2 rounded-full bg-[#D96B52] px-5 text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(180,82,60,0.42)] transition hover:bg-[#C65B43]"
            >
              <Icon.ArrowLeft className="w-3.5 h-3.5" />
              <span>Subira ahabanza</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const hasValidPhone = Boolean(
    listing.contact_phone_number && listing.contact_phone_number.trim().length > 0
  )
  const isOwner = Boolean(currentUserId && currentUserId === listing.seller_id)
  const propertyAttributes = [
    listing.property_type ? { label: "Ubwoko bw'umutungo", value: listing.property_type } : null,
    listing.rental_category ? { label: "Icyiciro cyo gukodesha", value: listing.rental_category } : null,
    listing.bedrooms != null
      ? {
          label: "Ibyumba",
          value: `${listing.bedrooms} ${Number(listing.bedrooms) === 1 ? "icyumba" : "ibyumba"}`,
        }
      : null,
    listing.bathrooms != null
      ? {
          label: "Ubwiherero",
          value: `${listing.bathrooms}`,
        }
      : null,
    listing.furnished != null
      ? {
          label: "Ibikoresho by'imbere",
          value: listing.furnished ? "Birimo (Furnished)" : "Nta birimo",
        }
      : null,
  ].filter(Boolean) as { label: string; value: string }[]

  return (
    <div
      className="min-h-screen bg-[#ECEDEF] text-zinc-900 selection:bg-[#D96B52]/15 selection:text-[#B9523B] dark:bg-[#0B0D11] dark:text-zinc-100"
      style={{ fontFamily: '"Inter", system-ui, -apple-system, sans-serif' }}
    >
      <style>{`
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
        .kug-ai-border-wrap {
          padding: 1.5px;
          background: linear-gradient(
            95deg,
            rgba(74, 179, 158, 0.56) 0%,
            rgba(116, 158, 198, 0.48) 32%,
            rgba(217, 107, 82, 0.56) 68%,
            rgba(224, 146, 108, 0.58) 100%
          );
        }
        .dark .kug-ai-border-wrap {
          background: linear-gradient(
            95deg,
            rgba(74, 179, 158, 0.42) 0%,
            rgba(116, 158, 198, 0.36) 32%,
            rgba(217, 107, 82, 0.44) 68%,
            rgba(224, 146, 108, 0.42) 100%
          );
        }
        .kug-ai-inner {
          background: linear-gradient(180deg, #F8F9FA 0%, #EFF2F4 100%);
        }
        .dark .kug-ai-inner {
          background: linear-gradient(180deg, #181C24 0%, #12151C 100%);
        }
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
            0 16px 38px -18px rgba(24, 24, 27, 0.16),
            0 6px 20px -12px rgba(217, 107, 82, 0.14);
        }
        .dark .kug-warning-border-wrap {
          background: linear-gradient(
            125deg,
            rgba(74, 179, 158, 0.52) 0%,
            rgba(116, 158, 198, 0.36) 34%,
            rgba(217, 107, 82, 0.54) 72%,
            rgba(229, 98, 66, 0.64) 100%
          );
        }
        .kug-warning-inner {
          background:
            radial-gradient(circle at 0% 0%, rgba(214, 243, 240, 0.45) 0%, transparent 45%),
            radial-gradient(circle at 100% 100%, rgba(254, 226, 214, 0.55) 0%, transparent 48%),
            linear-gradient(180deg, #FFFFFF 0%, #FAFBFB 100%);
        }
        .dark .kug-warning-inner {
          background:
            radial-gradient(circle at 0% 0%, rgba(74, 179, 158, 0.12) 0%, transparent 48%),
            radial-gradient(circle at 100% 100%, rgba(217, 107, 82, 0.14) 0%, transparent 50%),
            linear-gradient(180deg, #171B24 0%, #12151C 100%);
        }
      `}</style>

      <div
        className="h-[2px] w-full"
        style={{
          background:
            "linear-gradient(90deg, rgba(74,179,158,0.65) 0%, rgba(116,158,198,0.45) 35%, rgba(217,107,82,0.85) 100%)",
        }}
      />

      {/* Compact Top Bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-zinc-300/80 bg-[#F7F8FA] px-3.5 text-[11.5px] font-semibold text-zinc-700 transition hover:border-[#3B708B] hover:text-[#3B708B] dark:border-zinc-800 dark:bg-[#141820] dark:text-zinc-200 dark:hover:border-[#7BB2C7] dark:hover:text-[#7BB2C7]"
        >
          <Icon.ArrowLeft className="w-3 h-3" />
          <span>Subira</span>
        </button>

        <button
          type="button"
          onClick={() => setReportOpen((prev) => !prev)}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-zinc-300/80 bg-[#F7F8FA] px-3.5 text-[11.5px] font-semibold text-zinc-600 transition hover:border-rose-500/40 hover:text-rose-600 dark:border-zinc-800 dark:bg-[#141820] dark:text-zinc-300 dark:hover:text-rose-400"
        >
          <Icon.Flag className="w-3 h-3" />
          <span>Report</span>
        </button>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-5 pb-12 sm:px-6 sm:py-7 lg:px-8">
        {notice && (
          <div
            className={`mb-4 flex items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-xs font-semibold ${
              notice.type === "success"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                : "border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-300"
            }`}
          >
            <span>{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="rounded-full px-2 py-0.5 text-[10px] font-semibold opacity-80 hover:opacity-100"
            >
              Funga
            </button>
          </div>
        )}

        {reportOpen && (
          <form
            onSubmit={handleReportSubmit}
            className="kug-gray-surface mb-5 rounded-[22px] border border-zinc-300/80 p-4 dark:border-zinc-800"
          >
            <label className="block text-[10.5px] font-semibold uppercase tracking-wider text-[#D96B52] dark:text-[#E28672]">
              Menyesha ikibazo kuri iyi listing
            </label>
            <input
              type="text"
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              placeholder="Andika impamvu ya raporo..."
              className="mt-2 w-full rounded-xl border border-zinc-300/80 bg-white/90 px-3 py-2 text-xs font-medium text-zinc-900 outline-none focus:border-[#D96B52] dark:border-zinc-700 dark:bg-[#0D0F14] dark:text-white"
            />
            <div className="mt-2.5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="h-7 rounded-full border border-zinc-300/80 px-3 text-[11px] font-semibold text-zinc-600 dark:border-zinc-700 dark:text-zinc-300"
              >
                Hagarika
              </button>
              <button
                type="submit"
                disabled={reportLoading}
                className="h-7 rounded-full bg-[#D96B52] px-4 text-[11px] font-semibold text-white transition hover:bg-[#C65B43] disabled:opacity-50"
              >
                {reportLoading ? "Kohereza..." : "Ohereza"}
              </button>
            </div>
          </form>
        )}

        {/* Top Title + Price + Summary Row */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              {listing.categories && (
                <span className="inline-flex items-center rounded-full bg-[#3B708B]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3B708B] dark:bg-[#3B708B]/20 dark:text-[#7BB2C7]">
                  {listing.categories.name}
                </span>
              )}
              <span className="inline-flex items-center rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-300">
                {listingTypeLabel(listing.listing_type)}
              </span>
              {listing.status && (
                <span className="inline-flex items-center rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                  {listing.status}
                </span>
              )}
            </div>

            <h1
              className="mt-2.5 text-2xl font-semibold leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-3xl"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              {listing.title}
            </h1>
            <p className="mt-1.5 text-2xl font-bold tracking-tight text-[#D96B52] dark:text-[#E28672] sm:text-[28px]">
              {formatPrice(listing.price, listing.listing_type, listing.currency)}
            </p>
          </div>

          <div className="w-full lg:w-[42%]">
            <TypewriterHeadline highlights={highlights} />
          </div>
        </div>

        {/* Main Split Grid */}
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div className="space-y-4">
            <div className="kug-gray-surface overflow-hidden rounded-[26px] border border-zinc-300/80 dark:border-zinc-800/90">
              <div className="relative flex min-h-[260px] items-center justify-center bg-[#E4E6EA]/75 p-3 dark:bg-[#0D1016] sm:min-h-[380px] sm:p-5">
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt={listing.title}
                    className="max-h-[460px] w-auto max-w-full rounded-2xl object-contain"
                  />
                ) : (
                  <div className="flex h-64 flex-col items-center justify-center text-zinc-400">
                    <Icon.Image className="w-10 h-10" />
                    <p className="mt-2 text-xs font-medium">Nta foto iriho</p>
                  </div>
                )}

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => cycleImage(-1)}
                      aria-label="Ifoto ibanza"
                      className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-300/80 bg-white/95 text-zinc-800 shadow-sm transition hover:bg-white dark:border-zinc-700 dark:bg-[#161A22]/95 dark:text-white"
                    >
                      <Icon.ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => cycleImage(1)}
                      aria-label="Ifoto ikurikira"
                      className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-300/80 bg-white/95 text-zinc-800 shadow-sm transition hover:bg-white dark:border-zinc-700 dark:bg-[#161A22]/95 dark:text-white"
                    >
                      <Icon.ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-3 left-3 rounded-full bg-zinc-900/80 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                  {images.length > 0
                    ? `${currentIndex >= 0 ? currentIndex + 1 : 1} / ${images.length}`
                    : "Nta foto"}
                </div>

                <button
                  type="button"
                  onClick={toggleFavorite}
                  disabled={favoriteLoading}
                  aria-label="Bika mu byo ukunda"
                  className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border transition ${
                    favorite
                      ? "border-[#D96B52] bg-[#D96B52] text-white"
                      : "border-zinc-300/80 bg-white/95 text-zinc-700 hover:text-[#D96B52] dark:border-zinc-700 dark:bg-[#161A22]/95 dark:text-white"
                  }`}
                >
                  {favorite ? (
                    <Icon.HeartFilled className="w-3.5 h-3.5" />
                  ) : (
                    <Icon.Heart className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {images.length > 1 && (
                <div className="flex flex-wrap gap-2 border-t border-zinc-300/60 bg-[#E6E8EC]/60 p-3 dark:border-zinc-800/80 dark:bg-zinc-900/40">
                  {images.map((image, idx) => (
                    <button
                      key={image.id}
                      type="button"
                      onClick={() => setSelectedImage(image.image_url)}
                      aria-label={`Reba ifoto ya ${idx + 1}`}
                      className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 bg-white p-0.5 transition dark:bg-[#0D1016] ${
                        selectedImage === image.image_url
                          ? "border-[#D96B52]"
                          : "border-zinc-300/70 opacity-75 hover:opacity-100 dark:border-zinc-800"
                      }`}
                    >
                      <img
                        src={image.image_url}
                        alt={`${listing.title} - ifoto ${idx + 1}`}
                        className="h-full w-full rounded-lg object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="kug-gray-surface overflow-hidden rounded-[26px] border border-zinc-300/80 dark:border-zinc-800/90">
              <div className="flex items-center justify-between border-b border-zinc-300/60 px-5 py-3 dark:border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#3B708B]" />
                  <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                    Ibisobanuro byose
                  </h2>
                </div>
                <span className="text-[10.5px] font-medium text-zinc-500 dark:text-zinc-400">
                  {formatDateLabel(listing.created_at)}
                </span>
              </div>
              <div className="p-5">
                <p className="whitespace-pre-wrap text-[14px] font-normal leading-7 text-zinc-700 dark:text-zinc-300">
                  {listing.description || "Nta bisobanuro byashyizweho kuri iyi listing."}
                </p>
              </div>
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="kug-gray-surface overflow-hidden rounded-[26px] border border-zinc-300/80 dark:border-zinc-800/90">
              <div className="p-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-zinc-300/60 bg-white/75 p-2.5 dark:border-zinc-800 dark:bg-zinc-900/55">
                    <p className="text-[9.5px] font-semibold uppercase tracking-wider text-zinc-400">
                      Ubwoko
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-white">
                      {listingTypeLabel(listing.listing_type)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-zinc-300/60 bg-white/75 p-2.5 dark:border-zinc-800 dark:bg-zinc-900/55">
                    <p className="text-[9.5px] font-semibold uppercase tracking-wider text-zinc-400">
                      Imimerere
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-white">
                      {conditionLabel(listing.condition)}
                    </p>
                  </div>
                </div>

                {propertyAttributes.length > 0 && (
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {propertyAttributes.map((attr) => (
                      <div
                        key={attr.label}
                        className="rounded-xl border border-zinc-300/60 bg-white/60 p-2.5 dark:border-zinc-800 dark:bg-zinc-900/40"
                      >
                        <p className="text-[9.5px] font-semibold uppercase tracking-wider text-zinc-400">
                          {attr.label}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-white">
                          {attr.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-2.5 flex items-start gap-2 rounded-2xl border border-[#3B708B]/25 bg-[#3B708B]/[0.08] p-2.5 dark:border-[#3B708B]/30 dark:bg-[#3B708B]/15">
                  <Icon.Pin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3B708B] dark:text-[#7BB2C7]" />
                  <div className="min-w-0">
                    <p className="text-[9.5px] font-semibold uppercase tracking-wider text-[#3B708B] dark:text-[#7BB2C7]">
                      Aho biherereye
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-white">
                      {locationText()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-zinc-300/60 bg-[#E6E8EC]/65 p-3.5 dark:border-zinc-800/80 dark:bg-zinc-900/45">
                <div className="flex flex-wrap items-center gap-2">
                  {listing.contact_chat && (
                    <button
                      type="button"
                      onClick={handleContactSeller}
                      disabled={contactLoading}
                      className="group inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#D96B52] pl-2 pr-4 text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(180,82,60,0.42)] transition hover:bg-[#C65B43] active:scale-[0.98] disabled:opacity-50"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-white transition group-hover:bg-white/30">
                        <Icon.Chat className="w-3.5 h-3.5" />
                      </span>
                      <span>{contactLoading ? "Birategurwa..." : "Nyandikira"}</span>
                    </button>
                  )}

                  {hasValidPhone && (
                    <button
                      type="button"
                      onClick={handleCallClick}
                      className="group inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#3B708B] pl-2 pr-4 text-xs font-semibold text-white shadow-sm transition hover:bg-[#2F5C73] active:scale-[0.98]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-white transition group-hover:bg-white/30">
                        <Icon.Phone className="w-3.5 h-3.5" />
                      </span>
                      <span>Hamagara</span>
                    </button>
                  )}
                </div>

                {showDesktopPhone && hasValidPhone && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#3B708B]/30 bg-[#3B708B]/10 px-3 py-2">
                    <a
                      href={`tel:${listing.contact_phone_number?.replace(/\s+/g, "")}`}
                      className="min-w-0 truncate text-xs font-semibold text-[#3B708B] hover:underline dark:text-[#7BB2C7]"
                    >
                      {listing.contact_phone_number}
                    </a>
                    <button
                      type="button"
                      onClick={copyPhoneNumber}
                      className="flex h-6 shrink-0 items-center gap-1 rounded-full bg-white px-2.5 text-[10px] font-semibold text-[#3B708B] dark:bg-zinc-800 dark:text-[#7BB2C7]"
                    >
                      {copied ? (
                        <>
                          <Icon.Check className="w-3 h-3" />
                          <span>Byakopewe</span>
                        </>
                      ) : (
                        <>
                          <Icon.Copy className="w-3 h-3" />
                          <span>Kopi</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {isOwner && (
                  <div className="pt-0.5">
                    {!editingPhone ? (
                      <button
                        type="button"
                        onClick={() => setEditingPhone(true)}
                        className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-full bg-[#3B708B]/12 text-[11px] font-semibold text-[#3B708B] transition hover:bg-[#3B708B]/20 dark:text-[#7BB2C7]"
                      >
                        {listing.contact_phone_number ? (
                          <>
                            <Icon.Pencil />
                            <span>Hindura nimero</span>
                          </>
                        ) : (
                          <>
                            <Icon.Plus />
                            <span>Ongeramo nimero</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <div className="space-y-2 rounded-2xl border border-zinc-300/80 bg-white/90 p-3 dark:border-zinc-800 dark:bg-[#0D0F14]">
                        <input
                          type="tel"
                          value={newPhoneNumber}
                          onChange={(e) => setNewPhoneNumber(e.target.value)}
                          placeholder="+250 788 000 000"
                          className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-900 outline-none focus:border-[#D96B52] dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={handleSavePhoneNumber}
                            disabled={savingPhone}
                            className="h-7 flex-1 rounded-full bg-[#3B708B] text-[11px] font-semibold text-white transition hover:opacity-95 disabled:opacity-50"
                          >
                            {savingPhone ? "Bikwa..." : "Bika"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPhone(false)}
                            className="h-7 rounded-full border border-zinc-300 px-3 text-[11px] font-semibold text-zinc-600 dark:border-zinc-700 dark:text-zinc-300"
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

            <div className="kug-warning-border-wrap rounded-[26px]">
              <div className="kug-warning-inner rounded-[24.5px] p-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FDECE7] text-[#D96B52] dark:bg-[#D96B52]/15 dark:text-[#F09A86]">
                    <Icon.Alert className="w-3.5 h-3.5" />
                  </span>
                  <h3 className="text-xs font-semibold text-zinc-900 dark:text-white">
                    Umutekano wawe ni ingenzi
                  </h3>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-[11.5px] font-medium leading-5 text-zinc-700 dark:text-zinc-300">
                  {[
                    "Ntukohereze amafaranga mbere yo kubona icyo ugura.",
                    "Niba bishoboka, bonanira ahantu hizewe.",
                    "Reba neza ibintu n'inyandiko mbere yo kwishyura.",
                  ].map((tip, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Icon.Check className="mt-0.5 h-3 w-3 shrink-0 text-[#D96B52] dark:text-[#E8836B]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}