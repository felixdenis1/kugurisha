import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { supabase } from "../services/supabase"
import type { ListingEventRow } from "../services/listingEvents"

type AiDailyPoint = {
  usage_date: string
  total_messages: number
  guest_messages: number
  registered_messages: number
}

type CombinedTrendPoint = {
  date: string
  aiTotal: number
  aiGuest: number
  aiRegistered: number
  pageViews: number
  callClicks: number
}

type Activity = {
  id: string
  admin_id: string | null
  admin_name: string | null
  action: string
  entity_type: string
  entity_id: string | null
  entity_label: string | null
  details: Record<string, any> | null
  created_at: string
}

type FeedEntry = {
  id: string
  source: "admin" | "listing_event"
  group: string
  action: string
  label: string
  icon: string
  color: string
  entity_type: string
  entity_id: string | null
  entity_label: string | null
  actor_label: string
  phone_number?: string | null
  details: Record<string, any> | null
  created_at: string
}

type RecentView = {
  id: string
  path: string
  created_at: string
}

type Stats = {
  users: number
  listings: number
  activeListings: number
  pausedListings: number
  soldListings: number
  pendingReports: number
  conversations: number
  websiteViews: number
  websiteViewsToday: number
  callClicksTotal: number
  callClicksToday: number
  aiMessagesToday: number
  aiGuestToday: number
  aiRegisteredToday: number
  aiDailyTrend: AiDailyPoint[]
}

const ACTION_META: Record<string, { label: string; icon: string; color: string; group: string }> = {
  "user.suspend": { label: "Yahagaritse umukoresha", icon: "🚫", color: "rose", group: "user" },
  "user.unsuspend": { label: "Yongeye gufungura umukoresha", icon: "✅", color: "emerald", group: "user" },
  "user.role_change": { label: "Yahinduye role y'umukoresha", icon: "🛡️", color: "purple", group: "user" },
  "listing.pause": { label: "Yahagaritse listing", icon: "⏸️", color: "amber", group: "listing" },
  "listing.active": { label: "Yongeye gufungura listing", icon: "▶️", color: "emerald", group: "listing" },
  "listing.delete": { label: "Yasibye listing", icon: "🗑️", color: "rose", group: "listing" },
  "report.resolve": { label: "Yakemuye report", icon: "✓", color: "emerald", group: "report" },
  "report.bulk_delete": { label: "Yasibye reports nyinshi", icon: "🗑️", color: "rose", group: "report" },
  "category.create": { label: "Yongeyeho category", icon: "➕", color: "emerald", group: "category" },
  "category.update": { label: "Yahinduye category", icon: "✏️", color: "blue", group: "category" },
  "category.delete": { label: "Yasibye category", icon: "🗑️", color: "rose", group: "category" },
  "conversation.admin_reply": { label: "Yasubije mu kiganiro", icon: "💬", color: "purple", group: "conversation" },
  "conversation.delete": { label: "Yasibye ikiganiro", icon: "🗑️", color: "rose", group: "conversation" },
  "notification.broadcast": { label: "Yohereje notification", icon: "📣", color: "blue", group: "system" },
  "notification.delete": { label: "Yasibye notification", icon: "🗑️", color: "rose", group: "system" },
}

const EVENT_META: Record<string, { label: string; icon: string; color: string; group: string }> = {
  call_click: { label: "Yahamagaye listing (Hamagara)", icon: "📞", color: "blue", group: "calls" },
  phone_copy: { label: "Yakopeje nimero ya telefoni", icon: "📋", color: "purple", group: "calls" },
  chat_start: { label: "Yatangiye ikiganiro (Nyandikira)", icon: "💬", color: "emerald", group: "conversation" },
  report_submit: { label: "Yatanze raporo kuri listing", icon: "🚩", color: "rose", group: "report" },
  favorite_add: { label: "Yabitse listing mu byo akunda", icon: "❤️", color: "amber", group: "listing" },
}

const COLOR_MAP: Record<string, string> = {
  rose: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:ring-rose-500/20",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20",
  purple: "bg-purple-50 text-purple-700 ring-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:ring-purple-500/20",
  amber: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20",
  blue: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/20",
  slate: "bg-slate-50 text-slate-600 ring-slate-200 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10",
}

const ACTIVITY_GROUPS = [
  { key: "all", label: "Zose", icon: "📋" },
  { key: "calls", label: "Calls", icon: "📞" },
  { key: "user", label: "Users", icon: "👥" },
  { key: "listing", label: "Listings", icon: "🏷️" },
  { key: "report", label: "Reports", icon: "🚩" },
  { key: "category", label: "Categories", icon: "📂" },
  { key: "conversation", label: "Chats", icon: "💬" },
  { key: "system", label: "System", icon: "🔔" },
]

function toKigaliDateKey(isoOrDate: string | Date): string {
  const d = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Kigali",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d)
}

function formatRelativeActivity(dateStr: string): string {
  const d = new Date(dateStr)
  const diffMs = Date.now() - d.getTime()
  const mins = Math.floor(diffMs / 60000)
  const hours = Math.floor(diffMs / 3600000)
  const days = Math.floor(diffMs / 86400000)

  if (mins < 1) return "Ubu"
  if (mins < 60) return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return d.toLocaleString("rw-RW", { dateStyle: "medium", timeStyle: "short" })
}

function StatCard({
  icon,
  label,
  value,
  description,
  alert = false,
  gradient = "from-slate-100 to-slate-200",
}: {
  icon: string
  label: string
  value: number
  description: string
  alert?: boolean
  gradient?: string
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border bg-white/80 p-5 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-md dark:bg-[#0f1716]/80 ${
        alert && value > 0
          ? "border-rose-200 dark:border-rose-500/30"
          : "border-slate-200/80 dark:border-white/10"
      }`}
    >
      {alert && value > 0 && (
        <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-rose-500/10 blur-xl" />
      )}

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <p
            className={`mt-2 text-3xl font-black tracking-tight ${
              alert && value > 0
                ? "text-rose-600 dark:text-rose-400"
                : "text-slate-900 dark:text-white"
            }`}
          >
            {value.toLocaleString()}
          </p>
          <p className="mt-1 truncate text-[11px] font-medium text-slate-400">{description}</p>
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-xl shadow-sm ring-1 ring-white/50 dark:ring-white/10`}
        >
          {icon}
        </div>
      </div>
    </div>
  )
}

function StatusBar({
  label,
  value,
  total,
  color,
}: {
  label: string
  value: number
  total: number
  color: string
}) {
  const percentage = total > 0 ? Math.min(100, Math.round((value / total) * 100)) : 0

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-bold text-slate-700 dark:text-slate-300">{label}</span>
        <span className="font-black text-slate-900 dark:text-white">
          {value.toLocaleString()}{" "}
          <span className="text-xs font-bold text-slate-400">({percentage}%)</span>
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
        <div
          className={`h-full rounded-full ${color} transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const activeUserIdRef = useRef<string | null>(null)
  const channelRef = useRef<any>(null)

  const [stats, setStats] = useState<Stats>({
    users: 0,
    listings: 0,
    activeListings: 0,
    pausedListings: 0,
    soldListings: 0,
    pendingReports: 0,
    conversations: 0,
    websiteViews: 0,
    websiteViewsToday: 0,
    callClicksTotal: 0,
    callClicksToday: 0,
    aiMessagesToday: 0,
    aiGuestToday: 0,
    aiRegisteredToday: 0,
    aiDailyTrend: [],
  })

  const [activities, setActivities] = useState<Activity[]>([])
  const [listingEvents, setListingEvents] = useState<ListingEventRow[]>([])
  const [profilesMap, setProfilesMap] = useState<Record<string, string>>({})
  const [listingsMap, setListingsMap] = useState<Record<string, string>>({})
  const [recentViews, setRecentViews] = useState<RecentView[]>([])
  const [activitySearch, setActivitySearch] = useState("")
  const [activityGroup, setActivityGroup] = useState("all")
  const [trendMode, setTrendMode] = useState<"both" | "ai" | "views" | "calls">("both")
  const [liveFeed, setLiveFeed] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())
  const [, forceTick] = useState(0)

  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState("")

  async function loadAiUsageStats(): Promise<{
    aiMessagesToday: number
    aiGuestToday: number
    aiRegisteredToday: number
    aiDailyTrend: AiDailyPoint[]
    warning?: string
  }> {
    const empty = {
      aiMessagesToday: 0,
      aiGuestToday: 0,
      aiRegisteredToday: 0,
      aiDailyTrend: [] as AiDailyPoint[],
    }

    let rpcRes = await supabase.rpc("get_admin_ai_usage_stats", { p_days: 14 })
    if (rpcRes.error && /function|argument|signature/i.test(rpcRes.error.message)) {
      rpcRes = await supabase.rpc("get_admin_ai_usage_stats")
    }

    const { data, error: rpcError } = rpcRes
    if (rpcError) {
      console.error("get_admin_ai_usage_stats RPC error:", rpcError)
      return { ...empty, warning: `AI usage RPC: ${rpcError.message}` }
    }

    const row = Array.isArray(data) ? data[0] : data
    if (!row) {
      return { ...empty, warning: "AI usage RPC returned an empty row set." }
    }

    const trendRaw = Array.isArray(row?.daily_trend) ? row.daily_trend : []
    const aiDailyTrend: AiDailyPoint[] = trendRaw.map((pt: any) => ({
      usage_date: String(pt?.usage_date || ""),
      total_messages: Number(pt?.total_messages ?? 0),
      guest_messages: Number(pt?.guest_messages ?? 0),
      registered_messages: Number(pt?.registered_messages ?? 0),
    }))

    return {
      aiMessagesToday: Number(row?.total_messages_today ?? 0),
      aiGuestToday: Number(row?.guest_messages_today ?? 0),
      aiRegisteredToday: Number(row?.registered_messages_today ?? 0),
      aiDailyTrend,
    }
  }

  const loadStats = useCallback(async (mounted = true) => {
    const fourteenDaysAgo = new Date()
    fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14)

    const [
      usersResult,
      listingsResult,
      activeListingsResult,
      pausedListingsResult,
      soldListingsResult,
      pendingReportsResult,
      conversationsResult,
      pageViewsCountResult,
      callClicksCountResult,
      recentViewsResult,
      recentEventsResult,
      activityResult,
      aiUsageResult,
    ] = await Promise.all([
      supabase.from("profiles").select("id", { count: "exact", head: true }),
      supabase.from("listings").select("id", { count: "exact", head: true }),
      supabase.from("listings").select("id", { count: "exact", head: true }).eq("status", "active"),
      supabase.from("listings").select("id", { count: "exact", head: true }).eq("status", "paused"),
      supabase.from("listings").select("id", { count: "exact", head: true }).eq("status", "sold"),
      supabase.from("reports").select("id", { count: "exact", head: true }).eq("status", "pending"),
      supabase.from("conversations").select("id", { count: "exact", head: true }),
      supabase.from("page_views").select("id", { count: "exact", head: true }),
      supabase
        .from("listing_events")
        .select("id", { count: "exact", head: true })
        .eq("event_type", "call_click"),
      supabase
        .from("page_views")
        .select("id, path, created_at")
        .gte("created_at", fourteenDaysAgo.toISOString())
        .order("created_at", { ascending: false })
        .limit(2000),
      supabase
        .from("listing_events")
        .select("*")
        .in("event_type", ["call_click", "phone_copy", "chat_start", "report_submit", "favorite_add"])
        .gte("created_at", fourteenDaysAgo.toISOString())
        .order("created_at", { ascending: false })
        .limit(500),
      supabase
        .from("admin_activity_log")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(40),
      loadAiUsageStats(),
    ])

    if (!mounted) return

    const coreChecks = [
      { name: "Users", result: usersResult },
      { name: "Listings", result: listingsResult },
      { name: "Active listings", result: activeListingsResult },
      { name: "Paused listings", result: pausedListingsResult },
      { name: "Sold listings", result: soldListingsResult },
      { name: "Pending reports", result: pendingReportsResult },
      { name: "Conversations", result: conversationsResult },
    ]

    const failed = coreChecks.find((item) => item.result.error)
    if (failed?.result.error) {
      throw new Error(`${failed.name}: ${failed.result.error.message}`)
    }

    const warnings: string[] = []
    const todayKigali = toKigaliDateKey(new Date())
    const viewsRows = (recentViewsResult.data || []) as RecentView[]
    const todayViewsCount = viewsRows.filter((v) => toKigaliDateKey(v.created_at) === todayKigali).length

    const eventsRows = (recentEventsResult.data || []) as ListingEventRow[]
    const todayCallClicks = eventsRows.filter(
      (ev) => ev.event_type === "call_click" && toKigaliDateKey(ev.created_at) === todayKigali
    ).length

    let websiteViews = 0
    if (pageViewsCountResult.error) {
      console.warn("page_views count error:", pageViewsCountResult.error.message)
      warnings.push(`page_views: ${pageViewsCountResult.error.message}`)
    } else {
      websiteViews = pageViewsCountResult.count ?? 0
    }

    if (callClicksCountResult.error) {
      warnings.push(`listing_events: ${callClicksCountResult.error.message}`)
    } else {
      setListingEvents(eventsRows)
    }

    if (recentViewsResult.error) {
      warnings.push(`page_views trend: ${recentViewsResult.error.message}`)
    }

    if (activityResult.error) {
      warnings.push(`admin_activity_log: ${activityResult.error.message}`)
    } else {
      setActivities((activityResult.data || []) as Activity[])
    }

    const actorIds = Array.from(
      new Set(eventsRows.map((e) => e.actor_id).filter(Boolean) as string[])
    )
    const listingIds = Array.from(
      new Set(eventsRows.map((e) => e.listing_id).filter(Boolean) as string[])
    )

    if (actorIds.length > 0) {
      const { data: profs } = await supabase
        .from("profiles")
        .select("id, full_name")
        .in("id", actorIds)
      const nextProfiles: Record<string, string> = {}
      for (const p of profs || []) {
        if (p.full_name) nextProfiles[p.id] = p.full_name
      }
      setProfilesMap(nextProfiles)
    }

    if (listingIds.length > 0) {
      const { data: lsts } = await supabase
        .from("listings")
        .select("id, title")
        .in("id", listingIds)
      const nextListings: Record<string, string> = {}
      for (const l of lsts || []) {
        nextListings[l.id] = l.title
      }
      setListingsMap(nextListings)
    }

    const { warning: aiWarning, ...aiUsageMetrics } = aiUsageResult
    if (aiWarning) warnings.push(aiWarning)

    setRecentViews(viewsRows)
    setError(warnings.join(" | "))
    setLastUpdated(new Date())

    setStats({
      users: usersResult.count ?? 0,
      listings: listingsResult.count ?? 0,
      activeListings: activeListingsResult.count ?? 0,
      pausedListings: pausedListingsResult.count ?? 0,
      soldListings: soldListingsResult.count ?? 0,
      pendingReports: pendingReportsResult.count ?? 0,
      conversations: conversationsResult.count ?? 0,
      websiteViews,
      websiteViewsToday: todayViewsCount,
      callClicksTotal: callClicksCountResult.count ?? 0,
      callClicksToday: todayCallClicks,
      ...aiUsageMetrics,
    })
  }, [])

  useEffect(() => {
    let mounted = true

    async function verifyAdminAndLoad(userId: string) {
      if (activeUserIdRef.current === userId && !loading) return
      activeUserIdRef.current = userId

      try {
        setError("")
        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("id, full_name, role, is_active")
          .eq("id", userId)
          .maybeSingle()

        if (!mounted) return
        if (profileError) throw new Error(`Profile error: ${profileError.message}`)
        if (!profile) throw new Error("Nta profile yabonetse kuri uyu mukoresha.")
        if (profile.role !== "admin")
          throw new Error(`Uyu mukoresha ntabwo ari admin. Role: ${profile.role}`)
        if (profile.is_active === false) throw new Error("Iyi admin account yarahagaritswe.")

        await loadStats(mounted)
      } catch (err) {
        if (!mounted) return
        console.error("ADMIN DASHBOARD ERROR:", err)
        setError(err instanceof Error ? err.message : "Habaye ikibazo mu gufungura Admin Dashboard.")
      } finally {
        if (mounted) {
          setLoading(false)
          setRefreshing(false)
        }
      }
    }

    async function initAuth() {
      const { data, error: sessionError } = await supabase.auth.getSession()
      if (!mounted) return

      if (sessionError) {
        setError(`Auth error: ${sessionError.message}`)
        setLoading(false)
        return
      }

      const user = data.session?.user
      if (!user) {
        setLoading(false)
        navigate("/login", { replace: true })
        return
      }

      await verifyAdminAndLoad(user.id)
    }

    void initAuth()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return
      if (event === "SIGNED_OUT" || !session?.user) {
        activeUserIdRef.current = null
        setLoading(false)
        navigate("/login", { replace: true })
        return
      }
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "USER_UPDATED") {
        void verifyAdminAndLoad(session.user.id)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [loadStats, loading, navigate])

  useEffect(() => {
    if (channelRef.current) {
      supabase.removeChannel(channelRef.current)
      channelRef.current = null
    }
    if (!liveFeed) return

    const channel = supabase
      .channel("admin-dashboard-live")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "admin_activity_log" },
        (payload) => {
          setActivities((curr) => [payload.new as Activity, ...curr].slice(0, 40))
          setLastUpdated(new Date())
        }
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "listing_events" },
        async (payload) => {
          const ev = payload.new as ListingEventRow
          if (!["call_click", "phone_copy", "chat_start", "report_submit", "favorite_add"].includes(ev.event_type)) {
            return
          }

          const todayKigali = toKigaliDateKey(new Date())
          setListingEvents((curr) => [ev, ...curr].slice(0, 500))
          if (ev.event_type === "call_click") {
            setStats((curr) => ({
              ...curr,
              callClicksTotal: curr.callClicksTotal + 1,
              callClicksToday:
                toKigaliDateKey(ev.created_at) === todayKigali
                  ? curr.callClicksToday + 1
                  : curr.callClicksToday,
            }))
          }
          setLastUpdated(new Date())

          if (ev.actor_id) {
            const { data: prof } = await supabase
              .from("profiles")
              .select("id, full_name")
              .eq("id", ev.actor_id)
              .maybeSingle()
            if (prof?.full_name) {
              setProfilesMap((m) => ({ ...m, [prof.id]: prof.full_name! }))
            }
          }
          if (ev.listing_id) {
            const { data: lst } = await supabase
              .from("listings")
              .select("id, title")
              .eq("id", ev.listing_id)
              .maybeSingle()
            if (lst?.title) {
              setListingsMap((m) => ({ ...m, [lst.id]: lst.title }))
            }
          }
        }
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "page_views" },
        (payload) => {
          const row = payload.new as RecentView
          const todayKigali = toKigaliDateKey(new Date())
          setRecentViews((curr) => [row, ...curr].slice(0, 2000))
          setStats((curr) => ({
            ...curr,
            websiteViews: curr.websiteViews + 1,
            websiteViewsToday:
              toKigaliDateKey(row.created_at) === todayKigali
                ? curr.websiteViewsToday + 1
                : curr.websiteViewsToday,
          }))
          setLastUpdated(new Date())
        }
      )
      .subscribe()

    channelRef.current = channel
    return () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current)
      }
    }
  }, [liveFeed])

  useEffect(() => {
    const timer = window.setInterval(() => forceTick((n) => n + 1), 15000)
    return () => window.clearInterval(timer)
  }, [])

  async function handleRefresh() {
    setRefreshing(true)
    try {
      setError("")
      const { data, error: sessionError } = await supabase.auth.getSession()
      if (sessionError) throw new Error(`Auth error: ${sessionError.message}`)
      if (!data.session?.user) {
        navigate("/login", { replace: true })
        return
      }
      await loadStats(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Stats ntizashoboye kuvugururwa.")
    } finally {
      setRefreshing(false)
    }
  }

  const combinedTrend = useMemo<CombinedTrendPoint[]>(() => {
    const map = new Map<string, CombinedTrendPoint>()

    for (let i = 13; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = toKigaliDateKey(d)
      map.set(key, {
        date: key.slice(5),
        aiTotal: 0,
        aiGuest: 0,
        aiRegistered: 0,
        pageViews: 0,
        callClicks: 0,
      })
    }

    stats.aiDailyTrend.forEach((pt) => {
      const bucket = map.get(pt.usage_date)
      if (bucket) {
        bucket.aiTotal = pt.total_messages
        bucket.aiGuest = pt.guest_messages
        bucket.aiRegistered = pt.registered_messages
      }
    })

    recentViews.forEach((v) => {
      const bucket = map.get(toKigaliDateKey(v.created_at))
      if (bucket) bucket.pageViews += 1
    })

    listingEvents.forEach((ev) => {
      if (ev.event_type !== "call_click") return
      const bucket = map.get(toKigaliDateKey(ev.created_at))
      if (bucket) bucket.callClicks += 1
    })

    return Array.from(map.values())
  }, [recentViews, stats.aiDailyTrend, listingEvents])

  const topPaths = useMemo(() => {
    const counts = new Map<string, number>()
    recentViews.forEach((v) => {
      counts.set(v.path, (counts.get(v.path) || 0) + 1)
    })
    return Array.from(counts.entries())
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }, [recentViews])

  const unifiedFeed = useMemo<FeedEntry[]>(() => {
    const adminEntries: FeedEntry[] = activities.map((activity) => {
      const meta = ACTION_META[activity.action] || {
        label: activity.action,
        icon: "•",
        color: "slate",
        group: "system",
      }
      return {
        id: `admin-${activity.id}`,
        source: "admin",
        group: meta.group,
        action: activity.action,
        label: meta.label,
        icon: meta.icon,
        color: meta.color,
        entity_type: activity.entity_type,
        entity_id: activity.entity_id,
        entity_label: activity.entity_label,
        actor_label: activity.admin_name || "Admin",
        details: activity.details,
        created_at: activity.created_at,
      }
    })

    const eventEntries: FeedEntry[] = listingEvents.map((ev) => {
      const meta = EVENT_META[ev.event_type] || {
        label: ev.event_type,
        icon: "📌",
        color: "slate",
        group: "listing",
      }
      const actorName = ev.actor_id
        ? profilesMap[ev.actor_id] || ev.actor_id.slice(0, 8)
        : "Guest"
      const listingTitle = listingsMap[ev.listing_id] || `Listing ${ev.listing_id.slice(0, 8)}`

      return {
        id: `event-${ev.id}`,
        source: "listing_event",
        group: meta.group,
        action: ev.event_type,
        label: meta.label,
        icon: meta.icon,
        color: meta.color,
        entity_type: "listing",
        entity_id: ev.listing_id,
        entity_label: listingTitle,
        actor_label: `${actorName} (${ev.actor_role})`,
        phone_number: ev.phone_number,
        details: ev.metadata,
        created_at: ev.created_at,
      }
    })

    return [...eventEntries, ...adminEntries].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
  }, [activities, listingEvents, profilesMap, listingsMap])

  const filteredActivities = useMemo(() => {
    const q = activitySearch.trim().toLowerCase()
    return unifiedFeed.filter((item) => {
      const matchesGroup = activityGroup === "all" || item.group === activityGroup
      if (!matchesGroup) return false
      if (!q) return true
      return (
        item.actor_label.toLowerCase().includes(q) ||
        (item.entity_label || "").toLowerCase().includes(q) ||
        (item.phone_number || "").toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q) ||
        item.entity_type.toLowerCase().includes(q)
      )
    })
  }, [unifiedFeed, activityGroup, activitySearch])

  const listingStatusTotal = stats.activeListings + stats.pausedListings + stats.soldListings

  const updatedLabel = useMemo(() => {
    const secs = Math.floor((Date.now() - lastUpdated.getTime()) / 1000)
    if (secs < 10) return "just now"
    if (secs < 60) return `${secs}s ago`
    return `${Math.floor(secs / 60)}m ago`
  }, [lastUpdated])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-72 animate-pulse rounded-lg bg-slate-200 dark:bg-white/10" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="h-32 animate-pulse rounded-2xl bg-white dark:bg-white/5" />
          ))}
        </div>
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="h-72 animate-pulse rounded-2xl bg-white dark:bg-white/5 xl:col-span-2" />
          <div className="h-72 animate-pulse rounded-2xl bg-white dark:bg-white/5" />
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1500px] space-y-6">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Murakaza neza muri Admin Center 👋
            </h1>
            <button
              onClick={() => setLiveFeed((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider transition ${
                liveFeed
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20"
                  : "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${liveFeed ? "animate-pulse bg-emerald-500" : "bg-slate-400"}`} />
              {liveFeed ? "Live" : "Paused"}
            </button>
          </div>
          <p className="mt-2 max-w-2xl text-sm font-medium text-slate-500 dark:text-slate-400">
            Reba uko marketplace ihagaze, call clicks, AI usage, views n'ibikeneye moderation. · Updated {updatedLabel}
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
        >
          <svg
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>
          {refreshing ? "Biravugurura..." : "Refresh Data"}
        </button>
      </div>

      {/* ERROR / WARNING BANNER */}
      {error && (
        <div className="flex items-start justify-between gap-4 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400">
          <div className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            <div>
              <p className="font-bold">Habaye ikibazo / Telemetry warning</p>
              <p className="mt-1 break-words">{error}</p>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-rose-700 shadow-sm transition hover:bg-rose-100 dark:bg-rose-500/20 dark:text-rose-300"
          >
            Ongera
          </button>
        </div>
      )}

      {/* TOP STATS GRID — 6 cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard icon="👥" label="Users" value={stats.users} description="Abakoresha bose" gradient="from-blue-100 to-indigo-200" />
        <StatCard icon="🏷️" label="Listings" value={stats.listings} description="Amatangazo yose" gradient="from-emerald-100 to-teal-200" />
        <StatCard icon="💬" label="Conversations" value={stats.conversations} description="Ibiganiro byose" gradient="from-purple-100 to-fuchsia-200" />
        <StatCard icon="🚩" label="Pending Reports" value={stats.pendingReports} description="Zitegereje action" alert gradient="from-rose-100 to-red-200" />
        <StatCard
          icon="📞"
          label="Call Clicks"
          value={stats.callClicksTotal}
          description={`${stats.callClicksToday.toLocaleString()} uyu munsi (Kigali)`}
          gradient="from-sky-100 to-blue-200"
        />
        <StatCard
          icon="👁"
          label="Website Views"
          value={stats.websiteViews}
          description={`${stats.websiteViewsToday.toLocaleString()} uyu munsi (Kigali)`}
          gradient="from-orange-100 to-amber-200"
        />
      </div>

      {/* AI USAGE (AFRICA/KIGALI) */}
      <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#0f1716]/80">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">AI Usage (Africa/Kigali)</h3>
            <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
              Uko ubutumwa bwa AI bw'uyu munsi bukoreshwa n'abashyitsi n'abafite konti.
            </p>
          </div>
          <span className="inline-flex w-fit rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-black text-slate-600 dark:bg-white/10 dark:text-slate-300">
            Reset: 00:00 Kigali
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <StatCard icon="🤖" label="AI Messages Today" value={stats.aiMessagesToday} description="Ubutumwa bwose bwa AI uyu munsi" gradient="from-sky-100 to-cyan-200" />
          <StatCard icon="👤" label="Guest Messages Today" value={stats.aiGuestToday} description="Abashyitsi (5 / day limit)" gradient="from-amber-100 to-yellow-200" />
          <StatCard icon="✅" label="Registered Messages Today" value={stats.aiRegisteredToday} description="Abafite konti (10 / day limit)" gradient="from-emerald-100 to-green-200" />
        </div>
      </div>

      {/* TRENDS + TOP PATHS */}
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#0f1716]/80 xl:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">AI, Calls & Page Views Trend (14d)</h3>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                Daily telemetry aggregated by Africa/Kigali date.
              </p>
            </div>
            <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 dark:bg-white/5">
              {(
                [
                  ["both", "Both"],
                  ["calls", "Calls"],
                  ["views", "Views"],
                  ["ai", "AI"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setTrendMode(key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    trendMode === key
                      ? "bg-white text-slate-900 shadow-sm dark:bg-[#10b981] dark:text-white"
                      : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={combinedTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    background: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                />
                {(trendMode === "both" || trendMode === "views") && (
                  <Area
                    type="monotone"
                    dataKey="pageViews"
                    name="Page Views"
                    stroke="#f97316"
                    fill="#f97316"
                    fillOpacity={0.14}
                    strokeWidth={2.2}
                  />
                )}
                {(trendMode === "both" || trendMode === "calls") && (
                  <Area
                    type="monotone"
                    dataKey="callClicks"
                    name="Call Clicks"
                    stroke="#3b708b"
                    fill="#3b708b"
                    fillOpacity={0.16}
                    strokeWidth={2.2}
                  />
                )}
                {(trendMode === "both" || trendMode === "ai") && (
                  <Area
                    type="monotone"
                    dataKey="aiTotal"
                    name="AI Messages"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.18}
                    strokeWidth={2.2}
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#0f1716]/80">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Top Visited Paths</h3>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">Last 14 days</p>
            </div>
            <Link to="/admin/analytics" className="text-xs font-black text-[#059669] hover:underline dark:text-[#34d399]">
              Analytics →
            </Link>
          </div>

          {topPaths.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-200 py-14 text-center text-sm text-slate-400 dark:border-white/10">
              Nta page views ziraboneka.
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {topPaths.map((item, idx) => {
                const max = topPaths[0]?.count || 1
                const pct = Math.round((item.count / max) * 100)
                return (
                  <div key={item.path}>
                    <div className="mb-1 flex items-center justify-between text-xs font-bold">
                      <span className="truncate text-slate-700 dark:text-slate-300">
                        {idx + 1}. {item.path}
                      </span>
                      <span className="shrink-0 text-slate-400">{item.count.toLocaleString()}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-500" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* MIDDLE GRID: LISTINGS + MODERATION */}
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#0f1716]/80 xl:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Listings Overview</h3>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                Uko listings zihagaze muri system ubu.
              </p>
            </div>
            <div className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-black text-slate-600 dark:bg-white/10 dark:text-slate-300">
              {stats.listings.toLocaleString()} total
            </div>
          </div>

          <div className="mt-8 space-y-6">
            <StatusBar label="Active" value={stats.activeListings} total={listingStatusTotal} color="bg-[#10b981]" />
            <StatusBar label="Paused" value={stats.pausedListings} total={listingStatusTotal} color="bg-[#f59e0b]" />
            <StatusBar label="Sold" value={stats.soldListings} total={listingStatusTotal} color="bg-[#475569]" />
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-white/5 dark:bg-white/[0.02]">
              <p className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Active</p>
              <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white">{stats.activeListings.toLocaleString()}</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-white/5 dark:bg-white/[0.02]">
              <p className="text-[10px] font-black uppercase tracking-wider text-amber-500">Paused</p>
              <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white">{stats.pausedListings.toLocaleString()}</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-white/5 dark:bg-white/[0.02]">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Sold</p>
              <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white">{stats.soldListings.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div
          className={`rounded-2xl border p-6 shadow-sm backdrop-blur-sm ${
            stats.pendingReports > 0
              ? "border-rose-200 bg-rose-50/50 dark:border-rose-500/30 dark:bg-rose-500/5"
              : "border-slate-200/80 bg-white/80 dark:border-white/10 dark:bg-[#0f1716]/80"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Moderation</h3>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">Ibikorwa bisaba attention.</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400">
              🚩
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-5 dark:border-white/5 dark:bg-[#0f1716]">
            <p className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Pending Reports</p>
            <p className={`mt-2 text-4xl font-black tracking-tight ${stats.pendingReports > 0 ? "text-rose-600 dark:text-rose-400" : "text-slate-900 dark:text-white"}`}>
              {stats.pendingReports.toLocaleString()}
            </p>
            <p className="mt-2 text-[11px] font-medium leading-5 text-slate-500">
              {stats.pendingReports > 0 ? "Hari reports zitegereje gufatirwa icyemezo." : "Nta kibazo kirimo. Byose birimo gukora neza."}
            </p>
          </div>

          <Link
            to="/admin/reports"
            className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black transition ${
              stats.pendingReports > 0
                ? "bg-rose-600 text-white hover:bg-rose-700"
                : "bg-[#475569] text-white hover:bg-[#334155] dark:bg-[#10b981] dark:hover:bg-[#059669]"
            }`}
          >
            Genda kuri Reports →
          </Link>
        </div>
      </div>

      {/* FILTERABLE LIVE ACTIVITY FEED */}
      <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#0f1716]/80">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">Platform Activity Feed</h3>
            <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
              Live call clicks, buyer interactions, n'ibyakozwe n'abayobozi muri system.
            </p>
          </div>
          <Link to="/admin/activity" className="text-xs font-black text-[#059669] hover:underline dark:text-[#34d399]">
            Full Activity Log →
          </Link>
        </div>

        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center">
          <input
            value={activitySearch}
            onChange={(e) => setActivitySearch(e.target.value)}
            placeholder="Shakisha caller, listing, nimero, action, cyangwa admin..."
            className="flex-1 rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-2 text-sm font-semibold outline-none focus:border-[#10b981] focus:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
          />
          <div className="flex gap-1 overflow-x-auto rounded-xl bg-slate-100/80 p-1 dark:bg-white/5">
            {ACTIVITY_GROUPS.map((g) => (
              <button
                key={g.key}
                onClick={() => setActivityGroup(g.key)}
                className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  activityGroup === g.key
                    ? "bg-white text-slate-900 shadow-sm dark:bg-[#10b981] dark:text-white"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400"
                }`}
              >
                <span>{g.icon}</span>
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {filteredActivities.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-400 dark:border-white/10">
            Nta bikorwa bihuye na filter yawe.
          </div>
        ) : (
          <div className="mt-4 space-y-2">
            {filteredActivities.slice(0, 16).map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3.5 dark:border-white/5 dark:bg-white/[0.02]"
              >
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-base ring-1 ${COLOR_MAP[activity.color]}`}>
                  {activity.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{activity.label}</p>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      {activity.source === "listing_event" ? "CALL / EVENT" : activity.entity_type}
                    </span>
                  </div>
                  {activity.entity_label && (
                    <p className="mt-0.5 truncate text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <span className="text-slate-400">Target:</span>{" "}
                      {activity.entity_type === "listing" && activity.entity_id ? (
                        <Link
                          to={`/listing/${activity.entity_id}`}
                          className="text-[#3B708B] hover:underline dark:text-[#7BB2C7]"
                        >
                          {activity.entity_label}
                        </Link>
                      ) : (
                        activity.entity_label
                      )}
                    </p>
                  )}
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] font-medium text-slate-400">
                    <span>👤 {activity.actor_label}</span>
                    {activity.phone_number && <span>📞 {activity.phone_number}</span>}
                    <span>•</span>
                    <span>{formatRelativeActivity(activity.created_at)}</span>
                    {activity.details && Object.keys(activity.details).length > 0 && (
                      <details className="cursor-pointer">
                        <summary className="inline font-bold text-[#059669] hover:underline dark:text-[#34d399]">
                          details
                        </summary>
                        <pre className="mt-1 max-w-full overflow-x-auto rounded-lg bg-slate-50 p-2 font-mono text-[10px] text-slate-600 dark:bg-white/5 dark:text-slate-300">
                          {JSON.stringify(activity.details, null, 2)}
                        </pre>
                      </details>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* QUICK ACTIONS */}
      <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#0f1716]/80">
        <div>
          <h3 className="text-lg font-black text-slate-900 dark:text-white">Quick Actions</h3>
          <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
            Ahantu h'ingenzi ushobora kujya uhita ugenzura.
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link to="/admin/users" className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-1 hover:border-[#10b981]/40 hover:shadow-md dark:border-white/10 dark:bg-white/5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl dark:bg-blue-500/20">👥</div>
            <div className="mt-4">
              <p className="text-sm font-black text-slate-900 dark:text-white">Manage Users</p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">Reba no guhindura roles</p>
            </div>
          </Link>
          <Link to="/admin/listings" className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-1 hover:border-[#10b981]/40 hover:shadow-md dark:border-white/10 dark:bg-white/5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-xl dark:bg-emerald-500/20">🏷️</div>
            <div className="mt-4">
              <p className="text-sm font-black text-slate-900 dark:text-white">Manage Listings</p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">Genzura amatangazo yose</p>
            </div>
          </Link>
          <Link to="/admin/categories" className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-1 hover:border-[#10b981]/40 hover:shadow-md dark:border-white/10 dark:bg-white/5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-xl dark:bg-amber-500/20">📂</div>
            <div className="mt-4">
              <p className="text-sm font-black text-slate-900 dark:text-white">Categories</p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">Cunga ibyiciro by'isoko</p>
            </div>
          </Link>
          <Link to="/admin/reports" className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-1 hover:border-rose-500/40 hover:shadow-md dark:border-white/10 dark:bg-white/5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-xl dark:bg-rose-500/20">🚩</div>
            <div className="mt-4">
              <p className="text-sm font-black text-slate-900 dark:text-white">Manage Reports</p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">Reba ibibazo by'abakoresha</p>
            </div>
          </Link>
        </div>
      </div>

      <footer className="pb-4 text-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
        KUGURISHA.COM · Admin Control Center
      </footer>
    </div>
  )
}