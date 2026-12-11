import { useEffect, useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { supabase } from "../services/supabase"

type Conversation = {
  id: string
  listing_id: string
  buyer_id: string
  seller_id: string
  updated_at: string
  listing?: { title: string; price: number | null; currency: string | null } | null
}

type Message = {
  id: string
  conversation_id: string
  sender_id: string
  message: string
  is_read: boolean
  created_at: string
}

type Profile = {
  id: string
  full_name: string | null
  avatar_url: string | null
}

type ConversationPreview = {
  conversation: Conversation
  otherUser: Profile | null
  lastMessage: Message | null
  unreadCount: number
}

/* ──────────────────────────────────────────────────────────────────────────
   ICONS
   ────────────────────────────────────────────────────────────────────────── */
type IconProps = { className?: string }
const Icon = {
  Search: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  ArrowLeft: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
  ),
  Chat: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
    </svg>
  ),
  Close: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
}

/* ──────────────────────────────────────────────────────────────────────────
   HELPERS
   ────────────────────────────────────────────────────────────────────────── */
function formatRelative(date: string) {
  const d = new Date(date)
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  
  if (diff < 60_000) return "Ubu"
  if (diff < 3600_000) return `${Math.floor(diff / 60_000)}m`
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString("rw-RW", { hour: "2-digit", minute: "2-digit" })
  }
  return d.toLocaleDateString("rw-RW", { month: "short", day: "numeric" })
}

function getInitials(name?: string | null) {
  if (!name) return "?"
  return name.charAt(0).toUpperCase()
}

/* ──────────────────────────────────────────────────────────────────────────
   COMPONENT
   ────────────────────────────────────────────────────────────────────────── */
export default function MessagesInbox() {
  const navigate = useNavigate()
  const [userId, setUserId] = useState<string | null>(null)
  const [conversations, setConversations] = useState<ConversationPreview[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        setLoading(true)
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) { navigate("/login"); return }
        if (mounted) setUserId(user.id)

        const { data: convData, error: convErr } = await supabase
          .from("conversations")
          .select(`id, listing_id, buyer_id, seller_id, updated_at, listing:listings(title, price, currency)`)
          .or(`buyer_id.eq.${user.id},seller_id.eq.${user.id}`)
          .order("updated_at", { ascending: false })

        if (convErr) throw convErr
        const rawConvs = (convData || []).map((item: any) => ({
          ...item,
          listing: Array.isArray(item.listing) ? item.listing[0] || null : item.listing || null,
        })) as Conversation[]

        if (rawConvs.length === 0) {
          if (mounted) { setConversations([]); setLoading(false) }
          return
        }

        const convIds = rawConvs.map(c => c.id)
        const otherIds = Array.from(new Set(rawConvs.map(c => c.buyer_id === user.id ? c.seller_id : c.buyer_id)))

        const [messagesRes, profilesRes] = await Promise.all([
          supabase.from("messages").select("*").in("conversation_id", convIds).order("created_at", { ascending: false }),
          supabase.from("profiles").select("id, full_name, avatar_url").in("id", otherIds)
        ])

        const msgMap = new Map<string, Message[]>()
        const unreadMap = new Map<string, number>()
        ;(messagesRes.data || []).forEach((m: any) => {
          if (!msgMap.has(m.conversation_id)) msgMap.set(m.conversation_id, [])
          msgMap.get(m.conversation_id)!.push(m)
          if (m.sender_id !== user.id && !m.is_read) {
            unreadMap.set(m.conversation_id, (unreadMap.get(m.conversation_id) || 0) + 1)
          }
        })

        const profMap = new Map((profilesRes.data || []).map(p => [p.id, p]))

        const previews: ConversationPreview[] = rawConvs.map(c => {
          const otherId = c.buyer_id === user.id ? c.seller_id : c.buyer_id
          const msgs = msgMap.get(c.id) || []
          return {
            conversation: c,
            otherUser: profMap.get(otherId) || null,
            lastMessage: msgs[0] || null,
            unreadCount: unreadMap.get(c.id) || 0,
          }
        })

        if (mounted) setConversations(previews)
      } catch (err) {
        console.error(err)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [navigate])

  const filtered = useMemo(() => {
    if (!userId) return []
    if (!search.trim()) return conversations
    const q = search.toLowerCase()
    return conversations.filter(c => 
      c.otherUser?.full_name?.toLowerCase().includes(q) ||
      c.lastMessage?.message.toLowerCase().includes(q) ||
      c.conversation.listing?.title.toLowerCase().includes(q)
    )
  }, [conversations, search, userId])

  return (
    <main className="min-h-screen bg-[#f7faff] dark:bg-slate-950">
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10">
              <Icon.ArrowLeft className="w-4 h-4" />
            </Link>
            <h1 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
              Ubutumwa
            </h1>
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="mx-auto max-w-3xl px-4 pt-4 sm:px-6">
        <div className="relative">
          <Icon.Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Shakisha muntu cyangwa ikintu..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm font-medium text-slate-900 outline-none transition focus:border-[#3B708B] focus:ring-4 focus:ring-[#3B708B]/10 dark:border-white/10 dark:bg-slate-900 dark:text-white"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-slate-200 text-slate-500 hover:bg-slate-300 dark:bg-white/10 dark:text-slate-400">
              <Icon.Close className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Conversation List */}
      <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
        {loading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center gap-3 rounded-2xl bg-white p-4 dark:bg-slate-900">
                <div className="h-12 w-12 animate-pulse rounded-full bg-slate-200 dark:bg-white/10" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/3 animate-pulse rounded bg-slate-200 dark:bg-white/10" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-slate-100 dark:bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#3B708B]/10 dark:bg-[#3B708B]/20">
              <Icon.Chat className="h-10 w-10 text-[#3B708B]" />
            </div>
            <h3 className="mt-4 text-lg font-black text-slate-900 dark:text-white">Nta butumwa ufite</h3>
            <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">
              Iyo wandikiye umugurisha cyangwa umuguzi, ibiganiro bizagaragara hano.
            </p>
            <Link
              to="/"
              className="mt-6 rounded-full bg-[#3B708B] px-6 py-2.5 text-sm font-black text-white transition hover:bg-[#2A5266]"
            >
              Reba ibicuruzwa
            </Link>
          </div>
        ) : (
          <div className="space-y-1">
            {filtered.map((preview) => {
              const otherName = preview.otherUser?.full_name || "Umukoresha"
              const isUnread = preview.unreadCount > 0
              
              return (
                <Link
                  key={preview.conversation.id}
                  to={`/messages/${preview.conversation.id}`}
                  className="flex items-center gap-3 rounded-2xl px-3 py-3 transition hover:bg-slate-50 dark:hover:bg-white/5"
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    {preview.otherUser?.avatar_url ? (
                      <img
                        src={preview.otherUser.avatar_url}
                        alt=""
                        className="h-14 w-14 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#3B708B] to-[#2A5266] text-lg font-black text-white">
                        {getInitials(otherName)}
                      </div>
                    )}
                    {isUnread && (
                      <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#3B708B] px-1 text-[10px] font-black text-white ring-2 ring-white dark:ring-slate-950">
                        {preview.unreadCount}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`truncate text-[15px] ${isUnread ? "font-black text-slate-900 dark:text-white" : "font-semibold text-slate-700 dark:text-slate-200"}`}>
                        {otherName}
                      </p>
                      <span className={`shrink-0 text-xs ${isUnread ? "font-black text-[#3B708B]" : "font-medium text-slate-400"}`}>
                        {preview.lastMessage ? formatRelative(preview.lastMessage.created_at) : ""}
                      </span>
                    </div>
                    <p className={`mt-0.5 truncate text-sm ${isUnread ? "font-bold text-slate-700 dark:text-slate-200" : "font-normal text-slate-500 dark:text-slate-400"}`}>
                      {preview.lastMessage?.message || "Nta butumwa buhari"}
                    </p>
                    {preview.conversation.listing && (
                      <p className="mt-1 truncate text-[11px] font-medium text-[#3B708B] dark:text-[#4A8CAE]">
                        {preview.conversation.listing.title}
                      </p>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}