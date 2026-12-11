import { useEffect, useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { supabase } from "../services/supabase"

type Notification = {
  id: string
  user_id: string
  type: string
  title: string
  body: string | null
  listing_id: string | null
  sender_id: string | null
  conversation_id: string | null
  parent_notification_id: string | null
  is_read: boolean
  created_at: string
}

type Profile = { id: string; full_name: string | null }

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
  ArrowRight: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  Bell: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
    </svg>
  ),
  Tag: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
    </svg>
  ),
  Clock: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Check: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  ),
  CheckDouble: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M4.5 12.75l4 4L16 9.25M12 16.75l2 2 8.5-9.5" />
    </svg>
  ),
  Close: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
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
  Shield: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  Reply: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
    </svg>
  ),
  Send: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
  ),
}

function Notifications() {
  const navigate = useNavigate()

  const [notifications, setNotifications] = useState<Notification[]>([])
  const [profiles, setProfiles] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [markingAll, setMarkingAll] = useState(false)
  const [selected, setSelected] = useState<Notification | null>(null)
  const [tab, setTab] = useState<"all" | "unread">("all")

  // Reply modal state
  const [replyTo, setReplyTo] = useState<Notification | null>(null)
  const [replyText, setReplyText] = useState("")
  const [sendingReply, setSendingReply] = useState(false)
  const [replyError, setReplyError] = useState("")

  useEffect(() => {
    void loadNotifications()

    const channel = supabase
      .channel("notifications-page")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notifications" },
        async (payload) => {
          const newNotification = payload.new as Notification
          const { data: { user } } = await supabase.auth.getUser()
          if (!user || newNotification.user_id !== user.id) return
          if (newNotification.type === "new_message") return

          setNotifications((current) => {
            if (current.some((item) => item.id === newNotification.id)) return current
            return [newNotification, ...current].slice(0, 50)
          })
        }
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "notifications" },
        (payload) => {
          const updated = payload.new as Notification
          setNotifications((current) => current.map((n) => (n.id === updated.id ? { ...n, ...updated } : n)))
        }
      )
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  useEffect(() => {
    const handler = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") { setSelected(null); setReplyTo(null) }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  async function loadNotifications() {
    try {
      setLoading(true); setError("")
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { navigate("/login"); return }

      const { data, error: notificationsError } = await supabase
        .from("notifications")
        .select(`id, user_id, type, title, body, listing_id, sender_id, conversation_id, parent_notification_id, is_read, created_at`)
        .eq("user_id", user.id)
        .neq("type", "new_message")
        .order("created_at", { ascending: false })
        .limit(50)

      if (notificationsError) throw notificationsError

      const notificationData = (data || []) as Notification[]
      setNotifications(notificationData)

      const senderIds = Array.from(
        new Set(notificationData.map((item) => item.sender_id).filter((id): id is string => Boolean(id)))
      )

      if (senderIds.length > 0) {
        const { data: profileData } = await supabase
          .from("profiles")
          .select("id, full_name")
          .in("id", senderIds)

        if (profileData) {
          const profileMap: Record<string, string> = {}
          ;(profileData as Profile[]).forEach((profile) => {
            profileMap[profile.id] = profile.full_name?.trim() || "Umukoresha"
          })
          setProfiles(profileMap)
        }
      }
    } catch (err) {
      console.error("Notifications error:", err)
      setError("Habaye ikibazo mu kuzana notifications.")
    } finally {
      setLoading(false)
    }
  }

  const unreadCount = useMemo(() => notifications.filter((item) => !item.is_read).length, [notifications])
  const visibleNotifications = useMemo(
    () => (tab === "unread" ? notifications.filter((n) => !n.is_read) : notifications),
    [tab, notifications]
  )

  async function openNotification(notification: Notification) {
    if (!notification.is_read) {
      setNotifications((current) => current.map((n) => (n.id === notification.id ? { ...n, is_read: true } : n)))
      await supabase.from("notifications").update({ is_read: true }).eq("id", notification.id)
    }

    if (notification.listing_id) {
      navigate(`/listing/${notification.listing_id}`)
      return
    }

    setSelected(notification)
  }

  async function markAllAsRead() {
    const unreadIds = notifications.filter((item) => !item.is_read).map((item) => item.id)
    if (unreadIds.length === 0) return
    setMarkingAll(true)
    const { error } = await supabase.from("notifications").update({ is_read: true }).in("id", unreadIds)
    setMarkingAll(false)
    if (error) { console.error(error); return }
    setNotifications((current) => current.map((item) => ({ ...item, is_read: true })))
  }

  function openReply(notification: Notification) {
    setReplyTo(notification)
    setReplyText("")
    setReplyError("")

    if (!notification.is_read) {
      setNotifications((current) =>
        current.map((n) => (n.id === notification.id ? { ...n, is_read: true } : n))
      )
      void supabase.from("notifications").update({ is_read: true }).eq("id", notification.id)
    }
  }

  async function sendReply() {
    if (!replyTo || !replyText.trim()) return
    setSendingReply(true)
    setReplyError("")

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        setReplyError("Ukeneye kwinjira.")
        return
      }

      if (!replyTo.sender_id) {
        setReplyError("Iyi menyesha nta muntu wo gusubiza ifite.")
        return
      }

      if (replyTo.sender_id === user.id) {
        setReplyError("Ntushobora gusubiza ubutumwa bwawe bwite.")
        return
      }

      const otherUserId = replyTo.sender_id
      const body = replyText.trim()

      // ─── 1) Find an existing conversation between the two users ───
      let conversationQuery = supabase
        .from("conversations")
        .select("id, buyer_id, seller_id, listing_id")
        .or(
          `and(buyer_id.eq.${user.id},seller_id.eq.${otherUserId}),` +
          `and(buyer_id.eq.${otherUserId},seller_id.eq.${user.id})`
        )
        .order("updated_at", { ascending: false })
        .limit(1)

      if (replyTo.listing_id) {
        conversationQuery = conversationQuery.eq("listing_id", replyTo.listing_id)
      }

      const { data: existing, error: findError } = await conversationQuery.maybeSingle()
      if (findError) {
        console.error("Find conversation error:", findError)
        throw new Error(findError.message)
      }

      let conversationId: string | null = existing?.id ?? null

      // ─── 2) Create a conversation if none exists ───
      if (!conversationId) {
        let sellerId: string | null = null
        let buyerId: string | null = null

        if (replyTo.listing_id) {
          const { data: listing, error: listingError } = await supabase
            .from("listings")
            .select("seller_id")
            .eq("id", replyTo.listing_id)
            .maybeSingle()

          if (listingError) console.error("Listing lookup error:", listingError)

          if (listing?.seller_id) {
            sellerId = listing.seller_id
            buyerId = listing.seller_id === user.id ? otherUserId : user.id
          }
        }

        if (!sellerId || !buyerId) {
          sellerId = otherUserId
          buyerId = user.id
        }

        if (buyerId !== user.id) {
          setReplyError(
            "Ntushobora gutangira ikiganiro nk'umuguzi. Tegereza uwo muguzi akuvugishe mbere."
          )
          return
        }

        const { data: created, error: createError } = await supabase
          .from("conversations")
          .insert({
            buyer_id: buyerId,
            seller_id: sellerId,
            listing_id: replyTo.listing_id,
          })
          .select("id")
          .single()

        if (createError) {
          console.error("Create conversation error:", createError)
          throw new Error(createError.message)
        }

        conversationId = created.id
      }

      // ─── 3) Insert the message ───
      const { error: insertError } = await supabase.from("messages").insert({
        conversation_id: conversationId,
        sender_id: user.id,
        message: body,
      })

      if (insertError) {
        console.error("Insert message error:", insertError)
        throw new Error(insertError.message)
      }

      // ─── 4) Bump conversation timestamp ───
      await supabase
        .from("conversations")
        .update({ updated_at: new Date().toISOString() })
        .eq("id", conversationId)

      // ─── 5) Also create a notification of type 'reply' for the admin ───
      //        This is what powers the "Replies" view on the admin page.
      const { error: replyNotifError } = await supabase.from("notifications").insert({
        user_id: otherUserId,
        sender_id: user.id,
        type: "reply",
        title: `Yasubije: ${replyTo.title}`,
        body,
        listing_id: replyTo.listing_id,
        conversation_id: conversationId,
        parent_notification_id: replyTo.id,
        is_read: false,
      })

      if (replyNotifError) {
        // Non-fatal — the chat message still went through.
        console.warn("Reply notification not created:", replyNotifError.message)
      }

      // ─── 6) Success ───
      setReplyTo(null)
      setReplyText("")
    } catch (err) {
      console.error("Reply error:", err)
      const msg = err instanceof Error ? err.message : "Unknown error"
      setReplyError(`Ntibyakunze kohereza igisubizo: ${msg}`)
    } finally {
      setSendingReply(false)
    }
  }

  function formatDate(date: string) {
    const value = new Date(date)
    const now = new Date()
    if (value.toDateString() === now.toDateString()) {
      return value.toLocaleTimeString("rw-RW", { hour: "2-digit", minute: "2-digit" })
    }
    const diff = now.getTime() - value.getTime()
    const oneDay = 24 * 60 * 60 * 1000
    if (diff < 7 * oneDay) return value.toLocaleDateString("rw-RW", { weekday: "short" })
    return value.toLocaleDateString("rw-RW", { day: "2-digit", month: "short" })
  }

  function getIconComponent(type: string): React.ComponentType<IconProps> {
    if (type.includes("listing")) return Icon.Tag
    if (type === "alert" || type === "warning") return Icon.Alert
    if (type === "success") return Icon.Check
    if (type === "system") return Icon.Shield
    if (type === "info") return Icon.Sparkles
    if (type === "reply") return Icon.Reply
    return Icon.Bell
  }

  function getTone(type: string) {
    if (type.includes("listing")) return { iconBg: "bg-amber-500 text-white" }
    if (type === "alert" || type === "warning") return { iconBg: "bg-red-500 text-white" }
    if (type === "success") return { iconBg: "bg-emerald-500 text-white" }
    if (type === "reply") return { iconBg: "bg-teal-500 text-white" }
    return { iconBg: "bg-[#3B708B] text-white" }
  }

  return (
    <main className="relative min-h-screen bg-[#f7faff] dark:bg-slate-950 transition-colors duration-300">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-sm">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 group">
            <img src="/favicon.svg" alt="KUGURISHA" className="h-8 w-8 object-contain" />
            <span className="hidden sm:block text-lg font-black tracking-tight text-slate-900 dark:text-white">
              KUGURISHA<span className="text-[#C45A1F]">.COM</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                disabled={markingAll}
                className="hidden sm:flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 hover:text-[#C45A1F] transition dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-[#E8956B]"
              >
                {markingAll ? (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-400 border-t-slate-600" />
                ) : (
                  <Icon.CheckDouble className="w-3.5 h-3.5" />
                )}
                Soma zose
              </button>
            )}
            <Link
              to="/"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
              title="Subira ahabanza"
            >
              <Icon.ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* TABS */}
        <div className="mx-auto flex max-w-3xl gap-1 px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setTab("all")}
            className={`relative px-4 py-3 text-sm font-bold transition ${
              tab === "all"
                ? "text-[#C45A1F]"
                : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            Zose
            {tab === "all" && <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-[#C45A1F]" />}
          </button>
          <button
            onClick={() => setTab("unread")}
            className={`relative flex items-center gap-1.5 px-4 py-3 text-sm font-bold transition ${
              tab === "unread"
                ? "text-[#C45A1F]"
                : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            Ntibisomwe
            {unreadCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C45A1F] px-1 text-[10px] font-black text-white">
                {unreadCount}
              </span>
            )}
            {tab === "unread" && <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-[#C45A1F]" />}
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Imenyesha</h1>
            <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
              Reba ibikorwa byose byabereye kuri konti yawe.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400">
            <Icon.Alert className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        {/* LIST / LOADING / EMPTY STATES */}
        <section className="space-y-2">
          {loading ? (
            [1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900/50 border border-slate-200 dark:border-white/5">
                <div className="h-12 w-12 animate-pulse rounded-full bg-slate-100 dark:bg-white/5" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100 dark:bg-white/5" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-slate-50 dark:bg-white/5" />
                </div>
              </div>
            ))
          ) : visibleNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white/50 px-6 py-20 text-center backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#C45A1F]/10 dark:bg-[#C45A1F]/20">
                <Icon.Bell className="h-8 w-8 text-[#C45A1F]" />
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                {tab === "unread" ? "Nta menyesha ntibisomwe" : "Nta menyesha ufite"}
              </h3>
              <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                {tab === "unread"
                  ? "Wasomye byose! Nta menyesha mashya ufite."
                  : "Iyo umuntu akwoherereje ubutumwa cyangwa hari ikindi gikorwa, bizagaragara hano."}
              </p>
            </div>
          ) : (
            visibleNotifications.map((notification) => {
              const isUnread = !notification.is_read
              const NotificationIcon = getIconComponent(notification.type)
              const tone = getTone(notification.type)
              const senderName = notification.sender_id ? profiles[notification.sender_id] : null

              return (
                <div
                  key={notification.id}
                  className={`group relative flex items-start gap-3 rounded-2xl border p-3.5 sm:p-4 transition-all duration-200 hover:shadow-md ${
                    isUnread
                      ? "border-[#C45A1F]/20 bg-[#C45A1F]/[0.04] dark:border-[#C45A1F]/15 dark:bg-[#C45A1F]/[0.06]"
                      : "border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900/60"
                  }`}
                >
                  {/* Avatar / icon */}
                  <button
                    type="button"
                    onClick={() => openNotification(notification)}
                    className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-sm transition-transform group-hover:scale-105 ${tone.iconBg}`}
                  >
                    <NotificationIcon className="h-5 w-5" />
                    {isUnread && (
                      <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#C45A1F] dark:border-slate-900" />
                    )}
                  </button>

                  {/* Content */}
                  <button
                    type="button"
                    onClick={() => openNotification(notification)}
                    className="min-w-0 flex-1 pt-0.5 text-left"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-4">
                      <h3 className={`truncate text-sm sm:text-[15px] ${isUnread ? "font-black text-slate-900 dark:text-white" : "font-semibold text-slate-700 dark:text-slate-200"}`}>
                        {notification.title}
                      </h3>
                      <span className={`shrink-0 text-[11px] font-bold ${isUnread ? "text-[#C45A1F] dark:text-[#E8956B]" : "text-slate-400"}`}>
                        {formatDate(notification.created_at)}
                      </span>
                    </div>
                    {senderName && (
                      <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {senderName}
                      </p>
                    )}
                    {notification.body && (
                      <p className={`mt-1 line-clamp-2 text-xs sm:text-sm ${isUnread ? "font-medium text-slate-600 dark:text-slate-300" : "font-normal text-slate-500 dark:text-slate-400"}`}>
                        {notification.body}
                      </p>
                    )}

                    {/* Action chips */}
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {notification.sender_id && (
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); openReply(notification) }}
                          className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 transition hover:bg-[#C45A1F] hover:text-white dark:bg-white/5 dark:text-slate-300 dark:hover:bg-[#C45A1F] dark:hover:text-white"
                        >
                          <Icon.Reply className="w-3 h-3" />
                          Subiza
                        </button>
                      )}
                      {isUnread && (
                        <button
                          type="button"
                          onClick={async (e) => {
                            e.stopPropagation()
                            setNotifications((current) => current.map((n) => (n.id === notification.id ? { ...n, is_read: true } : n)))
                            await supabase.from("notifications").update({ is_read: true }).eq("id", notification.id)
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 transition hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                        >
                          <Icon.Check className="w-3 h-3" />
                          Soma
                        </button>
                      )}
                    </div>
                  </button>
                </div>
              )
            })
          )}
        </section>

        {/* FOOTER */}
        {!loading && visibleNotifications.length > 0 && (
          <div className="mt-8 flex justify-center">
            <Link
              to="/"
              className="flex w-full max-w-sm items-center justify-center rounded-xl bg-[#C45A1F] py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#A84A15] hover:-translate-y-0.5 dark:shadow-[#C45A1F]/20"
            >
              Subira ku Isoko
            </Link>
          </div>
        )}
      </div>

      {/* MODAL FOR SYSTEM NOTIFICATIONS */}
      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-900 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-4">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${getTone(selected.type).iconBg}`}>
                    {(() => {
                      const MIcon = getIconComponent(selected.type)
                      return <MIcon className="w-6 h-6" />
                    })()}
                  </span>
                  <div className="min-w-0 pt-1">
                    <h3 className="text-lg font-black leading-snug text-slate-900 dark:text-white">
                      {selected.title}
                    </h3>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mt-1">
                      <Icon.Clock className="w-3.5 h-3.5" />
                      {formatDate(selected.created_at)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                >
                  <Icon.Close className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 max-h-[50vh] overflow-y-auto whitespace-pre-wrap rounded-2xl bg-slate-50 p-5 text-sm leading-relaxed text-slate-700 dark:bg-white/[0.03] dark:text-slate-200">
                {selected.body || "Nta bisobanuro byongewe kuri iyi menyesha."}
              </div>

              <div className="mt-6 flex justify-end gap-2">
                {selected.sender_id && (
                  <button
                    type="button"
                    onClick={() => { openReply(selected); setSelected(null) }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C45A1F] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#A84A15]"
                  >
                    <Icon.Reply className="w-4 h-4" />
                    Subiza
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  Funga
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REPLY MODAL */}
      {replyTo && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-slate-950/60 p-0 sm:p-4 backdrop-blur-sm"
          onClick={() => { if (!sendingReply) { setReplyTo(null); setReplyText("") } }}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-t-3xl sm:rounded-3xl bg-white shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-white/10">
              <h3 className="text-base font-black text-slate-900 dark:text-white">Subiza ubutumwa</h3>
              <button
                type="button"
                onClick={() => { setReplyTo(null); setReplyText("") }}
                disabled={sendingReply}
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 dark:hover:bg-white/[0.06]"
              >
                <Icon.Close className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5">
              <div className="mb-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-white/[0.03] dark:text-slate-300">
                <span className="font-bold">Kuri:</span>{" "}
                {replyTo.sender_id ? profiles[replyTo.sender_id] || "Umukoresha" : "Umukoresha"}
                <div className="mt-1 line-clamp-1 font-medium text-slate-500">
                  {replyTo.title}
                </div>
              </div>

              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Andika igisubizo cyawe..."
                rows={4}
                disabled={sendingReply}
                className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#C45A1F] focus:ring-2 focus:ring-[#C45A1F]/20 dark:border-white/10 dark:bg-slate-950 dark:text-white"
              />

              {replyError && (
                <p className="mt-2 text-xs font-bold text-rose-600">{replyError}</p>
              )}

              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => { setReplyTo(null); setReplyText("") }}
                  disabled={sendingReply}
                  className="rounded-full px-5 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                >
                  Reka
                </button>
                <button
                  type="button"
                  onClick={sendReply}
                  disabled={sendingReply || !replyText.trim()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C45A1F] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#A84A15] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {sendingReply ? (
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  ) : (
                    <Icon.Send className="w-4 h-4" />
                  )}
                  Ohereza
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default Notifications