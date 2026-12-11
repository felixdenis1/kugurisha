import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { supabase } from "../services/supabase"

type Conversation = {
  id: string
  listing_id: string
  buyer_id: string
  seller_id: string
  created_at: string
  updated_at: string
}

type Listing = {
  id: string
  title: string
  price: number | null
  currency: string | null
  status: string | null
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
  listing: Listing | null
  otherUser: Profile | null
  lastMessage: Message | null
  unreadCount: number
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
  Send: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
  ),
  Chat: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
    </svg>
  ),
  Check: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  ),
  CheckDouble: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M4.5 12.75l4 4L16 9.25M12 16.75l2 2 8.5-9.5" />
    </svg>
  ),
  More: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  ),
  Alert: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
    </svg>
  ),
  Tag: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
    </svg>
  ),
}

export default function Messages() {
  const { conversationId } = useParams()
  const navigate = useNavigate()

  const [userId, setUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  
  // Sidebar data
  const [conversations, setConversations] = useState<ConversationPreview[]>([])
  
  // Active chat data
  const [conversation, setConversation] = useState<Conversation | null>(null)
  const [otherUser, setOtherUser] = useState<Profile | null>(null)
  const [listing, setListing] = useState<Listing | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [sending, setSending] = useState(false)
  const [isOtherOnline, setIsOtherOnline] = useState(false)

  const bottomRef = useRef<HTMLDivElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null)

  // 1) Initialize: Load sidebar conversations and (if conversationId exists) load active chat
  useEffect(() => {
    if (!conversationId) {
      loadConversationsList()
    }
  }, [conversationId])

  // 2) Load active conversation when ID changes
  useEffect(() => {
    if (conversationId) {
      loadActiveConversation(conversationId)
    } else {
      setConversation(null)
      setMessages([])
      setOtherUser(null)
      setListing(null)
    }
    return () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current)
        channelRef.current = null
      }
    }
  }, [conversationId])

  // 3) Auto-scroll on new messages
  useEffect(() => {
    if (messages.length > 0 || conversationId) scrollToBottom()
  }, [messages, conversationId])

  async function loadConversationsList() {
    try {
      setLoading(true); setError("")
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { navigate("/login"); return }
      setUserId(user.id)

      const { data: convData, error: convErr } = await supabase
        .from("conversations")
        .select(`id, listing_id, buyer_id, seller_id, created_at, updated_at`)
        .or(`buyer_id.eq.${user.id},seller_id.eq.${user.id}`)
        .order("updated_at", { ascending: false })

      if (convErr) throw convErr

      const conversationsRaw = (convData || []) as Conversation[]
      if (conversationsRaw.length === 0) {
        setConversations([])
        setLoading(false)
        return
      }

      const listingIds = Array.from(new Set(conversationsRaw.map(c => c.listing_id).filter(Boolean)))
      const otherUserIds = Array.from(new Set(conversationsRaw.map(c => c.buyer_id === user.id ? c.seller_id : c.buyer_id).filter(Boolean)))
      const conversationIds = conversationsRaw.map(c => c.id)

      const [listingsRes, profilesRes, messagesRes] = await Promise.all([
        supabase.from("listings").select("id, title, price, currency, status").in("id", listingIds),
        supabase.from("profiles").select("id, full_name, avatar_url").in("id", otherUserIds),
        supabase.from("messages").select("id, conversation_id, sender_id, message, is_read, created_at").in("conversation_id", conversationIds).order("created_at", { ascending: false })
      ])

      const listingsMap = new Map((listingsRes.data || []).map(l => [l.id, l]))
      const profilesMap = new Map((profilesRes.data || []).map(p => [p.id, p]))
      
      const messagesMap = new Map<string, Message[]>()
      const unreadMap = new Map<string, number>()
      
      ;(messagesRes.data || []).forEach((m: any) => {
        if (!messagesMap.has(m.conversation_id)) messagesMap.set(m.conversation_id, [])
        messagesMap.get(m.conversation_id)!.push(m)
        
        if (m.sender_id !== user.id && !m.is_read) {
          unreadMap.set(m.conversation_id, (unreadMap.get(m.conversation_id) || 0) + 1)
        }
      })

      const previews: ConversationPreview[] = conversationsRaw.map(c => {
        const otherId = c.buyer_id === user.id ? c.seller_id : c.buyer_id
        const convMessages = messagesMap.get(c.id) || []
        return {
          conversation: c,
          listing: listingsMap.get(c.listing_id) || null,
          otherUser: profilesMap.get(otherId) || null,
          lastMessage: convMessages[0] || null,
          unreadCount: unreadMap.get(c.id) || 0,
        }
      })

      setConversations(previews)
    } catch (err) {
      console.error("Load conversations error:", err)
      setError("Habaye ikibazo mu kuzana ubutumwa.")
    } finally {
      setLoading(false)
    }
  }

  async function loadActiveConversation(id: string) {
    try {
      setLoading(true); setError("")
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { navigate("/login"); return }
      setUserId(user.id)

      const { data: convData, error: convErr } = await supabase
        .from("conversations").select(`id, listing_id, buyer_id, seller_id, created_at, updated_at`).eq("id", id).single()
      if (convErr) throw convErr

      const activeConv = convData as Conversation
      const isParticipant = activeConv.buyer_id === user.id || activeConv.seller_id === user.id
      if (!isParticipant) throw new Error("Ntibyemewe kubona ubu butumwa.")

      setConversation(activeConv)

      const otherId = activeConv.buyer_id === user.id ? activeConv.seller_id : activeConv.buyer_id

      const [otherUserRes, listingRes, messagesRes] = await Promise.all([
        supabase.from("profiles").select("id, full_name, avatar_url").eq("id", otherId).maybeSingle(),
        supabase.from("listings").select("id, title, price, currency, status").eq("id", activeConv.listing_id).maybeSingle(),
        supabase.from("messages").select("*").eq("conversation_id", id).order("created_at", { ascending: true })
      ])

      if (otherUserRes.data) setOtherUser(otherUserRes.data)
      if (listingRes.data) setListing(listingRes.data)
      
      const msgs = (messagesRes.data || []) as Message[]
      setMessages(msgs)

      // Mark unread as read
      const unreadIds = msgs.filter(m => m.sender_id !== user.id && !m.is_read).map(m => m.id)
      if (unreadIds.length > 0) {
        await supabase.from("messages").update({ is_read: true }).in("id", unreadIds)
        
        // 🆕 DISPATCH EVENT SO HEADER UPDATES
        window.dispatchEvent(new Event("messages-read"))
      }

      setupRealtimeChannel(id, user.id)
    } catch (err) {
      console.error("Load active conversation error:", err)
      setError(err instanceof Error ? err.message : "Habaye ikibazo.")
    } finally {
      setLoading(false)
    }
  }

  function setupRealtimeChannel(currentId: string, currentUserId: string) {
    if (channelRef.current) supabase.removeChannel(channelRef.current)

    const channel = supabase.channel(`chat-${currentId}`, {
      config: { presence: { key: currentUserId } }
    })

    channel
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${currentId}` }, async (payload) => {
        const incoming = payload.new as Message
        if (incoming.sender_id === currentUserId) return
        setMessages(prev => prev.some(m => m.id === incoming.id) ? prev : [...prev, incoming])
        await supabase.from("messages").update({ is_read: true }).eq("id", incoming.id)
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "messages", filter: `conversation_id=eq.${currentId}` }, (payload) => {
        const updated = payload.new as Message
        setMessages(prev => prev.map(m => m.id === updated.id ? { ...m, ...updated } : m))
      })
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState()
        const onlineUsers = Object.keys(state).filter(k => k !== currentUserId)
        setIsOtherOnline(onlineUsers.length > 0)
      })
      .on("presence", { event: "join" }, ({ key }) => { if (key !== currentUserId) setIsOtherOnline(true) })
      .on("presence", { event: "leave" }, ({ key }) => { if (key !== currentUserId) setIsOtherOnline(false) })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel.track({ userId: currentUserId, onlineAt: new Date().toISOString() })
        }
      })

    channelRef.current = channel
  }

  async function sendMessage() {
    const text = newMessage.trim()
    if (!text || !conversationId || !userId) return
    try {
      setSending(true)
      const { data, error: insertError } = await supabase
        .from("messages")
        .insert({ conversation_id: conversationId, sender_id: userId, message: text, is_read: false })
        .select().single()
      if (insertError) throw insertError
      
      if (data) {
        setMessages(prev => prev.some(m => m.id === data.id) ? prev : [...prev, data as Message])
      }
      setNewMessage("")
      if (textareaRef.current) { textareaRef.current.style.height = "auto"; textareaRef.current.focus() }
      await supabase.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", conversationId)
    } catch (err) {
      console.error("Send message error:", err)
      setError("Ubutumwa ntibwoherejwe.")
    } finally {
      setSending(false)
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void sendMessage() }
  }

  function handleTextareaChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setNewMessage(e.target.value)
    const ta = e.currentTarget
    ta.style.height = "auto"
    ta.style.height = `${Math.min(ta.scrollHeight, 140)}px`
  }

  function scrollToBottom() {
    requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }))
  }

  function formatTime(date: string) {
    return new Intl.DateTimeFormat("rw-RW", { hour: "2-digit", minute: "2-digit" }).format(new Date(date))
  }

  function formatRelative(date: string) {
    const now = new Date()
    const d = new Date(date)
    const diff = now.getTime() - d.getTime()
    if (diff < 60_000) return "Ubu"
    if (diff < 3600_000) return `${Math.floor(diff/60_000)}m`
    if (d.toDateString() === now.toDateString()) return formatTime(date)
    return d.toLocaleDateString("rw-RW", { month: "short", day: "numeric" })
  }

  function shouldShowDay(index: number) {
    if (index === 0) return true
    const current = messages[index]
    const prev = messages[index - 1]
    return new Date(current.created_at).toDateString() !== new Date(prev.created_at).toDateString()
  }

  function shouldGroupWithPrevious(index: number) {
    if (index === 0) return false
    const current = messages[index]
    const prev = messages[index - 1]
    if (current.sender_id !== prev.sender_id) return false
    const diff = new Date(current.created_at).getTime() - new Date(prev.created_at).getTime()
    return diff < 5 * 60_000
  }

  function formatDay(date: string) {
    const d = new Date(date)
    const today = new Date()
    if (d.toDateString() === today.toDateString()) return "Uyu munsi"
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1)
    if (d.toDateString() === yesterday.toDateString()) return "Ejo"
    return d.toLocaleDateString("rw-RW", { day: "numeric", month: "long" })
  }

  function getInitials(name?: string | null) {
    if (!name) return "?"
    return name.charAt(0).toUpperCase()
  }

  if (loading && !conversations.length && !conversation) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7faff] dark:bg-slate-950">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#3B708B]/20 border-t-[#3B708B]" />
          <p className="mt-4 text-sm font-bold text-slate-600 dark:text-slate-400">Turimo gufungura ubutumwa...</p>
        </div>
      </div>
    )
  }

  const showChatView = Boolean(conversationId)

  return (
    <div className="flex h-screen overflow-hidden bg-[#f7faff] dark:bg-slate-950 text-slate-900 dark:text-white">
      
      {/* SIDEBAR (CONVERSATIONS) */}
      <aside className={`flex w-full flex-col border-r border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900 lg:w-[380px] lg:shrink-0 ${showChatView ? "hidden lg:flex" : "flex"}`}>
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-5 dark:border-white/5">
          <Link to="/" className="flex items-center gap-2">
            <img src="/favicon.svg" alt="" className="h-8 w-8 object-contain" />
            <span className="text-lg font-black tracking-tight">Ubutumwa</span>
          </Link>
          <Link to="/" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 dark:bg-white/5 dark:text-slate-400 dark:hover:bg-white/10">
            <Icon.ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#3B708B]/10 dark:bg-[#3B708B]/20">
                <Icon.Chat className="h-8 w-8 text-[#3B708B]" />
              </div>
              <h3 className="mt-4 text-base font-black">Nta butumwa ufite</h3>
              <p className="mt-1 max-w-xs text-xs font-medium text-slate-500 dark:text-slate-400">
                Iyo uvugishije umuguzi cyangwa umugurisha, ubutumwa bwanyu buzagaragara hano.
              </p>
            </div>
          ) : (
            conversations.map((preview) => {
              const isActive = preview.conversation.id === conversationId
              const otherName = preview.otherUser?.full_name || "Umukoresha"
              return (
                <Link
                  key={preview.conversation.id}
                  to={`/messages/${preview.conversation.id}`}
                  className={`flex items-center gap-3 border-b border-slate-50 p-4 transition-colors dark:border-white/5 ${
                    isActive ? "bg-[#3B708B]/5 dark:bg-[#3B708B]/10" : "hover:bg-slate-50 dark:hover:bg-white/[0.02]"
                  }`}
                >
                  <div className="relative shrink-0">
                    {preview.otherUser?.avatar_url ? (
                      <img src={preview.otherUser.avatar_url} alt="" className="h-12 w-12 rounded-full object-cover" />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#3B708B] to-[#2A5266] text-base font-black text-white shadow-md">
                        {getInitials(otherName)}
                      </div>
                    )}
                    {preview.unreadCount > 0 && (
                      <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#3B708B] px-1 text-[10px] font-black text-white ring-2 ring-white dark:ring-slate-900">
                        {preview.unreadCount}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`truncate text-sm ${preview.unreadCount > 0 ? "font-black text-slate-900 dark:text-white" : "font-bold text-slate-700 dark:text-slate-300"}`}>{otherName}</p>
                      <span className={`shrink-0 text-[10px] ${preview.unreadCount > 0 ? "font-black text-[#3B708B]" : "font-semibold text-slate-400"}`}>
                        {preview.lastMessage ? formatRelative(preview.lastMessage.created_at) : ""}
                      </span>
                    </div>
                    <p className={`mt-0.5 truncate text-xs ${preview.unreadCount > 0 ? "font-bold text-slate-700 dark:text-slate-200" : "font-medium text-slate-500 dark:text-slate-400"}`}>
                      {preview.lastMessage ? preview.lastMessage.message : "Nta butumwa buhari"}
                    </p>
                    {preview.listing && (
                      <p className="mt-1 truncate text-[10px] font-semibold uppercase tracking-wider text-[#3B708B] dark:text-[#4A8CAE]">{preview.listing.title}</p>
                    )}
                  </div>
                </Link>
              )
            })
          )}
        </div>
      </aside>

      {/* MAIN CHAT AREA */}
      <main className={`flex flex-1 flex-col ${showChatView ? "flex" : "hidden lg:flex"}`}>
        {conversation && otherUser ? (
          <>
            <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 dark:border-white/10 dark:bg-slate-900 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <Link to="/messages" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10 lg:hidden">
                  <Icon.ArrowLeft className="h-5 w-5" />
                </Link>
                <div className="relative shrink-0">
                  {otherUser.avatar_url ? (
                    <img src={otherUser.avatar_url} alt="" className="h-10 w-10 rounded-full object-cover" />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#3B708B] to-[#2A5266] text-sm font-black text-white">
                      {getInitials(otherUser.full_name)}
                    </div>
                  )}
                  {isOtherOnline && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-900" />}
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-base font-black">{otherUser.full_name || "Umukoresha"}</h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span className={`h-1.5 w-1.5 rounded-full ${isOtherOnline ? "bg-emerald-500" : "bg-slate-400"}`} />
                    {isOtherOnline ? "Ari kuri interineti" : "Ntabwo ari kuri interineti"}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {listing && (
                  <Link to={`/listing/${listing.id}`} className="hidden items-center gap-1.5 rounded-full border border-[#3B708B]/20 bg-[#3B708B]/5 px-3 py-1.5 text-[11px] font-bold text-[#3B708B] transition hover:border-[#3B708B] dark:border-[#3B708B]/30 dark:bg-[#3B708B]/10 dark:text-[#4A8CAE] sm:flex">
                    <Icon.Tag className="h-3 w-3" />
                    <span className="max-w-[150px] truncate">{listing.title}</span>
                  </Link>
                )}
                <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10">
                  <Icon.More className="h-5 w-5" />
                </button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto bg-[#f7faff] px-4 py-6 dark:bg-slate-950 sm:px-6">
              {error && (
                <div className="mx-auto mb-4 flex max-w-3xl items-center gap-2 rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-2.5 text-sm font-bold text-rose-600 dark:text-rose-400">
                  <Icon.Alert className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              {messages.length === 0 ? (
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#3B708B]/10 to-[#4A8CAE]/10 dark:from-[#3B708B]/20 dark:to-[#4A8CAE]/20">
                      <Icon.Chat className="h-10 w-10 text-[#3B708B]" />
                    </div>
                    <h3 className="mt-4 text-lg font-black">Tangira ikiganiro</h3>
                    <p className="mt-1 max-w-xs text-sm font-medium text-slate-500 dark:text-slate-400">
                      Ohereza ubutumwa bwa mbere kuri {otherUser.full_name || "uyu muntu"}.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mx-auto max-w-3xl space-y-1">
                  {messages.map((msg, index) => {
                    const isMine = msg.sender_id === userId
                    const showDay = shouldShowDay(index)
                    const grouped = shouldGroupWithPrevious(index)

                    return (
                      <div key={msg.id}>
                        {showDay && (
                          <div className="my-6 flex items-center justify-center">
                            <span className="rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-500 shadow-sm dark:bg-slate-800 dark:text-slate-400">
                              {formatDay(msg.created_at)}
                            </span>
                          </div>
                        )}
                        
                        <div className={`flex ${isMine ? "justify-end" : "justify-start"} ${grouped ? "mt-1" : "mt-4"}`}>
                          <div className={`flex max-w-[80%] items-end gap-2 sm:max-w-[70%] ${isMine ? "flex-row-reverse" : "flex-row"}`}>
                            {!isMine && !grouped && (
                              <div className="shrink-0 mb-5">
                                {otherUser.avatar_url ? (
                                  <img src={otherUser.avatar_url} alt="" className="h-8 w-8 rounded-full object-cover" />
                                ) : (
                                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#3B708B] to-[#2A5266] text-[11px] font-black text-white">
                                    {getInitials(otherUser.full_name)}
                                  </div>
                                )}
                              </div>
                            )}
                            {!isMine && grouped && <div className="w-8 shrink-0" />}

                            <div className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}>
                              <div
                                className={`px-4 py-2.5 text-sm font-medium leading-relaxed shadow-sm ${
                                  isMine
                                    ? "rounded-2xl rounded-br-sm bg-gradient-to-br from-[#4A8CAE] to-[#2A5266] text-white"
                                    : "rounded-2xl rounded-bl-sm bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                                }`}
                              >
                                <p className="whitespace-pre-wrap break-words">{msg.message}</p>
                              </div>
                              <div className={`mt-1 flex items-center gap-1 text-[10px] font-semibold text-slate-400 ${isMine ? "flex-row-reverse" : "flex-row"}`}>
                                <span>{formatTime(msg.created_at)}</span>
                                {isMine && (
                                  <span className={msg.is_read ? "text-[#3B708B]" : "text-slate-400"}>
                                    {msg.is_read ? <Icon.CheckDouble className="h-3 w-3" /> : <Icon.Check className="h-3 w-3" />}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  <div ref={bottomRef} />
                </div>
              )}
            </div>

            <div className="shrink-0 border-t border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-900 sm:p-4">
              <div className="mx-auto flex max-w-3xl items-end gap-2">
                <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-1.5 transition focus-within:border-[#3B708B] focus-within:bg-white dark:border-white/10 dark:bg-white/5 dark:focus-within:bg-slate-900">
                  <textarea
                    ref={textareaRef}
                    value={newMessage}
                    onChange={handleTextareaChange}
                    onKeyDown={handleKeyDown}
                    placeholder="Andika ubutumwa..."
                    rows={1}
                    disabled={sending}
                    className="max-h-[140px] min-h-[36px] w-full resize-none bg-transparent py-1.5 text-sm font-medium outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                </div>
                <button
                  onClick={() => void sendMessage()}
                  disabled={sending || !newMessage.trim()}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#3B708B] text-white shadow-md transition hover:bg-[#2A5266] disabled:opacity-50 disabled:shadow-none"
                >
                  {sending ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  ) : (
                    <Icon.Send className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center bg-[#f7faff] text-center dark:bg-slate-950">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white shadow-sm dark:bg-slate-900">
              <Icon.Chat className="h-10 w-10 text-slate-300 dark:text-slate-600" />
            </div>
            <h2 className="mt-5 text-xl font-black">Ubutumwa bwawe</h2>
            <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              Hitamo ikiganiro ku ruhande rw'ibumoso kugira ngo utangire kuvugana.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}