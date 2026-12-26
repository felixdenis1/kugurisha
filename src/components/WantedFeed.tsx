import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { supabase } from "../services/supabase"

type WantedAd = {
  id: string
  user_id: string
  title: string
  description: string | null
  category_id: string | null
  budget_min: number | null
  budget_max: number | null
  currency: string
  created_at: string
  profiles: { full_name: string | null } | null
  categories: { name: string } | null
}

function timeAgo(iso: string, now: number): string {
  const diff = Math.max(0, Math.floor((now - new Date(iso).getTime()) / 1000))
  if (diff < 60) return "ubu"
  const min = Math.floor(diff / 60)
  if (min < 60) return `${min}m ishize`
  const hr = Math.floor(min / 60)
  if (hr < 24) return `${hr}h ishize`
  const d = Math.floor(hr / 24)
  return `${d}d ishize`
}

function displayName(ad: WantedAd): string {
  const full = ad.profiles?.full_name?.trim() || ""
  if (!full) return "Umuguzi"
  const parts = full.split(/\s+/)
  if (parts.length === 1) return parts[0]
  return `${parts[0]} ${parts[parts.length - 1][0]}.`
}

function formatBudget(ad: WantedAd): string {
  const fmt = (n: number) => `${n.toLocaleString("en-US")}`
  if (ad.budget_min && ad.budget_max) {
    return `${fmt(ad.budget_min)} – ${fmt(ad.budget_max)} ${ad.currency}`
  }
  if (ad.budget_max) return `Munsi ya ${fmt(ad.budget_max)} ${ad.currency}`
  if (ad.budget_min) return `Hejuru ya ${fmt(ad.budget_min)} ${ad.currency}`
  return "Igiciro kigaragara"
}

export default function WantedFeed({ limit }: { limit?: number }) {
  const [ads, setAds] = useState<WantedAd[]>([])
  const [loading, setLoading] = useState(true)
  const [nowTick, setNowTick] = useState(Date.now())
  const [filterCategory, setFilterCategory] = useState("")
  const [currentUserId, setCurrentUserId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    void supabase.auth.getUser().then(({ data: { user } }) => {
      setCurrentUserId(user?.id ?? null)
    })
    void loadAds()

    const channel = supabase
      .channel("wanted-feed")
      .on("postgres_changes", { event: "*", schema: "public", table: "wanted_ads" }, () => void loadAds())
      .subscribe()
    const tick = setInterval(() => setNowTick(Date.now()), 30_000)
    return () => {
      clearInterval(tick)
      void supabase.removeChannel(channel)
    }
  }, [])

  async function loadAds() {
    try {
      const query = supabase
        .from("wanted_ads")
        .select(`
          id, user_id, title, description, category_id, budget_min, budget_max,
          currency, created_at,
          categories(name)
        `)
        .eq("status", "active")
        .order("created_at", { ascending: false })
      if (limit) query.limit(limit)
      const { data, error } = await query
      if (error) throw error

      const rows = data || []
      const userIds = [...new Set(rows.map((r: any) => r.user_id).filter(Boolean))]
      const profilesRes = userIds.length > 0
        ? await supabase.from("profiles").select("id, full_name").in("id", userIds)
        : { data: [] as { id: string; full_name: string | null }[] }

      const profileMap = new Map((profilesRes.data || []).map((p) => [p.id, p]))
      const enriched = rows.map((row: any) => {
        const profile = profileMap.get(row.user_id) ?? null
        const cat = Array.isArray(row.categories) ? row.categories[0] ?? null : row.categories ?? null
        return { ...row, profiles: profile, categories: cat }
      })
      setAds(enriched as WantedAd[])
    } catch (err) {
      console.error("WantedFeed load failed:", err)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Urashaka gusiba iki cyifuzo?")) return
    setDeletingId(id)
    const { error } = await supabase
      .from("wanted_ads")
      .delete()
      .eq("id", id)
      .eq("user_id", currentUserId)
    if (error) {
      console.error("Delete failed:", error)
      alert("Habaye ikibazo mu gusiba icyifuzo.")
    } else {
      setAds((prev) => prev.filter((ad) => ad.id !== id))
    }
    setDeletingId(null)
  }

  const categoriesInFeed = useMemo(() => {
    const map = new Map<string, string>()
    ads.forEach((a) => a.categories?.name && map.set(a.category_id || "", a.categories.name))
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }))
  }, [ads])

  const filtered = useMemo(
    () => (filterCategory ? ads.filter((a) => a.category_id === filterCategory) : ads),
    [ads, filterCategory],
  )

  return (
    <section className="relative isolate rounded-[28px] border border-white/80 bg-[#ECEEF1]/80 py-14 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_44px_-22px_rgba(15,23,42,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-[#10141C]/85 sm:py-20">
      <div className="pointer-events-none absolute -left-20 top-12 h-64 w-64 rounded-full bg-[#F55036]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-12 h-64 w-64 rounded-full bg-sky-400/12 blur-3xl dark:bg-sky-500/10" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          {/* LEFT DIV: Editorial Text */}
          <div className="flex flex-col justify-center lg:sticky lg:top-24">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/85 bg-white/75 px-3.5 py-1 shadow-xs backdrop-blur-md dark:border-white/10 dark:bg-white/5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F55036]" />
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-600 dark:text-zinc-300">
                Isoko ry&apos;ibyifuzo
              </span>
            </div>

            <h2 className="mt-5 text-[25px] font-bold leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-[32px]">
              Ese hari ikintu ushaka <br />
              <span className="relative inline-block text-[#F55036]">
                kuri make?
                <span className="absolute -bottom-1 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#F55036] via-[#FF8A75] to-transparent" />
              </span>
            </h2>

            <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 sm:text-[14.5px]">
              Ushobora kuba ufite ikintu ushaka kugura ariko kuri make; kivuge maze niba hari ugishoboye agishyireho mwumvikane.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/create-wanted-ad"
                className="inline-flex h-[42px] items-center justify-center gap-2 rounded-full bg-[#F55036] px-5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(245,80,54,0.5)] transition-all hover:bg-[#E03E25] active:scale-[0.98]"
              >
                
                Vuga icyo ushaka
              </Link>

              <Link
                to="/wanted"
                className="inline-flex h-[42px] items-center justify-center rounded-full border border-white/85 bg-white/80 px-5 text-[13.5px] font-semibold text-zinc-700 backdrop-blur-md transition-all hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
              >
                Ibyo bashaka
              </Link>
            </div>
          </div>

          {/* RIGHT DIV: The Feed */}
          <div className="flex min-w-0 flex-col">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <h3 className="text-[16px] font-bold tracking-tight text-zinc-900 dark:text-white">
                  Ibyifuzwa
                </h3>
                {!loading && (
                  <span className="rounded-full border border-white/80 bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 dark:border-white/10 dark:bg-white/10 dark:text-zinc-200">
                    {filtered.length}
                  </span>
                )}
              </div>
            </div>

            {/* Category Filters */}
            {categoriesInFeed.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setFilterCategory("")}
                  className={`rounded-full px-3.5 py-1 text-[11.5px] font-semibold transition ${
                    !filterCategory
                      ? "bg-[#F55036] text-white shadow-xs"
                      : "border border-white/80 bg-white/75 text-zinc-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                  }`}
                >
                  Byose
                </button>
                {categoriesInFeed.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFilterCategory(c.id)}
                    className={`rounded-full px-3.5 py-1 text-[11.5px] font-semibold transition ${
                      filterCategory === c.id
                        ? "bg-[#F55036] text-white shadow-xs"
                        : "border border-white/80 bg-white/75 text-zinc-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            )}

            {/* Feed Content */}
            {loading ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-[168px] animate-pulse rounded-2xl border border-white/70 bg-white/60 dark:border-white/10 dark:bg-white/5"
                  />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-300/90 bg-white/75 p-8 py-14 text-center backdrop-blur-md dark:border-white/15 dark:bg-white/5">
                <h4 className="text-[14px] font-semibold text-zinc-800 dark:text-zinc-200">
                  Nta cyifuzo kirimo
                </h4>
                <p className="mt-1 text-[12.5px] text-zinc-500 dark:text-zinc-400">
                  Ba wa mbere uvuga icyo ushaka kugura.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {filtered.map((ad, index) => {
                  const accents = [
                    {
                      border: "border-teal-400/55 dark:border-teal-400/35",
                      glow: "bg-teal-400/15 dark:bg-teal-500/12",
                      badge: "bg-teal-500/12 text-teal-700 border-teal-500/20 dark:text-teal-300",
                    },
                    {
                      border: "border-amber-400/60 dark:border-amber-400/35",
                      glow: "bg-amber-400/15 dark:bg-amber-500/12",
                      badge: "bg-amber-500/12 text-amber-700 border-amber-500/20 dark:text-amber-300",
                    },
                    {
                      border: "border-sky-400/55 dark:border-sky-400/35",
                      glow: "bg-sky-400/15 dark:bg-sky-500/12",
                      badge: "bg-sky-500/12 text-sky-700 border-sky-500/20 dark:text-sky-300",
                    },
                  ]
                  const accent = accents[index % accents.length]

                  return (
                    <article
                      key={ad.id}
                      onClick={() => {
                        console.log("Clicked ad:", ad.id)
                      }}
                      className={`group relative flex min-h-0 cursor-pointer flex-col justify-between gap-3.5 rounded-2xl border ${accent.border} bg-gradient-to-b from-white/95 to-white/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-16px_rgba(15,23,42,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white dark:from-[#181D27]/95 dark:to-[#131720]/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_30px_-16px_rgba(0,0,0,0.65)]`}
                    >
                      <div
                        className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-125 ${accent.glow}`}
                      />

                      {/* Top Row: Icon + Category Badge + Delete/Chevron */}
                      <div className="relative flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${accent.badge}`}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                              <circle cx="9" cy="7" r="4" />
                              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                          </div>
                          {ad.categories?.name && (
                            <span className="rounded-full border border-zinc-200/80 bg-zinc-100/90 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 dark:border-white/10 dark:bg-white/10 dark:text-zinc-200">
                              {ad.categories.name}
                            </span>
                          )}
                        </div>

                        {currentUserId === ad.user_id ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              void handleDelete(ad.id)
                            }}
                            disabled={deletingId === ad.id}
                            aria-label="Siba icyifuzo"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-500 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                          >
                            {deletingId === ad.id ? (
                              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-red-500 border-t-transparent" />
                            ) : (
                              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            )}
                          </button>
                        ) : (
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200/70 bg-white/70 text-zinc-500 transition-transform duration-300 group-hover:translate-x-0.5 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
                            </svg>
                          </span>
                        )}
                      </div>

                      {/* Full Uncut User Command / Title & Description */}
                      <div className="relative space-y-1.5">
                        <h4 className="break-words text-[15.5px] font-bold leading-snug text-zinc-900 dark:text-white">
                          {ad.title}
                        </h4>
                        {ad.description && (
                          <p className="whitespace-pre-line break-words text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/90">
                            {ad.description}
                          </p>
                        )}
                      </div>

                      {/* Full Uncut Meta Row: Buyer, Budget, Time */}
                      <div className="relative flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-zinc-200/80 pt-3 text-[12.5px] font-medium text-zinc-600 dark:border-white/10 dark:text-zinc-300/85">
                        <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                          {displayName(ad)}
                        </span>
                        <span className="text-zinc-400">•</span>
                        <span className="font-semibold text-[#F55036]">
                          {formatBudget(ad)}
                        </span>
                        <span className="text-zinc-400">•</span>
                        <span className="text-zinc-500 dark:text-zinc-400">
                          {timeAgo(ad.created_at, nowTick)}
                        </span>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
