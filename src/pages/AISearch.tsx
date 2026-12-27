import { useEffect, useState, useRef, useMemo, useCallback, type KeyboardEvent, type ReactNode } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { FunctionsHttpError } from "@supabase/supabase-js"
import { supabase } from "../services/supabase"

// ---------------------------------------------------------------------------
// TYPES
// ---------------------------------------------------------------------------
type ListingImage = {
  url?: string | null
  image_url?: string | null
  is_primary?: boolean | null
}

type Listing = {
  id: string
  title: string
  description: string | null
  price: number | null
  currency: string
  condition: string
  status: string
  listing_type: string
  image_url?: string | null
  listing_images?: ListingImage[] | null
  category: { name: string; slug: string } | null
  location: {
    province: string
    district: string | null
    sector: string | null
  } | null
}

type SearchIntent = {
  search_text: string
  min_price: number | null
  max_price: number | null
  location: string
  category: string
  condition: string
  listing_type: string
}

type WebSource = {
  title: string
  uri: string
}

type ChatMessage = {
  role: "user" | "assistant"
  content: string
  intent?: SearchIntent
  results?: Listing[]
  sources?: WebSource[]
  searchSuggestionsHtml?: string
}

type ChatSession = {
  id: string
  title: string
  messages: ChatMessage[]
  updatedAt: string
}

const EMPTY_INTENT: SearchIntent = {
  search_text: "",
  min_price: null,
  max_price: null,
  location: "",
  category: "",
  condition: "",
  listing_type: "",
}

const STOP_WORDS = new Set([
  "ndashaka", "nshaka", "mfite", "mufite", "hari", "haboneka", "ikintu",
  "ibicuruzwa", "byose", "ubu", "none", "kuri", "mu", "ku", "na",
  "cyangwa", "iri", "uri", "ari", "nziza", "cyiza", "i",
  "want", "looking", "for", "need", "have", "any", "all", "listings",
  "items", "now", "show", "me", "what", "do", "you",
])

// ---------------------------------------------------------------------------
// ICONS
// ---------------------------------------------------------------------------
type IconProps = { className?: string }
const Icon = {
  ArrowLeft: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
  ),
  ArrowUp: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0l-6 6m6-6l6 6" /></svg>
  ),
  Mic: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 003-3V6a3 3 0 10-6 0v6a3 3 0 003 3zm6-3a6 6 0 01-12 0m6 6v3m-3 0h6" /></svg>
  ),
  Languages: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M4 5h7M7.5 3v2m2 0c-.5 2.5-2 5-4.5 7m1-3c1.2 1.5 2.7 2.8 4.5 3.5M13 19l4-9 4 9m-7.2-2.5h4.4" /></svg>
  ),
  NewChatBubble: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9" />
    </svg>
  ),
  History: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  ),
  Trash: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
  ),
  Pin: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
  ),
  Image: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
  ),
  Globe: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m-8.485 9h16.97" /></svg>
  ),
  Spark: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /></svg>
  ),
}

// ---------------------------------------------------------------------------
// FORMATTING UTILITIES
// ---------------------------------------------------------------------------
function stripRawStars(text: string): string {
  return text.replace(/\*\*/g, "").replace(/\*/g, "")
}

// Defense-in-depth: strip route-path leakage from AI output before render
function sanitizeAiText(text: string): string {
  return text
    .replace(/\(?\s*https?:\/\/[^\s)]+\)?/gi, "")     // bare URLs
    .replace(/(^|\s)\/[a-zA-Z][\w-]*/g, "$1")          // /route/paths
    .replace(/\s{2,}/g, " ")
    .trim()
}

function renderInlineFormatting(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <span key={i}>{stripRawStars(part)}</span>
  })
}

// ---------------------------------------------------------------------------
// FORMATTED AI MESSAGE — clear, tiered heading sizes
// ---------------------------------------------------------------------------
function FormattedAIMessage({ content }: { content: string }) {
  const safeContent = sanitizeAiText(content)
  const normalizedLines = safeContent
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())

  type SectionBlock = {
    type: "section"
    number: string
    title: string
    bullets: string[]
    paragraphs: string[]
  }

  type HeadingBlock = {
    type: "heading"
    level: 1 | 2 | 3
    text: string
  }

  type LooseBlock =
    | { type: "paragraph"; text: string }
    | { type: "bullets"; items: string[] }
    | HeadingBlock

  const sections: SectionBlock[] = []
  const looseBlocks: LooseBlock[] = []
  let currentSection: SectionBlock | null = null
  let currentLooseBullets: string[] = []

  function flushLooseBullets() {
    if (currentLooseBullets.length > 0) {
      looseBlocks.push({ type: "bullets", items: [...currentLooseBullets] })
      currentLooseBullets = []
    }
  }

  function flushSection() {
    if (currentSection) {
      sections.push(currentSection)
      currentSection = null
    }
  }

  for (const rawLine of normalizedLines) {
    if (!rawLine) {
      flushLooseBullets()
      continue
    }

    // Markdown headings: #, ##, ###
    const headingMatch = rawLine.match(/^(#{1,3})\s+(.+)$/)
    if (headingMatch) {
      flushLooseBullets()
      flushSection()
      looseBlocks.push({
        type: "heading",
        level: headingMatch[1].length as 1 | 2 | 3,
        text: headingMatch[2].trim(),
      })
      continue
    }

    const cleanForMatch = rawLine.replace(/^\s*(?:[1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟]\s*)/, "")
    const numberedMatch =
      rawLine.match(/^(\d+)[.)]\s+(.+)$/) ||
      cleanForMatch.match(/^(\d+)[.)]\s+(.+)$/)

    const isBullet = /^[-•*]\s+/.test(rawLine)

    if (numberedMatch) {
      flushLooseBullets()
      flushSection()
      const num = numberedMatch[1]
      const rest = numberedMatch[2].trim()
      const dashOrColonSplit = rest.split(/\s+[–—-]\s+/)
      const headingText =
        dashOrColonSplit.length > 1 && dashOrColonSplit[0].length <= 65
          ? `${dashOrColonSplit[0]} — ${dashOrColonSplit.slice(1).join(" - ")}`
          : rest

      currentSection = {
        type: "section",
        number: num,
        title: headingText,
        bullets: [],
        paragraphs: [],
      }
    } else if (isBullet) {
      const bulletText = rawLine.replace(/^[-•*]\s+/, "").trim()
      if (currentSection) {
        currentSection.bullets.push(bulletText)
      } else {
        currentLooseBullets.push(bulletText)
      }
    } else {
      flushLooseBullets()
      if (currentSection) {
        currentSection.paragraphs.push(rawLine)
      } else {
        looseBlocks.push({ type: "paragraph", text: rawLine })
      }
    }
  }

  flushLooseBullets()
  flushSection()

  // Heading classes per level — clear size differences
  const headingClass = (level: 1 | 2 | 3) => {
    if (level === 1) return "text-xl font-bold tracking-tight text-slate-900 dark:text-white"
    if (level === 2) return "text-[17px] font-bold tracking-tight text-slate-900 dark:text-white"
    return "text-[15.5px] font-semibold text-slate-800 dark:text-slate-100"
  }

  return (
    <div className="space-y-3.5 text-[15px] leading-relaxed text-slate-800 dark:text-slate-200">
      {looseBlocks.map((block, idx) => {
        if (block.type === "heading") {
          return (
            <h3 key={`h-${idx}`} className={`pt-1 ${headingClass(block.level)}`}>
              {renderInlineFormatting(block.text)}
            </h3>
          )
        }
        if (block.type === "paragraph") {
          return (
            <p key={`p-${idx}`} className="leading-relaxed">
              {renderInlineFormatting(block.text)}
            </p>
          )
        }
        return (
          <ul key={`ul-${idx}`} className="list-disc space-y-1.5 pl-5 leading-relaxed">
            {block.items.map((item, bIdx) => (
              <li key={`li-${bIdx}`} className="pl-1">
                {renderInlineFormatting(item)}
              </li>
            ))}
          </ul>
        )
      })}

      {sections.map((sec, sIdx) => (
        <div key={`sec-${sIdx}`} className="space-y-2 pt-1">
          <h3 className="text-[17px] font-bold leading-snug text-slate-900 dark:text-white">
            {sec.number}. {renderInlineFormatting(sec.title)}
          </h3>

          {sec.paragraphs.map((pText, pIdx) => (
            <p key={`sp-${pIdx}`} className="pl-4 leading-relaxed text-slate-700 dark:text-slate-300">
              {renderInlineFormatting(pText)}
            </p>
          ))}

          {sec.bullets.length > 0 && (
            <ul className="list-disc space-y-1.5 pl-9 leading-relaxed text-slate-700 dark:text-slate-300">
              {sec.bullets.map((bText, bIdx) => (
                <li key={`sb-${bIdx}`} className="pl-1">
                  {renderInlineFormatting(bText)}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// LISTING HELPERS
// ---------------------------------------------------------------------------
function getListingThumbnail(listing: Listing): string | null {
  if (Array.isArray(listing.listing_images) && listing.listing_images.length > 0) {
    const primary = listing.listing_images.find((img) => img.is_primary) || listing.listing_images[0]
    if (primary?.url) return primary.url
    if (primary?.image_url) return primary.image_url
  }
  return listing.image_url || null
}

function formatPrice(price: number | null, currency: string) {
  if (price === null) return "Saba igiciro"
  return `${new Intl.NumberFormat("en-RW").format(price)} ${currency}`
}

// ---------------------------------------------------------------------------
// MARQUEE
// ---------------------------------------------------------------------------
function SlowListingMarquee({
  items,
  label = "Amatangazo agezweho",
}: {
  items: Listing[]
  label?: string
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const validItems = useMemo(() => items.filter((item) => Boolean(item.title)), [items])

  useEffect(() => {
    setActiveIndex(0)
  }, [validItems.length])

  useEffect(() => {
    if (validItems.length <= 1 || paused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % validItems.length)
    }, 4800)
    return () => window.clearInterval(timer)
  }, [validItems.length, paused])

  if (validItems.length === 0) return null

  const current = validItems[activeIndex]
  const area = current.location?.district || current.location?.province || "Rwanda"

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-2xs dark:border-[#242934] dark:bg-[#161A22]"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#4AB39E]" />
        <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-slate-600 dark:bg-[#242934] dark:text-slate-300">
          {label}
        </span>
        <Link
          key={current.id}
          to={`/listing/${current.id}`}
          className="animate-slow-listing truncate text-[13px] font-medium text-slate-800 transition-colors hover:text-[#D96B52] dark:text-slate-100 dark:hover:text-[#E28672]"
        >
          {current.title}
        </Link>
      </div>

      <div className="flex shrink-0 items-center gap-2 text-[11.5px]">
        <span className="hidden text-slate-400 sm:inline">{area}</span>
        <span className="rounded-md bg-[#D96B52]/12 px-2 py-0.5 font-semibold text-[#B9523B] dark:text-[#E28672]">
          {formatPrice(current.price, current.currency)}
        </span>
        {validItems.length > 1 && (
          <span className="text-[10.5px] text-slate-400">
            {activeIndex + 1}/{validItems.length}
          </span>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// TEXT HELPERS
// ---------------------------------------------------------------------------
function looksLikeEnglish(text: string): boolean {
  const lower = text.toLowerCase()
  const englishHits = [
    "what", "which", "show", "list", "listings", "available", "now",
    "need", "want", "looking for", "car", "house", "land", "phone",
    "laptop", "printer", "price",
  ]
  return englishHits.some((w) => new RegExp(`\\b${w}\\b`, "i").test(lower))
}

function isBrowseAllListingsQuery(text: string): boolean {
  const q = text.toLowerCase().trim()
  const patterns = [
    /\b(ni ibihe|ibihe bicuruzwa|ibintu biri|ibiri ku isoko|mufite iki|mufite ibihe|ibihari ubu|amatangazo ahari)\b/i,
    /\b(what listings|what items|what do you have|show all|all listings|available now|what is available)\b/i,
    /^(mufite iki\??|ibihari\??|all\??|byose\??)$/i,
  ]
  return patterns.some((p) => p.test(q))
}

function extractSearchKeywords(text: string): string {
  const words = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w))
  return words.slice(0, 4).join(" ")
}

// ---------------------------------------------------------------------------
// ERROR PARSING
// ---------------------------------------------------------------------------
type AiErrorInfo = {
  status: number | null
  isRateLimit: boolean
  retryable: boolean
  retryAfterMs: number
  details: string
  errorCode?: string
}

async function parseAiError(err: unknown): Promise<AiErrorInfo> {
  const fallback: AiErrorInfo = {
    status: null,
    isRateLimit: false,
    retryable: false,
    retryAfterMs: 0,
    details: err instanceof Error ? err.message : String(err),
  }

  if (err instanceof FunctionsHttpError) {
    let payload: any = null
    try {
      payload = await err.context.json()
    } catch {
      // body wasn't JSON
    }
    const status = err.context?.status ?? null
    const serverMsg = payload?.error || payload?.message || payload?.details || ""
    const details = typeof serverMsg === "string" ? serverMsg : JSON.stringify(serverMsg)

    return {
      status,
      isRateLimit:
        status === 429 ||
        payload?.error === "rate_limited" ||
        payload?.error === "quota_exhausted",
      retryable: Boolean(payload?.retryable),
      retryAfterMs:
        typeof payload?.retry_after_ms === "number" ? payload.retry_after_ms : 0,
      details,
      errorCode: payload?.error,
    }
  }

  return fallback
}

// ---------------------------------------------------------------------------
// MAIN COMPONENT
// ---------------------------------------------------------------------------
export default function AISearch() {
  const navigate = useNavigate()
  const location = useLocation()

  const [query, setQuery] = useState("")
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([])
  const [savedConversations, setSavedConversations] = useState<ChatSession[]>([])
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [listening, setListening] = useState(false)
  const [error, setError] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)
  const [userMemory, setUserMemory] = useState("")
  const [ambientListings, setAmbientListings] = useState<Listing[]>([])

  const heroTextareaRef = useRef<HTMLTextAreaElement>(null)
  const dockedTextareaRef = useRef<HTMLTextAreaElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)
  const autosaveTimerRef = useRef<number | null>(null)
  const latestMessagesRef = useRef<ChatMessage[]>([])
  const latestActiveIdRef = useRef<string | null>(null)

  const consumedInitialQueryRef = useRef(false)
  const storageKey = `kugurisha_ai_conversations_${userId || "guest"}`

  // Keep refs in sync so the debounced autosave always sees the latest values
  useEffect(() => { latestMessagesRef.current = chatHistory }, [chatHistory])
  useEffect(() => { latestActiveIdRef.current = activeConversationId }, [activeConversationId])

  // -------------------------------------------------------------------------
  // Persistence helpers
  // -------------------------------------------------------------------------
  function persistConversations(sessions: ChatSession[]) {
    setSavedConversations(sessions)
    try {
      localStorage.setItem(storageKey, JSON.stringify(sessions.slice(0, 50)))
    } catch (e) {
      console.error("Failed to save chat history:", e)
    }
  }

  // Auto-save: called whenever messages change (debounced)
  const autosaveCurrentChat = useCallback(() => {
    const messages = latestMessagesRef.current
    if (messages.length === 0) return

    const existingId = latestActiveIdRef.current
    const firstUserMsg = messages.find((m) => m.role === "user")?.content || "Ikiganiro"
    const sessionId = existingId || `chat_${Date.now()}`

    // If this is a brand-new session, assign the id
    if (!existingId) {
      setActiveConversationId(sessionId)
      latestActiveIdRef.current = sessionId
    }

    const updatedSession: ChatSession = {
      id: sessionId,
      title: firstUserMsg,
      messages,
      updatedAt: new Date().toISOString(),
    }

    setSavedConversations((prev) => {
      const filtered = prev.filter((s) => s.id !== sessionId)
      const next = [updatedSession, ...filtered]
      try {
        localStorage.setItem(storageKey, JSON.stringify(next.slice(0, 50)))
      } catch (e) {
        console.error("Failed to save chat history:", e)
      }
      return next
    })
  }, [storageKey])

  // Schedule autosave whenever chat history or active id changes
  useEffect(() => {
    if (chatHistory.length === 0) return
    if (autosaveTimerRef.current) {
      window.clearTimeout(autosaveTimerRef.current)
    }
    autosaveTimerRef.current = window.setTimeout(() => {
      autosaveCurrentChat()
    }, 350)
    return () => {
      if (autosaveTimerRef.current) {
        window.clearTimeout(autosaveTimerRef.current)
      }
    }
  }, [chatHistory, activeConversationId, autosaveCurrentChat])

  // Load saved conversations for this user
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          setSavedConversations(parsed)
        }
      } else {
        setSavedConversations([])
      }
    } catch (e) {
      console.error("Failed to load chat history:", e)
    }
  }, [storageKey])

  // Ambient catalog
  useEffect(() => {
    let active = true
    async function loadAmbientCatalog() {
      const catalog = await fetchActiveListingsCatalog(14)
      if (active && catalog.length > 0) {
        setAmbientListings(catalog)
      }
    }
    void loadAmbientCatalog()
    return () => { active = false }
  }, [])

  // User memory
  useEffect(() => {
    let active = true
    async function loadMemory() {
      const { data: authData } = await supabase.auth.getUser()
      const uid = authData?.user?.id || null
      if (!active || !uid) return
      setUserId(uid)

      const { data } = await supabase
        .from("user_ai_memory")
        .select("memory_summary")
        .eq("user_id", uid)
        .maybeSingle()

      if (active && data?.memory_summary) {
        setUserMemory(data.memory_summary)
      }
    }
    void loadMemory()
    return () => { active = false }
  }, [])

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [chatHistory, loading])

  // Textarea sizing
  function resizeTextarea(el: HTMLTextAreaElement | null, minHeight = 68) {
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.max(minHeight, Math.min(el.scrollHeight, 180))}px`
  }

  useEffect(() => {
    resizeTextarea(heroTextareaRef.current, 72)
    resizeTextarea(dockedTextareaRef.current, 44)
  }, [query, chatHistory.length])

  // Voice
  function toggleVoiceInput() {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) return

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop()
      setListening(false)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.interimResults = true
    recognition.lang = "en-US"

    recognition.onstart = () => setListening(true)
    recognition.onend = () => setListening(false)
    recognition.onerror = () => setListening(false)
    recognition.onresult = (event: any) => {
      let transcript = ""
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript
      }
      setQuery((prev) => (prev ? `${prev.trim()} ${transcript}`.trim() : transcript))
    }

    recognitionRef.current = recognition
    recognition.start()
  }

  // Latest intent from history
  function getLatestIntent(): SearchIntent {
    for (let i = chatHistory.length - 1; i >= 0; i--) {
      if (chatHistory[i].role === "assistant" && chatHistory[i].intent) {
        return chatHistory[i].intent!
      }
    }
    return EMPTY_INTENT
  }

  async function saveMemoryUpdate(note: string) {
    const cleanNote = note.trim()
    if (!cleanNote || !userId) return
    const updated = userMemory
      ? `${userMemory}; ${cleanNote}`.slice(-1000)
      : cleanNote.slice(-1000)

    setUserMemory(updated)
    await supabase.from("user_ai_memory").upsert(
      {
        user_id: userId,
        memory_summary: updated,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    )
  }

  // -------------------------------------------------------------------------
  // Supabase listing fetchers
  // -------------------------------------------------------------------------
  async function fetchActiveListingsCatalog(limit = 20): Promise<Listing[]> {
    const { data, error: directError } = await supabase
      .from("listings")
      .select(`
        id, title, description, price, currency, condition, status, listing_type,
        image_url, listing_images (url, image_url, is_primary),
        category:categories (name, slug),
        location:locations (province, district, sector)
      `)
      .eq("status", "active")
      .is("deleted_at", null)
      .order("created_at", { ascending: false })
      .limit(limit)

    if (directError) {
      console.error("Active catalog fetch error:", directError)
      return []
    }

    return ((data as any[]) || []).map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description ?? null,
      price: row.price ?? null,
      currency: row.currency || "RWF",
      condition: row.condition || "",
      status: row.status || "active",
      listing_type: row.listing_type || "",
      image_url: row.image_url || null,
      listing_images: Array.isArray(row.listing_images) ? row.listing_images : null,
      category: Array.isArray(row.category) ? row.category[0] || null : row.category || null,
      location: Array.isArray(row.location) ? row.location[0] || null : row.location || null,
    }))
  }

  async function runDirectKeywordFallback(searchText: string): Promise<Listing[]> {
    const clean = searchText.trim()
    if (!clean) return []
    const pattern = `%${clean}%`
    const { data, error: fallbackError } = await supabase
      .from("listings")
      .select(`
        id, title, description, price, currency, condition, status, listing_type,
        image_url, listing_images (url, image_url, is_primary),
        category:categories (name, slug),
        location:locations (province, district, sector)
      `)
      .eq("status", "active")
      .is("deleted_at", null)
      .or(`title.ilike.${pattern},description.ilike.${pattern}`)
      .order("created_at", { ascending: false })
      .limit(20)

    if (fallbackError) {
      console.error("Direct keyword fallback error:", fallbackError)
      return []
    }

    return ((data as any[]) || []).map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description ?? null,
      price: row.price ?? null,
      currency: row.currency || "RWF",
      condition: row.condition || "",
      status: row.status || "active",
      listing_type: row.listing_type || "",
      image_url: row.image_url || null,
      listing_images: Array.isArray(row.listing_images) ? row.listing_images : null,
      category: Array.isArray(row.category) ? row.category[0] || null : row.category || null,
      location: Array.isArray(row.location) ? row.location[0] || null : row.location || null,
    }))
  }

  async function runSupabaseQuery(intent: SearchIntent, browseAll = false): Promise<Listing[]> {
    if (browseAll) return fetchActiveListingsCatalog(24)

    const { data, error: rpcError } = await supabase.rpc("search_ai_listings", {
      p_search_text: intent.search_text || "",
      p_min_price: intent.min_price,
      p_max_price: intent.max_price,
      p_location: intent.location || "",
      p_category: intent.category || "",
      p_condition: intent.condition || "",
      p_listing_type: intent.listing_type || "",
      p_limit: 24,
    })

    if (rpcError) {
      console.error("RPC search error:", rpcError)
      if (intent.search_text) return runDirectKeywordFallback(intent.search_text)
      return []
    }

    const mapped: Listing[] = ((data as any[]) || []).map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      price: row.price,
      currency: row.currency || "RWF",
      condition: row.condition || "",
      status: row.status || "active",
      listing_type: row.listing_type || "",
      image_url: row.thumbnail_url || null,
      category: row.category_name
        ? { name: row.category_name, slug: row.category_slug || "" }
        : null,
      location:
        row.province || row.district || row.sector
          ? {
              province: row.province || "",
              district: row.district || null,
              sector: row.sector || null,
            }
          : null,
    }))

    if (mapped.length === 0 && intent.search_text) {
      return runDirectKeywordFallback(intent.search_text)
    }
    return mapped
  }

  function summarizeListingsForAi(listings: Listing[]) {
    return listings.slice(0, 12).map((item) => ({
      id: item.id,
      title: item.title,
      price: item.price,
      currency: item.currency,
      category: item.category?.name || "",
      location: item.location?.district || item.location?.province || "",
      listing_type: item.listing_type || "",
    }))
  }

  function buildLocalFallbackReply(
    userQuery: string,
    results: Listing[],
    browseAll: boolean
  ): string {
    const en = looksLikeEnglish(userQuery)

    if (results.length > 0) {
      if (browseAll) {
        return en
          ? `Here are the active listings currently available on KUGURISHA.COM (${results.length} shown). Tap any item to view details.`
          : `Dore ibicuruzwa n'amatangazo bikiri ku isoko rya KUGURISHA.COM ubu (${results.length} byagaragaye). Kanda ku kintu ushaka urebe ibisobanuro byacyo.`
      }
      return en
        ? `I checked KUGURISHA.COM and found ${results.length} matching listing${results.length === 1 ? "" : "s"} below.`
        : `Narebye kuri KUGURISHA.COM mbona ${results.length} bihuye n'ibyo ushaka nk'uko bigaragara hepfo.`
    }

    if (en) {
      return (
        `Right now, we don't have an active listing matching "${userQuery}" on KUGURISHA.COM — so we won't pretend it's in stock. ` +
        `New listings are added regularly, so please check back often, browse the categories, or post what you need on Isoko ry'Ibyifuzo so sellers can reach you.`
      )
    }

    return (
      `Kuri ubu nta tangazo rihuye neza na "${userQuery}" riri kuri KUGURISHA.COM — ntabwo tuguhimbira ko rihari. ` +
      `Amashya ajya ageraho buri gihe, rero garuka usure KUGURISHA.COM kenshi, reba ibyiciro byacu, cyangwa uvuge icyo ushaka kuri Isoko ry'Ibyifuzo kugira ngo ababifite bakwandikire.`
    )
  }

  async function invokeAssistant(
    cleanQuery: string,
    historyOverride: ChatMessage[],
    preloadedListings: Listing[],
    browseAll: boolean
  ): Promise<any> {
    const { data, error: fnError } = await supabase.functions.invoke("ai-assistant", {
      body: {
        query: cleanQuery,
        history: historyOverride.slice(-10).map((m) => ({
          role: m.role,
          content: m.content,
        })),
        lastIntent: getLatestIntent(),
        userMemory,
        browseAll,
        databaseListingsCount: preloadedListings.length,
        matchedListings: summarizeListingsForAi(preloadedListings),
      },
    })

    if (fnError) throw fnError
    if (!data) throw new Error("Empty response from AI function")
    if (data.success === false) {
      const e = new Error(data.message || "AI function returned failure")
      ;(e as any).__payload = data
      throw e
    }
    return data
  }

  // -------------------------------------------------------------------------
  // Send message
  // -------------------------------------------------------------------------
  async function sendMessage(customQuery?: string) {
    const cleanQuery = (customQuery ?? query).trim()
    if (!cleanQuery || loading) return

    setQuery("")
    setError("")
    setLoading(true)
    setSidebarOpen(false)

    if (heroTextareaRef.current) heroTextareaRef.current.style.height = "72px"
    if (dockedTextareaRef.current) dockedTextareaRef.current.style.height = "44px"

    const userMsg: ChatMessage = { role: "user", content: cleanQuery }
    const nextHistory = [...chatHistory, userMsg]
    setChatHistory(nextHistory)

    const browseAll = isBrowseAllListingsQuery(cleanQuery)
    const extractedKeywords = browseAll ? "" : extractSearchKeywords(cleanQuery)
    const initialIntent: SearchIntent = {
      ...EMPTY_INTENT,
      search_text: extractedKeywords,
    }

    let initialListings: Listing[] = []
    if (browseAll) {
      initialListings = await fetchActiveListingsCatalog(24)
    } else if (extractedKeywords) {
      initialListings = await runSupabaseQuery(initialIntent, false)
    }

    try {
      const data = await invokeAssistant(cleanQuery, chatHistory, initialListings, browseAll)

      const rawAiMessage = typeof data.message === "string" ? data.message.trim() : ""
      const intent: SearchIntent = { ...EMPTY_INTENT, ...(data.intent || {}) }
      const sources: WebSource[] = Array.isArray(data.sources) ? data.sources : []
      const searchSuggestionsHtml: string = data.search_suggestions_html || ""

      if (typeof data.memory_update === "string" && data.memory_update.trim()) {
        void saveMemoryUpdate(data.memory_update)
      }

      const finalBrowseAll =
        browseAll ||
        (!intent.search_text && !intent.category && !intent.location && isBrowseAllListingsQuery(cleanQuery))

      const hasMarketplaceIntent = Boolean(
        finalBrowseAll ||
          intent.search_text ||
          intent.location ||
          intent.category ||
          intent.min_price !== null ||
          intent.max_price !== null
      )

      let results: Listing[] | undefined = undefined
      if (hasMarketplaceIntent) {
        const queried = await runSupabaseQuery(intent, finalBrowseAll)
        results = queried.length > 0 ? queried : initialListings
      }

      const safeMessage =
        rawAiMessage || buildLocalFallbackReply(cleanQuery, results || [], finalBrowseAll)

      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: safeMessage,
          intent: hasMarketplaceIntent ? intent : undefined,
          results,
          sources,
          searchSuggestionsHtml,
        },
      ])
    } catch (err) {
      console.error("AI error, using database-grounded fallback:", err)
      await parseAiError(err)

      const fallbackResults =
        initialListings.length > 0
          ? initialListings
          : browseAll
          ? await fetchActiveListingsCatalog(24)
          : extractedKeywords
          ? await runSupabaseQuery(initialIntent, false)
          : []

      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: buildLocalFallbackReply(cleanQuery, fallbackResults, browseAll),
          results: fallbackResults.length > 0 ? fallbackResults : undefined,
          intent: fallbackResults.length > 0 ? initialIntent : undefined,
        },
      ])
      setError("")
    } finally {
      setLoading(false)
    }
  }

  // Initial query from route state
  useEffect(() => {
    const state = location.state as { initialQuery?: string } | null
    const initialQuery = state?.initialQuery?.trim()
    if (!initialQuery || consumedInitialQueryRef.current) return

    consumedInitialQueryRef.current = true
    navigate(location.pathname, { replace: true, state: {} })

    const t = setTimeout(() => {
      void sendMessage(initialQuery)
    }, 0)

    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state])

  function handleComposerKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      void sendMessage()
    }
  }

  // -------------------------------------------------------------------------
  // Chat session actions
  // -------------------------------------------------------------------------
  function resetChat() {
    // The active conversation is already saved by autosave.
    // If the user typed something but hasn't sent, just clear that.
    setActiveConversationId(null)
    latestActiveIdRef.current = null
    setQuery("")
    setChatHistory([])
    setError("")
    setSidebarOpen(false)
    setTimeout(() => heroTextareaRef.current?.focus(), 0)
  }

  function openConversation(session: ChatSession) {
    if (session.id === activeConversationId) {
      setSidebarOpen(false)
      return
    }
    setActiveConversationId(session.id)
    latestActiveIdRef.current = session.id
    setChatHistory(session.messages)
    setQuery("")
    setError("")
    setSidebarOpen(false)
  }

  function deleteSavedConversation(sessionId: string) {
    const updated = savedConversations.filter((s) => s.id !== sessionId)
    persistConversations(updated)

    if (activeConversationId === sessionId) {
      setActiveConversationId(null)
      latestActiveIdRef.current = null
      setChatHistory([])
      setError("")
    }
  }

  const starters = [
    { label: "Ibihari ubu ku isoko", prompt: "Ni ibihe bicuruzwa mufite ubu?" },
    { label: "Inzu yo gukodesha Kigali", prompt: "Ndashaka inzu yo gukodesha mu Kigali" },
    { label: "Laptop munsi ya 500k", prompt: "Laptop nziza munsi ya 500k" },
    { label: "Inama zo kugura telefone", prompt: "Inama z'uko nagura telefone ntateshejwe umutwe" },
  ]

  const isInitialState = chatHistory.length === 0 && !loading

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F4F5F7] text-slate-900 dark:bg-[#0B0D11] dark:text-slate-100 font-sans antialiased">
      <style>{`
        .kug-ai-rim {
          padding: 1.5px;
          background: linear-gradient(
            95deg,
            rgba(74, 179, 158, 0.56) 0%,
            rgba(116, 158, 198, 0.48) 36%,
            rgba(217, 107, 82, 0.56) 72%,
            rgba(224, 146, 108, 0.58) 100%
          );
          box-shadow: 0 12px 30px -14px rgba(217, 107, 82, 0.16);
        }
        @keyframes slowListingDrift {
          0% { opacity: 0; transform: translateY(6px); }
          14% { opacity: 1; transform: translateY(0); }
          86% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-6px); }
        }
        .animate-slow-listing {
          animation: slowListingDrift 4.8s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-slow-listing { animation: none !important; }
        }
      `}</style>

      {/* Sidebar History */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200/90 bg-[#FAFBFD] transition-transform duration-200 dark:border-[#242934] dark:bg-[#10131A] lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200/70 px-5 dark:border-[#242934]">
          <Link
            to="/"
            className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-white"
          >
            <span>Kugurisha AI</span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-[#171B24] lg:hidden"
          >
            <Icon.ArrowLeft className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4">
          <button
            type="button"
            onClick={resetChat}
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D96B52] px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(180,82,60,0.40)] transition duration-150 hover:bg-[#C65B43] active:scale-[0.98]"
          >
            <Icon.NewChatBubble className="h-4 w-4 text-white" />
            <span>Ikiganiro gishya</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-4">
          {savedConversations.length > 0 ? (
            <>
              <div className="mb-2 px-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">
                Ibiganiro byabitswe
              </div>
              <div className="space-y-1">
                {savedConversations.map((session) => {
                  const isActive = session.id === activeConversationId
                  return (
                    <div
                      key={session.id}
                      className={`group flex items-center justify-between rounded-xl px-3 py-2.5 transition duration-150 ${
                        isActive
                          ? "bg-[#D96B52]/12 text-[#B9523B] dark:bg-[#D96B52]/20 dark:text-[#E28672]"
                          : "hover:bg-slate-100/90 dark:hover:bg-[#171B24]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => openConversation(session)}
                        className={`flex flex-1 items-center gap-2.5 truncate text-left text-sm ${
                          isActive
                            ? "font-semibold text-[#B9523B] dark:text-[#E28672]"
                            : "text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        <Icon.History
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isActive ? "text-[#D96B52]" : "text-slate-400"
                          }`}
                        />
                        <span className="truncate">{session.title}</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteSavedConversation(session.id)
                        }}
                        className="rounded-lg p-1 text-slate-400 opacity-0 transition hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 dark:hover:bg-red-500/10"
                        title="Siba"
                      >
                        <Icon.Trash className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-xs leading-relaxed text-slate-400 dark:border-[#242934] dark:text-slate-500">
              Ibiganiro byawe bizajya bibikwa hano iyo utangiye kuvugana.
            </div>
          )}
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Workspace */}
      <main className="relative flex flex-1 flex-col overflow-hidden bg-[#F4F5F7] dark:bg-[#0B0D11]">
        {/* Scrollable Content */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
          <div className="mx-auto w-full max-w-3xl">
            {isInitialState && (
              <div className="flex min-h-[68vh] flex-col items-center justify-center">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#4AB39E]/30 bg-[#4AB39E]/10 px-3.5 py-1 text-xs font-semibold text-[#2E8F7C] dark:text-[#66C7B3]">
                  <Icon.Spark className="h-3.5 w-3.5" />
                  <span>Ubufasha bwihuse ku isoko</span>
                </div>
                <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[34px]">
                  Twaganira iki uyu munsi?
                </h1>
                <p className="mt-2.5 max-w-lg text-center text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  Shakisha ibicuruzwa, ugereranye ibiciro, cyangwa ubaze ikibazo mu rurimi wifuza.
                </p>

                {/* Hero Composer */}
                <div className="kug-ai-rim group relative mt-8 w-full rounded-[24px]">
                  <div className="relative rounded-[22.5px] bg-white px-5 pb-3.5 pt-4 dark:bg-[#161A22]">
                    <textarea
                      ref={heroTextareaRef}
                      rows={2}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={handleComposerKeyDown}
                      placeholder="Ndashaka Telephone nziza kuri make..."
                      style={{ outline: "none", boxShadow: "none" }}
                      className="max-h-44 min-h-[72px] w-full resize-none border-0 bg-transparent text-[15px] leading-relaxed text-slate-900 outline-none ring-0 placeholder:text-slate-400 dark:text-white"
                    />

                    <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-100 pt-2.5 dark:border-[#242934]">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <Icon.Languages className="h-4 w-4 text-[#3B708B] dark:text-[#7BB1CC]" />
                        <span>Andika mu Kinyarwanda cyangwa Icyongereza</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={toggleVoiceInput}
                          title={listening ? "Hagarika kuvuga" : "Vuga ubutumwa"}
                          aria-label="Vuga ubutumwa"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                            listening
                              ? "border-[#D96B52] bg-[#D96B52]/12 text-[#D96B52]"
                              : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[#D96B52]/40 hover:bg-white hover:text-[#D96B52] dark:border-[#242934] dark:bg-[#0F1218] dark:text-slate-300"
                          }`}
                        >
                          <Icon.Mic className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => void sendMessage()}
                          disabled={!query.trim() || loading}
                          aria-label="Ohereza"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D96B52] text-white shadow-xs transition hover:bg-[#C65B43] disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-[#242934] dark:disabled:text-slate-600"
                        >
                          <Icon.ArrowUp className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {ambientListings.length > 0 && (
                  <div className="mt-5 w-full">
                    <SlowListingMarquee items={ambientListings} />
                  </div>
                )}

                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {starters.map((item) => (
                    <button
                      key={item.prompt}
                      type="button"
                      onClick={() => void sendMessage(item.prompt)}
                      className="rounded-full border border-slate-200/90 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 shadow-2xs transition hover:border-[#D96B52]/50 hover:text-[#B9523B] dark:border-[#242934] dark:bg-[#161A22] dark:text-slate-300 dark:hover:text-[#E28672]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Thread */}
            {chatHistory.map((msg, idx) => (
              <div key={idx} className="mb-6">
                {msg.role === "user" ? (
                  <div className="flex justify-end">
                    <div className="max-w-[82%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-[#3B708B] px-5 py-2.5 text-[15px] leading-relaxed text-white shadow-xs">
                      {msg.content}
                    </div>
                  </div>
                ) : (
                  <div className="min-w-0 flex-1 space-y-4">
                    {msg.content && (
                      <div className="max-w-[94%] rounded-2xl rounded-tl-sm border border-slate-200/90 bg-white px-5 py-4 shadow-2xs dark:border-[#242934] dark:bg-[#161A22]">
                        <FormattedAIMessage content={msg.content} />
                      </div>
                    )}

                    {msg.results && msg.results.length > 0 && (
                      <>
                        {msg.results.length > 1 && (
                          <SlowListingMarquee items={msg.results} label="Ibyabonetse" />
                        )}

                        <div className="grid gap-3.5 sm:grid-cols-2">
                          {msg.results.map((listing) => {
                            const thumb = getListingThumbnail(listing)
                            return (
                              <Link
                                key={listing.id}
                                to={`/listing/${listing.id}`}
                                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-[#D96B52]/60 hover:shadow-md dark:border-[#242934] dark:bg-[#161A22]"
                              >
                                <div className="relative flex h-36 items-center justify-center overflow-hidden bg-slate-100 dark:bg-[#0F1218]">
                                  {thumb ? (
                                    <img
                                      src={thumb}
                                      alt={listing.title}
                                      loading="lazy"
                                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                  ) : (
                                    <Icon.Image className="h-7 w-7 text-slate-400" />
                                  )}
                                  {listing.category?.name && (
                                    <span className="absolute left-2.5 top-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
                                      {listing.category.name}
                                    </span>
                                  )}
                                </div>
                                <div className="flex flex-1 flex-col p-3.5">
                                  <h3 className="line-clamp-2 text-sm font-semibold text-slate-900 transition-colors group-hover:text-[#D96B52] dark:text-white dark:group-hover:text-[#E28672]">
                                    {listing.title}
                                  </h3>
                                  <p className="mt-1.5 text-sm font-bold text-[#D96B52] dark:text-[#E28672]">
                                    {formatPrice(listing.price, listing.currency)}
                                  </p>
                                  <div className="mt-auto flex items-center gap-1 pt-2.5 text-xs text-slate-500 dark:text-slate-400">
                                    <Icon.Pin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                                    <span className="truncate">
                                      {listing.location?.district || listing.location?.province || "Rwanda"}
                                    </span>
                                  </div>
                                </div>
                              </Link>
                            )
                          })}
                        </div>
                      </>
                    )}

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {msg.sources.slice(0, 4).map((src, sIdx) => (
                          <a
                            key={sIdx}
                            href={src.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-[#3B708B] transition hover:border-[#3B708B]/50 hover:bg-[#3B708B]/5 dark:border-[#242934] dark:bg-[#161A22] dark:text-[#7BB1CC]"
                          >
                            <Icon.Globe className="h-3 w-3" />
                            <span className="max-w-[180px] truncate">{src.title}</span>
                          </a>
                        ))}
                      </div>
                    )}

                    {msg.searchSuggestionsHtml && (
                      <div
                        className="pt-1 text-xs"
                        dangerouslySetInnerHTML={{ __html: msg.searchSuggestionsHtml }}
                      />
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Loading Indicator */}
            {loading && (
              <div className="mb-6 flex items-center">
                <div className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-2xs dark:border-[#242934] dark:bg-[#161A22]">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#D96B52] [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#3B708B] [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#4AB39E]" />
                </div>
              </div>
            )}

            {error && (
              <div className="mt-3 whitespace-pre-wrap rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Docked Bottom Composer */}
        {!isInitialState && (
          <div className="shrink-0 bg-gradient-to-t from-[#F4F5F7] via-[#F4F5F7]/95 to-transparent px-4 pb-4 pt-2 dark:from-[#0B0D11] dark:via-[#0B0D11]/95 sm:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="kug-ai-rim group relative rounded-[22px]">
                <div className="relative rounded-[20.5px] bg-white px-4 pb-2.5 pt-3 dark:bg-[#161A22]">
                  <textarea
                    ref={dockedTextareaRef}
                    rows={1}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleComposerKeyDown}
                    placeholder="Andika ubutumwa bwawe..."
                    style={{ outline: "none", boxShadow: "none" }}
                    className="max-h-40 min-h-[44px] w-full resize-none border-0 bg-transparent px-1 text-[15px] leading-relaxed text-slate-900 outline-none ring-0 placeholder:text-slate-400 dark:text-white"
                  />

                  <div className="mt-1.5 flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={resetChat}
                      title="Tangira ikiganiro gishya"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#3B708B] px-4 py-1.5 text-xs font-medium text-white shadow-2xs transition hover:bg-[#2F5C73]"
                    >
                      <Icon.NewChatBubble className="h-4 w-4 text-white" />
                      <span>Ikiganiro gishya</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void sendMessage()}
                        disabled={!query.trim() || loading}
                        aria-label="Ohereza"
                        style={{ outline: "none", boxShadow: "none" }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D96B52] text-white transition hover:bg-[#C65B43] disabled:bg-slate-200/90 disabled:text-slate-400 dark:disabled:bg-[#242934] dark:disabled:text-slate-600"
                      >
                        <Icon.ArrowUp className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}