import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom"
import { supabase } from "../services/supabase"
import { useTheme } from "./ThemeProvider"

type HeaderProps = {
  searchValue?: string
  onSearchChange?: (value: string) => void
  onSearchSubmit?: () => void
}

type IconName =
  | "bell"
  | "user"
  | "store"
  | "heart"
  | "message"
  | "logout"
  | "menu"
  | "close"
  | "spark"
  | "plus"
  | "chevron"
  | "sun"
  | "moon"
  | "arrow"
  | "check"
  | "home"
  | "key"

function Icon({
  name,
  size = 19,
  className,
  strokeWidth = 1.8,
}: {
  name: IconName
  size?: number
  className?: string
  strokeWidth?: number
}) {
  const paths: Record<IconName, ReactNode> = {
    bell: (<><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>),
    user: (<><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>),
    store: (<><path d="M4 10v9h16v-9M3 10l2-6h14l2 6" /><path d="M3 10a3 3 0 0 0 5 0 3 3 0 0 0 5 0 3 3 0 0 0 5 0 3 3 0 0 0 3 0" /></>),
    heart: (<path d="M20.8 8.8c0 5-8.8 10.2-8.8 10.2S3.2 13.8 3.2 8.8A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />),
    message: (<path d="M20 11.5a7 7 0 0 1-7.5 7H8l-4 2v-5.2a7 7 0 1 1 16-3.8Z" />),
    logout: (<><path d="m10 17 5-5-5-5M15 12H3M14 4h5v16h-5" /></>),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    spark: (<><path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></>),
    plus: <path d="M12 5v14M5 12h14" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>),
    moon: (<path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />),
    arrow: (<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>),
    check: <path d="M4.5 12.75l6 6 9-13.5" />,
    home: (<><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9" /><path d="M9 20v-6h6v6" /></>),
    key: (<><circle cx="8" cy="15" r="4" /><path d="m10.85 12.15 8.4-8.4" /><path d="M18 5h4v4" /></>),
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function BrandLogo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl ${className}`}>
      <img
        src="/favicon.svg"
        alt="KUGURISHA.COM"
        decoding="async"
        loading="eager"
        className="h-full w-full object-contain [image-rendering:crisp-edges] drop-shadow-[0_2px_6px_rgba(245,80,54,0.20)]"
      />
    </span>
  )
}

type NavChild = {
  label: string
  to: string
  description: string
  icon: IconName
  badge?: string
  highlight?: boolean
}

type NavParent = {
  label: string
  children: NavChild[]
}

const primaryNav: NavParent[] = [
  {
    label: "Ibicuruzwa",
    children: [
      { label: "Ibicuruzwa bihari", to: "/listings", description: "Reba ibicuruzwa byose biri ku isoko", icon: "store" },
      { label: "Ibikodeshwa", to: "/ibikodeshwa", description: "Inzu, imodoka n'ibindi bikodeshwa", icon: "key" },
      { label: "Ibyiciro", to: "/categories", description: "Shakisha ibicuruzwa ukurikije icyiciro", icon: "arrow" },
      { label: "Baza AI", to: "/ai-search", description: "Shakisha ibicuruzwa ukoresheje AI", icon: "spark", badge: "AI", highlight: true },
    ],
  },
  {
    label: "Intego yacu",
    children: [
      { label: "Ibyo dukora", to: "/about", description: "Menya intego n'ibyo dukora kuri KUGURISHA", icon: "spark" },
      { label: "Uko rukora", to: "/how-it-works", description: "Uburyo bwo kugura, kugurisha no kwishyura", icon: "arrow" },
    ],
  },
]

const accountLinks: { label: string; to: string; icon: IconName }[] = [
  { label: "Umwirondoro", to: "/profile", icon: "user" },
  { label: "Ibicuruzwa byanjye", to: "/dashboard", icon: "store" },
  { label: "Ibikodeshwa byanjye", to: "/dashboard?tab=rentals", icon: "key" },
  { label: "Ibyakunzwe", to: "/favorites", icon: "heart" },
  { label: "Imenyesha", to: "/notifications", icon: "bell" },
]

const HOVER_OPEN_DELAY = 100
const HOVER_CLOSE_DELAY = 180

type MiniNotification = {
  id: string
  title: string
  body: string | null
  is_read: boolean
  created_at: string
  type: string
  sender_id: string | null
  conversation_id: string | null
  listing_id: string | null
}

type MessagePreview = {
  conversation_id: string
  other_user_name: string
  last_message: string
  last_message_at: string
  unread_count: number
}

const SELL_STATES = [
  {
    key: "gurisha",
    label: "Gurisha",
    route: "/create-listing?type=sale",
    gradient: "from-[#F55036] via-[#F55036] to-[#E03E25]",
    shadow: "shadow-sm",
    hoverShadow: "hover:shadow-md",
    hoverBg: "hover:brightness-105",
  },
  {
    key: "kodesha",
    label: "Kodesha",
    route: "/create-listing?type=rent",
    gradient: "from-[#3B708B] via-[#3B708B] to-[#2A5266]",
    shadow: "shadow-sm",
    hoverShadow: "hover:shadow-md",
    hoverBg: "hover:brightness-105",
  },
] as const

export default function Header(_props: HeaderProps) {
  const [userId, setUserId] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [userName, setUserName] = useState<string | null>(null)

  const [unreadNotifCount, setUnreadNotifCount] = useState(0)
  const [miniNotifs, setMiniNotifs] = useState<MiniNotification[]>([])
  const [loadingNotifs, setLoadingNotifs] = useState(false)

  const [unreadMsgCount, setUnreadMsgCount] = useState(0)
  const [miniMsgs, setMiniMsgs] = useState<MessagePreview[]>([])
  const [loadingMsgs, setLoadingMsgs] = useState(false)

  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [drawerAccountOpen, setDrawerAccountOpen] = useState(false)

  const [notifOpen, setNotifOpen] = useState(false)
  const [msgOpen, setMsgOpen] = useState(false)

  const [loggingOut, setLoggingOut] = useState(false)
  const [openNav, setOpenNav] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)

  const [sellIndex, setSellIndex] = useState(0)
  const sellState = SELL_STATES[sellIndex]

  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  const accountRef = useRef<HTMLDivElement>(null)
  const drawerAccountRef = useRef<HTMLDivElement>(null)
  const notifRef = useRef<HTMLDivElement>(null)
  const msgRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const navRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const hoverOpenTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setSellIndex((prev) => (prev + 1) % SELL_STATES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  function closeMenus() {
    setMobileOpen(false)
    setAccountOpen(false)
    setDrawerAccountOpen(false)
    setNotifOpen(false)
    setMsgOpen(false)
    setOpenNav(null)
  }

  function clearHoverTimers() {
    if (hoverOpenTimer.current) { clearTimeout(hoverOpenTimer.current); hoverOpenTimer.current = null }
    if (hoverCloseTimer.current) { clearTimeout(hoverCloseTimer.current); hoverCloseTimer.current = null }
  }

  function handleAccountEnter() {
    if (hoverCloseTimer.current) { clearTimeout(hoverCloseTimer.current); hoverCloseTimer.current = null }
    if (accountOpen) return
    hoverOpenTimer.current = setTimeout(() => {
      setAccountOpen(true); setMobileOpen(false); setNotifOpen(false); setMsgOpen(false)
    }, HOVER_OPEN_DELAY)
  }

  function handleAccountLeave() {
    if (hoverOpenTimer.current) { clearTimeout(hoverOpenTimer.current); hoverOpenTimer.current = null }
    hoverCloseTimer.current = setTimeout(() => { setAccountOpen(false) }, HOVER_CLOSE_DELAY)
  }

  function handleNavEnter(label: string) {
    if (hoverCloseTimer.current) { clearTimeout(hoverCloseTimer.current); hoverCloseTimer.current = null }
    if (openNav === label) return
    hoverOpenTimer.current = setTimeout(() => {
      setOpenNav(label); setAccountOpen(false); setDrawerAccountOpen(false); setMobileOpen(false); setNotifOpen(false); setMsgOpen(false)
    }, HOVER_OPEN_DELAY)
  }

  function handleNavLeave() {
    if (hoverOpenTimer.current) { clearTimeout(hoverOpenTimer.current); hoverOpenTimer.current = null }
    hoverCloseTimer.current = setTimeout(() => { setOpenNav(null) }, HOVER_CLOSE_DELAY)
  }

  useEffect(() => {
    closeMenus()
  }, [location.pathname, location.search])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 18)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      const target = event.target as Node
      if (accountRef.current && !accountRef.current.contains(target)) setAccountOpen(false)
      if (drawerAccountRef.current && !drawerAccountRef.current.contains(target)) setDrawerAccountOpen(false)
      if (notifRef.current && !notifRef.current.contains(target)) setNotifOpen(false)
      if (msgRef.current && !msgRef.current.contains(target)) setMsgOpen(false)
      if (openNav) {
        const el = navRefs.current[openNav]
        if (el && !el.contains(target)) setOpenNav(null)
      }
      if (headerRef.current && !headerRef.current.contains(target)) {
        setMobileOpen(false); setDrawerAccountOpen(false); setNotifOpen(false); setMsgOpen(false); setOpenNav(null)
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") closeMenus()
    }
    document.addEventListener("mousedown", handleOutside)
    document.addEventListener("keydown", handleEscape)
    return () => {
      document.removeEventListener("mousedown", handleOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [openNav])

  useEffect(() => {
    return () => clearHoverTimers()
  }, [])

  // --- AUTH ---
  useEffect(() => {
    let active = true
    const applyUser = (user: { id: string; email?: string | null; user_metadata?: Record<string, unknown> } | null) => {
      if (!active) return
      setUserId(user?.id ?? null)
      setUserEmail(user?.email ?? null)
      const metaName = typeof user?.user_metadata?.full_name === "string" ? user.user_metadata.full_name : null
      setUserName(metaName)
    }
    void supabase.auth.getUser().then(({ data }) => applyUser(data.user ?? null))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      applyUser(session?.user ?? null)
    })
    return () => { active = false; subscription.unsubscribe() }
  }, [])

  // --- NOTIFICATIONS ---
  useEffect(() => {
    if (!userId) { setUnreadNotifCount(0); setMiniNotifs([]); return }
    let active = true

    async function refreshNotifs() {
      if (active) setLoadingNotifs(true)
      try {
        const { count } = await supabase.from("notifications")
          .select("id", { count: "exact", head: true })
          .eq("user_id", userId).eq("is_read", false).neq("type", "new_message")

        if (active) setUnreadNotifCount(count ?? 0)

        const { data } = await supabase.from("notifications")
          .select("id, title, body, is_read, created_at, type, sender_id, conversation_id, listing_id")
          .eq("user_id", userId).neq("type", "new_message")
          .order("created_at", { ascending: false }).limit(5)

        if (active && data) setMiniNotifs(data)
      } finally {
        if (active) setLoadingNotifs(false)
      }
    }

    void refreshNotifs()
    const channel = supabase.channel(`header-notifs-${userId}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "notifications", filter: `user_id=eq.${userId}` }, () => void refreshNotifs())
      .subscribe()

    return () => { active = false; void supabase.removeChannel(channel) }
  }, [userId])

  // --- MESSAGES ---
  useEffect(() => {
    if (!userId) { setUnreadMsgCount(0); setMiniMsgs([]); return }
    let active = true

    async function refreshMsgs() {
      if (active) setLoadingMsgs(true)
      try {
        const { data: convs } = await supabase.from("conversations")
          .select("id, buyer_id, seller_id, updated_at").or(`buyer_id.eq.${userId},seller_id.eq.${userId}`)
          .order("updated_at", { ascending: false }).limit(5)

        if (!convs || convs.length === 0) { if (active) setMiniMsgs([]); return }

        const convIds = convs.map(c => c.id)
        const otherIds = Array.from(new Set(convs.map(c => c.buyer_id === userId ? c.seller_id : c.buyer_id)))

        const [msgsRes, profsRes] = await Promise.all([
          supabase.from("messages").select("conversation_id, message, created_at, is_read, sender_id").in("conversation_id", convIds).order("created_at", { ascending: false }),
          supabase.from("profiles").select("id, full_name").in("id", otherIds)
        ])

        let totalUnread = 0
        const msgMap = new Map()
        const unreadPerConv = new Map<string, number>()

        ;(msgsRes.data || []).forEach(m => {
          if (!msgMap.has(m.conversation_id)) msgMap.set(m.conversation_id, m)
          if (m.sender_id !== userId && !m.is_read) {
            totalUnread++
            unreadPerConv.set(m.conversation_id, (unreadPerConv.get(m.conversation_id) || 0) + 1)
          }
        })

        if (active) setUnreadMsgCount(totalUnread)

        const profMap = new Map((profsRes.data || []).map(p => [p.id, p.full_name]))
        const previews: MessagePreview[] = convs.map(c => {
          const otherId = c.buyer_id === userId ? c.seller_id : c.buyer_id
          const lastMsg = msgMap.get(c.id)
          return {
            conversation_id: c.id,
            other_user_name: profMap.get(otherId) || "Umukoresha",
            last_message: lastMsg?.message || "Nta butumwa",
            last_message_at: lastMsg?.created_at || c.updated_at,
            unread_count: unreadPerConv.get(c.id) || 0
          }
        })

        if (active) setMiniMsgs(previews)
      } finally {
        if (active) setLoadingMsgs(false)
      }
    }

    void refreshMsgs()

    const channel = supabase.channel(`header-msgs-${userId}`)
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "messages" }, () => void refreshMsgs())
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, () => void refreshMsgs())
      .subscribe()

    return () => { active = false; void supabase.removeChannel(channel) }
  }, [userId])

  useEffect(() => {
    const handleMessagesRead = () => {
      if (!userId) return
      void (async () => {
        const { data: convs } = await supabase
          .from("conversations")
          .select("id")
          .or(`buyer_id.eq.${userId},seller_id.eq.${userId}`)
        if (!convs || convs.length === 0) { setUnreadMsgCount(0); return }
        const { count } = await supabase
          .from("messages")
          .select("id", { count: "exact", head: true })
          .in("conversation_id", convs.map((c) => c.id))
          .neq("sender_id", userId)
          .eq("is_read", false)
        setUnreadMsgCount(count ?? 0)
      })()
    }
    window.addEventListener("messages-read", handleMessagesRead)
    return () => window.removeEventListener("messages-read", handleMessagesRead)
  }, [userId])

  async function markMiniNotifsAsRead() {
    if (unreadNotifCount === 0) return
    const unreadIds = miniNotifs.filter(n => !n.is_read).map(n => n.id)
    if (unreadIds.length === 0) return
    setMiniNotifs(curr => curr.map(n => ({ ...n, is_read: true })))
    setUnreadNotifCount(0)
    await supabase.from("notifications").update({ is_read: true }).in("id", unreadIds)
  }

  async function handleNotificationClick(group: any) {
    if (!group.is_read) {
      setMiniNotifs(curr => curr.map(n => n.id === group.id ? { ...n, is_read: true } : n))
      setUnreadNotifCount(prev => Math.max(0, prev - 1))
      await supabase.from("notifications").update({ is_read: true }).eq("id", group.id)
    }
    closeMenus()
    if (group.listing_id) navigate(`/listing/${group.listing_id}`)
    else navigate("/notifications")
  }

  async function logout() {
    setLoggingOut(true)
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      setUserId(null)
      setUserEmail(null)
      setUserName(null)
      setUnreadNotifCount(0)
      setUnreadMsgCount(0)
      closeMenus()
      navigate("/", { replace: true })
    } catch (error) {
      console.error(error)
      alert("Ntibyashobotse gusohoka. Ongera ugerageza.")
    } finally {
      setLoggingOut(false)
    }
  }

  function isParentActive(parent: NavParent): boolean {
    return parent.children.some((c) => c.to === "/" ? location.pathname === "/" : location.pathname.startsWith(c.to))
  }

  const displayAccountName = userName?.trim() || (userEmail ? userEmail.split("@")[0] : "Umuguzi")
  const accountInitial = displayAccountName.charAt(0).toUpperCase()

  return (
    <div ref={headerRef} className="sticky top-0 z-[100] w-full">
      <header className="relative">
        {/* Subtle reference-inspired gradient accent strip along the bottom edge */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] transition-opacity duration-300 ${
            scrolled ? "opacity-90" : "opacity-45"
          }`}
          style={{
            background:
              "linear-gradient(90deg, rgba(74,179,158,0.65) 0%, rgba(116,158,198,0.45) 35%, rgba(232,102,70,0.75) 100%)",
          }}
        />

        <div
          className={`relative mx-auto flex min-h-[76px] w-full items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 ${
            scrolled
              ? "bg-[#F6F7F9]/95 shadow-[0_10px_28px_-14px_rgba(24,24,27,0.18)] backdrop-blur-xl dark:bg-[#0F1218]/95"
              : "bg-[#ECEDEF]/90 backdrop-blur-md dark:bg-[#0B0D11]/90"
          }`}
        >
          {/* Logo only */}
          <Link
            to="/"
            onClick={closeMenus}
            aria-label="KUGURISHA.COM"
            className="group relative z-10 flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <BrandLogo className="h-12 w-12 sm:h-14 sm:w-14" />
          </Link>

          {/* Desktop Nav */}
          <nav className="relative z-10 mx-auto hidden items-center gap-1 text-[14px] xl:flex">
            <Link
              to="/"
              onClick={closeMenus}
              className={`group relative flex items-center gap-2 rounded-lg px-3 py-2 transition-all duration-200 ${
                location.pathname === "/"
                  ? "bg-white/90 font-medium text-zinc-900 shadow-xs dark:bg-[#171B24] dark:text-white"
                  : "text-zinc-600 hover:bg-white/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-[#171B24]/70 dark:hover:text-zinc-100"
              }`}
            >
              <span className="font-medium tracking-tight">Ahabanza</span>
            </Link>

            {primaryNav.map((parent) => {
              const isOpen = openNav === parent.label
              const parentActive = isParentActive(parent)

              return (
                <div
                  key={parent.label}
                  ref={(el) => { navRefs.current[parent.label] = el }}
                  className="relative"
                  style={{ zIndex: isOpen ? 300 : 1 }}
                  onMouseEnter={() => handleNavEnter(parent.label)}
                  onMouseLeave={handleNavLeave}
                >
                  <button
                    type="button"
                    onClick={() => {
                      clearHoverTimers()
                      setOpenNav(isOpen ? null : parent.label)
                      setNotifOpen(false); setMsgOpen(false)
                    }}
                    className={`group relative flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 transition-all duration-200 ${
                      parentActive || isOpen
                        ? "bg-white/90 font-medium text-zinc-900 shadow-xs dark:bg-[#171B24] dark:text-white"
                        : "text-zinc-600 hover:bg-white/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-[#171B24]/70 dark:hover:text-zinc-100"
                    }`}
                  >
                    <span className="font-medium tracking-tight">{parent.label}</span>
                    <Icon name="chevron" size={14} strokeWidth={2} className={`opacity-55 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      className="absolute left-1/2 top-[calc(100%+12px)] w-[320px] -translate-x-1/2 rounded-2xl border border-[#E86646]/25 bg-[#FAFBFB]/98 p-2 shadow-[0_18px_40px_-14px_rgba(24,24,27,0.18)] backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200 dark:border-[#242934] dark:bg-[#161A22]"
                      onMouseEnter={() => { if (hoverCloseTimer.current) { clearTimeout(hoverCloseTimer.current); hoverCloseTimer.current = null } }}
                    >
                      <span aria-hidden="true" className="absolute -top-4 left-0 right-0 h-4" />
                      {parent.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          onClick={closeMenus}
                          className={`group/item flex items-start gap-3 rounded-xl p-3 transition-all duration-200 ${
                            location.pathname.startsWith(child.to) ? "bg-white dark:bg-[#0F1218]" : "hover:bg-white/85 dark:hover:bg-[#0F1218]"
                          }`}
                        >
                          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                            child.highlight ? "bg-[#F55036] text-white" : "bg-zinc-200/75 text-zinc-600 dark:bg-[#242934] dark:text-zinc-300"
                          }`}>
                            <Icon name={child.icon} size={16} strokeWidth={2} />
                          </span>
                          <span className="min-w-0 flex-1 pt-0.5">
                            <span className={`flex items-center gap-2 text-[14px] font-medium ${child.highlight ? "text-[#F55036]" : "text-zinc-800 dark:text-zinc-100"}`}>
                              {child.label}
                              {child.badge && (
                                <span className="rounded-full bg-[#F55036]/12 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#F55036]">{child.badge}</span>
                              )}
                            </span>
                            <span className="mt-0.5 block text-[12px] font-normal leading-snug text-zinc-500 dark:text-zinc-400">{child.description}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          {/* Right Actions (no search) */}
          <div className="relative z-10 flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              aria-label="Hindura urumuri"
              className="group flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 transition-all duration-200 hover:bg-white/80 dark:text-zinc-300 dark:hover:bg-[#171B24]"
              onClick={toggleTheme}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={18} strokeWidth={2} />
            </button>

            {userId && (
              <div ref={msgRef} className="relative">
                <button
                  type="button"
                  aria-label="Ubutumwa"
                  onClick={() => { setMsgOpen((p) => !p); setNotifOpen(false); setAccountOpen(false); setMobileOpen(false); setOpenNav(null) }}
                  className={`group relative flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-200 hover:bg-white/80 dark:hover:bg-[#171B24] ${msgOpen ? "bg-white/90 dark:bg-[#171B24]" : "text-zinc-600 dark:text-zinc-300"}`}
                >
                  <Icon name="message" size={18} strokeWidth={2} />
                  {unreadMsgCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex min-h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#3B708B] px-1 text-[9px] font-bold text-white ring-2 ring-[#ECEDEF] dark:ring-[#0B0D11]">
                      {unreadMsgCount > 99 ? "99+" : unreadMsgCount}
                    </span>
                  )}
                </button>

                {msgOpen && (
                  <div className="absolute right-0 top-[calc(100%+12px)] z-[9999] w-[min(340px,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-[#E86646]/25 bg-[#FAFBFB]/98 shadow-[0_18px_40px_-14px_rgba(24,24,27,0.18)] backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200 dark:border-[#242934] dark:bg-[#161A22]">
                    <div className="flex items-center justify-between border-b border-zinc-200/70 px-4 py-3 dark:border-[#242934]">
                      <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Ubutumwa</h3>
                    </div>
                    <div className="max-h-[360px] overflow-y-auto">
                      {loadingMsgs ? (
                        <div className="flex flex-col items-center justify-center py-10"><span className="h-6 w-6 animate-spin rounded-full border-2 border-[#3B708B] border-t-transparent" /></div>
                      ) : miniMsgs.length === 0 ? (
                        <div className="px-6 py-10 text-center">
                          <Icon name="message" size={28} className="mx-auto mb-3 text-zinc-300 dark:text-zinc-600" />
                          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Nta butumwa ufite</p>
                        </div>
                      ) : (
                        <div className="flex flex-col">
                          {miniMsgs.map((msg) => (
                            <Link
                              key={msg.conversation_id}
                              to={`/messages/${msg.conversation_id}`}
                              onClick={closeMenus}
                              className="flex items-center gap-3 border-b border-zinc-200/50 p-3 transition hover:bg-white/80 dark:border-[#242934]/60 dark:hover:bg-[#0F1218]"
                            >
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3B708B] text-xs font-semibold text-white">
                                {msg.other_user_name.charAt(0).toUpperCase()}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-[13px] font-medium text-zinc-800 dark:text-zinc-200">{msg.other_user_name}</p>
                                <p className="truncate text-[12px] text-zinc-500 dark:text-zinc-400">{msg.last_message}</p>
                              </div>
                              {msg.unread_count > 0 && (
                                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#3B708B] px-1 text-[9px] font-bold text-white">{msg.unread_count}</span>
                              )}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                    <Link to="/messages" onClick={closeMenus} className="flex w-full items-center justify-center bg-zinc-100/90 py-2.5 text-[12px] font-medium text-zinc-600 transition hover:bg-zinc-200/70 dark:bg-[#0F1218] dark:text-zinc-300 dark:hover:bg-[#242934]">
                      Reba ubutumwa bwose <Icon name="arrow" size={12} className="ml-1.5" />
                    </Link>
                  </div>
                )}
              </div>
            )}

            {userId && (
              <div ref={notifRef} className="relative">
                <button
                  type="button"
                  aria-label="Imenyesha"
                  onClick={() => { setNotifOpen((p) => !p); setMsgOpen(false); setAccountOpen(false); setMobileOpen(false); setOpenNav(null) }}
                  className={`group relative flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-200 hover:bg-white/80 dark:hover:bg-[#171B24] ${notifOpen ? "bg-white/90 dark:bg-[#171B24]" : "text-zinc-600 dark:text-zinc-300"}`}
                >
                  <Icon name="bell" size={18} strokeWidth={2} />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex min-h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#F55036] px-1 text-[9px] font-bold text-white ring-2 ring-[#ECEDEF] dark:ring-[#0B0D11]">
                      {unreadNotifCount > 99 ? "99+" : unreadNotifCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 top-[calc(100%+12px)] z-[9999] w-[min(340px,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-[#E86646]/25 bg-[#FAFBFB]/98 shadow-[0_18px_40px_-14px_rgba(24,24,27,0.18)] backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200 dark:border-[#242934] dark:bg-[#161A22]">
                    <div className="flex items-center justify-between border-b border-zinc-200/70 px-4 py-3 dark:border-[#242934]">
                      <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Imenyesha</h3>
                      {unreadNotifCount > 0 && (
                        <button onClick={markMiniNotifsAsRead} className="flex items-center gap-1 text-[10px] font-medium text-[#F55036] hover:underline">
                          <Icon name="check" size={12} strokeWidth={2.5} /> Soma zose
                        </button>
                      )}
                    </div>
                    <div className="max-h-[360px] overflow-y-auto">
                      {loadingNotifs ? (
                        <div className="flex flex-col items-center justify-center py-10"><span className="h-6 w-6 animate-spin rounded-full border-2 border-[#F55036] border-t-transparent" /></div>
                      ) : miniNotifs.length === 0 ? (
                        <div className="px-6 py-10 text-center">
                          <Icon name="bell" size={28} className="mx-auto mb-3 text-zinc-300 dark:text-zinc-600" />
                          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Nta menyesha ufite</p>
                        </div>
                      ) : (
                        <div className="flex flex-col">
                          {miniNotifs.map((notif) => (
                            <button key={notif.id} onClick={() => handleNotificationClick(notif)} className={`flex w-full items-start gap-3 border-b border-zinc-200/50 p-3 text-left transition-colors last:border-0 hover:bg-white/80 dark:border-[#242934]/60 dark:hover:bg-[#0F1218] ${!notif.is_read ? "bg-[#F55036]/6 dark:bg-[#F55036]/8" : ""}`}>
                              <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${notif.type.includes("listing") ? "bg-[#F55036]/12 text-[#F55036]" : "bg-zinc-200/80 text-zinc-600 dark:bg-[#242934] dark:text-zinc-400"}`}>
                                <Icon name={notif.type.includes("listing") ? "store" : "bell"} size={12} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className={`truncate text-[13px] ${!notif.is_read ? "font-semibold text-zinc-900 dark:text-white" : "font-medium text-zinc-600 dark:text-zinc-300"}`}>{notif.title}</p>
                                <p className="mt-0.5 line-clamp-2 text-[12px] text-zinc-500 dark:text-zinc-400">{notif.body || "Kanda urebe byose..."}</p>
                                <p className="mt-1 text-[10px] font-medium text-zinc-400">{new Date(notif.created_at).toLocaleDateString("rw-RW", { month: "short", day: "numeric" })}</p>
                              </div>
                              {!notif.is_read && <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F55036]" />}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <button onClick={() => { closeMenus(); navigate("/notifications") }} className="flex w-full items-center justify-center bg-zinc-100/90 py-2.5 text-[12px] font-medium text-zinc-600 transition hover:bg-zinc-200/70 dark:bg-[#0F1218] dark:text-zinc-300 dark:hover:bg-[#242934]">
                      Reba byose <Icon name="arrow" size={12} className="ml-1.5" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {userId ? (
              <div ref={accountRef} className="relative hidden sm:block" onMouseEnter={handleAccountEnter} onMouseLeave={handleAccountLeave}>
                <button
                  type="button"
                  className={`group flex h-9 items-center gap-2 rounded-lg px-2 transition-all duration-200 hover:bg-white/80 dark:hover:bg-[#171B24] ${accountOpen ? "bg-white/90 dark:bg-[#171B24]" : ""}`}
                  onClick={() => { clearHoverTimers(); setAccountOpen((p) => !p); setDrawerAccountOpen(false); setMobileOpen(false); setNotifOpen(false); setMsgOpen(false); setOpenNav(null) }}
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3B708B] text-white"><Icon name="user" size={12} strokeWidth={2} /></span>
                  <span className="hidden text-[13px] font-medium text-zinc-700 dark:text-zinc-200 lg:inline">Konti</span>
                  <Icon name="chevron" size={12} strokeWidth={2.5} className={`text-zinc-400 transition-transform duration-200 ${accountOpen ? "rotate-180" : ""}`} />
                </button>

                {accountOpen && (
                  <div className="absolute right-0 top-[calc(100%+12px)] z-[9999] w-64 rounded-2xl border border-[#E86646]/25 bg-[#FAFBFB]/98 p-2 shadow-[0_18px_40px_-14px_rgba(24,24,27,0.18)] backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200 dark:border-[#242934] dark:bg-[#161A22]">
                    <span aria-hidden="true" className="absolute -top-4 left-0 right-0 h-4" />
                    <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Konti yanjye</p>
                    <div className="space-y-0.5">
                      {accountLinks.map((item) => (
                        <Link key={item.to} to={item.to} onClick={closeMenus} className="group/menu flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium text-zinc-700 transition-all duration-200 hover:bg-white/85 dark:text-zinc-200 dark:hover:bg-[#0F1218]">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-200/70 text-zinc-600 transition-all duration-200 group-hover/menu:text-[#F55036] dark:bg-[#242934]">
                            <Icon name={item.icon} size={14} strokeWidth={2} />
                          </span>
                          {item.label}
                          {item.to === "/notifications" && unreadNotifCount > 0 && (
                            <span className="ml-auto rounded-full bg-[#F55036] px-2 py-0.5 text-[9px] font-bold text-white">{unreadNotifCount}</span>
                          )}
                        </Link>
                      ))}
                    </div>
                    <div className="my-2 h-[1px] bg-zinc-200/70 dark:bg-[#242934]" />
                    <button type="button" onClick={() => void logout()} disabled={loggingOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium text-[#D9432B] transition-all duration-200 hover:bg-[#F55036]/8 disabled:opacity-50 dark:hover:bg-[#F55036]/12">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F55036]/10 text-[#D9432B]"><Icon name="logout" size={14} strokeWidth={2} /></span>
                      {loggingOut ? "Turimo gusohoka..." : "Sohoka"}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" onClick={closeMenus} className="hidden h-9 items-center rounded-lg px-4 text-[13px] font-medium text-zinc-700 transition-all duration-200 hover:bg-white/80 dark:text-zinc-200 dark:hover:bg-[#171B24] sm:inline-flex">
                Injira
              </Link>
            )}

            <Link
              to={sellState.route}
              onClick={closeMenus}
              aria-label={`Ohereza itangazo: ${sellState.label}`}
              className={`group relative hidden h-9 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r ${sellState.gradient} px-5 text-[13px] font-medium text-white ${sellState.shadow} ${sellState.hoverShadow} ${sellState.hoverBg} transition-all duration-500 sm:flex`}
            >
              <span className="relative flex h-4 w-4 items-center justify-center rounded-full bg-white/20">
                <span className={`transition-all duration-300 ${sellState.key === "kodesha" ? "rotate-0 opacity-100" : "absolute rotate-90 opacity-0"}`}><Icon name="key" size={10} strokeWidth={2.5} /></span>
                <span className={`transition-all duration-300 ${sellState.key === "gurisha" ? "rotate-0 opacity-100" : "absolute -rotate-90 opacity-0"}`}><Icon name="plus" size={11} strokeWidth={2.5} /></span>
              </span>
              <span className="relative z-10 whitespace-nowrap">
                <span className={`inline-block transition-all duration-300 ${sellState.key === "gurisha" ? "translate-y-0 opacity-100" : "absolute translate-y-2 opacity-0"}`}>Gurisha</span>
                <span className={`inline-block transition-all duration-300 ${sellState.key === "kodesha" ? "translate-y-0 opacity-100" : "absolute -translate-y-2 opacity-0"}`}>Kodesha</span>
              </span>
            </Link>

            <button
              type="button"
              aria-label="Fungura menu"
              onClick={() => { setMobileOpen((p) => !p); setAccountOpen(false); setDrawerAccountOpen(false); setNotifOpen(false); setMsgOpen(false); setOpenNav(null) }}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 transition-all duration-200 hover:bg-white/80 dark:text-zinc-300 dark:hover:bg-[#171B24] xl:hidden"
            >
              <Icon name={mobileOpen ? "close" : "menu"} size={21} strokeWidth={1.9} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[250] flex flex-col justify-between bg-[#ECEDEF] text-zinc-800 animate-in fade-in duration-200 dark:bg-[#0B0D11] dark:text-zinc-100 xl:hidden">
          <div className="overflow-y-auto">
            <div className="flex h-16 items-center justify-between px-5">
              <Link to="/" onClick={closeMenus} aria-label="KUGURISHA.COM" className="inline-flex items-center">
                <BrandLogo className="h-12 w-12" />
              </Link>
              <button
                type="button"
                aria-label="Funga menu"
                onClick={closeMenus}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-700 transition hover:bg-white/70 dark:text-zinc-200 dark:hover:bg-[#171B24]"
              >
                <Icon name="close" size={24} strokeWidth={1.8} />
              </button>
            </div>

            <nav className="mt-4 flex flex-col gap-1 px-5">
              <Link
                to="/"
                onClick={closeMenus}
                className={`flex w-full items-center rounded-lg px-3 py-2.5 text-[15px] font-medium transition-all ${
                  location.pathname === "/"
                    ? "bg-white/85 text-zinc-900 dark:bg-[#171B24] dark:text-white"
                    : "text-zinc-600 hover:bg-white/60 dark:text-zinc-300 dark:hover:bg-[#171B24]"
                }`}
              >
                Ahabanza
              </Link>

              {primaryNav.map((parent) => {
                const isExpanded = mobileExpanded === parent.label
                const parentActive = isParentActive(parent)
                return (
                  <div key={parent.label}>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(isExpanded ? null : parent.label)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-[15px] font-medium transition-all ${
                        parentActive || isExpanded
                          ? "bg-white/85 text-zinc-900 dark:bg-[#171B24] dark:text-white"
                          : "text-zinc-600 hover:bg-white/60 dark:text-zinc-300 dark:hover:bg-[#171B24]"
                      }`}
                    >
                      <span>{parent.label}</span>
                      <Icon
                        name="chevron"
                        size={16}
                        strokeWidth={2}
                        className={`opacity-55 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="ml-3 mt-1 space-y-0.5 border-l border-zinc-300 pl-2 animate-in slide-in-from-top-1 duration-200 dark:border-[#242934]">
                        {parent.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            onClick={closeMenus}
                            className={`flex items-start gap-3 rounded-lg p-2 transition-all ${
                              location.pathname.startsWith(child.to) ? "bg-white/85 dark:bg-[#171B24]" : "hover:bg-white/60 dark:hover:bg-[#171B24]"
                            }`}
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                                child.highlight
                                  ? "bg-[#F55036] text-white"
                                  : "bg-zinc-200/80 text-zinc-600 dark:bg-[#242934] dark:text-zinc-300"
                              }`}
                            >
                              <Icon name={child.icon} size={14} strokeWidth={2} />
                            </span>
                            <span className="min-w-0 flex-1 pt-0.5">
                              <span
                                className={`flex items-center gap-2 text-[13px] font-medium ${
                                  child.highlight ? "text-[#F55036]" : "text-zinc-800 dark:text-zinc-200"
                                }`}
                              >
                                {child.label}
                                {child.badge && (
                                  <span className="rounded-full bg-[#F55036]/12 px-1.5 py-0.5 text-[9px] font-bold text-[#F55036]">
                                    {child.badge}
                                  </span>
                                )}
                              </span>
                              <span className="mt-0.5 block text-[11px] font-normal leading-snug text-zinc-500 dark:text-zinc-400">
                                {child.description}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}

              <div className="my-2 h-[1px] bg-zinc-300/70 dark:bg-[#242934]" />

              <div className="mt-1 grid grid-cols-2 gap-2.5">
                <Link
                  to="/create-listing?type=sale"
                  onClick={closeMenus}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-[#F55036] px-4 py-2.5 text-[13px] font-medium text-white"
                >
                  <Icon name="plus" size={16} strokeWidth={2} /> Gurisha
                </Link>
                <Link
                  to="/create-listing?type=rent"
                  onClick={closeMenus}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-[#3B708B] px-4 py-2.5 text-[13px] font-medium text-white"
                >
                  <Icon name="key" size={16} strokeWidth={2} /> Kodesha
                </Link>
              </div>
            </nav>
          </div>

          <div ref={drawerAccountRef} className="border-t border-zinc-300/70 px-5 py-4 dark:border-[#242934]">
            {userId && drawerAccountOpen && (
              <div className="mb-3 space-y-1 rounded-xl border border-zinc-300/80 bg-[#F8F9FA] p-2 animate-in slide-in-from-bottom-2 duration-150 dark:border-[#242934] dark:bg-[#161A22]">
                {accountLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-[14px] text-zinc-700 transition hover:bg-white hover:text-zinc-950 dark:text-zinc-200 dark:hover:bg-[#0F1218]"
                  >
                    <Icon name={item.icon} size={16} strokeWidth={1.8} className="text-zinc-500 dark:text-zinc-400" />
                    <span>{item.label}</span>
                    {item.to === "/notifications" && unreadNotifCount > 0 && (
                      <span className="ml-auto rounded-full bg-[#F55036] px-1.5 py-0.5 text-[9px] font-bold text-white">
                        {unreadNotifCount}
                      </span>
                    )}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => void logout()}
                  disabled={loggingOut}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[14px] font-medium text-[#D9432B] transition hover:bg-[#F55036]/10 disabled:opacity-50"
                >
                  <Icon name="logout" size={16} strokeWidth={1.8} />
                  <span>{loggingOut ? "Turimo gusohoka..." : "Sohoka"}</span>
                </button>
              </div>
            )}

            <div className="flex items-center justify-between gap-3">
              {userId ? (
                <button
                  type="button"
                  aria-expanded={drawerAccountOpen}
                  onClick={() => setDrawerAccountOpen((prev) => !prev)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3B708B] text-sm font-semibold text-white">
                    {accountInitial}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-medium text-zinc-900 dark:text-white">
                      {displayAccountName}
                    </p>
                    <p className="truncate text-[12px] text-zinc-500 dark:text-zinc-400">
                      {userEmail || "Konti ya KUGURISHA"}
                    </p>
                  </div>
                </button>
              ) : (
                <Link to="/login" onClick={closeMenus} className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3B708B] text-white">
                    <Icon name="user" size={18} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-medium text-zinc-900 dark:text-white">
                      Injira muri konti
                    </p>
                    <p className="truncate text-[12px] text-zinc-500 dark:text-zinc-400">
                      Fungura konti cyangwa winjire
                    </p>
                  </div>
                </Link>
              )}

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  aria-label="Urumuri rucye"
                  onClick={() => { if (theme === "dark") toggleTheme() }}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                    theme !== "dark"
                      ? "bg-[#F55036]/12 text-[#F55036]"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <Icon name="sun" size={16} strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  aria-label="Urumuri rwijimye"
                  onClick={() => { if (theme === "light") toggleTheme() }}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                    theme === "dark"
                      ? "bg-[#F55036]/15 text-[#F55036]"
                      : "text-zinc-400 hover:text-zinc-700"
                  }`}
                >
                  <Icon name="moon" size={16} strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}