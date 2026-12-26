import { useCallback, useEffect, useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { supabase } from "../services/supabase"

type Category = {
  id: string
  name: string
}

type IconProps = { className?: string }
const Icon = {
  ArrowLeft: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  Search: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  Close: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Grid: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="14" y="3.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="3.5" y="14" width="6.5" height="6.5" rx="1.6" />
      <rect x="14" y="14" width="6.5" height="6.5" rx="1.6" />
    </svg>
  ),
  List: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6.5h16M4 12h16M4 17.5h16" />
    </svg>
  ),
  Folder: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 7.5A2 2 0 0 1 5.5 5.5h4.3l1.7 2H18.5a2 2 0 0 1 2 2V17.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7.5Z" />
    </svg>
  ),
  Sparkles: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
    </svg>
  ),
  Alert: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
    </svg>
  ),
  Shield: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  Bolt: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
}

const TONES = [
  { bg: "bg-[#3B708B]/12", text: "text-[#2E5B73] dark:text-[#7BB1CC]" },
  { bg: "bg-[#4AB39E]/14", text: "text-[#2E8F7C] dark:text-[#66C7B3]" },
  { bg: "bg-[#D96B52]/12", text: "text-[#B9523B] dark:text-[#E28672]" },
  { bg: "bg-amber-500/12", text: "text-amber-700 dark:text-amber-400" },
  { bg: "bg-slate-500/12", text: "text-slate-700 dark:text-slate-300" },
  { bg: "bg-teal-600/12", text: "text-teal-700 dark:text-teal-400" },
]

function toneForIndex(i: number) {
  return TONES[i % TONES.length]
}

function useCountUp(target: number, duration = 650) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(target * eased))
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])
  return value
}

type ViewMode = "grid" | "list"

function Categories() {
  const navigate = useNavigate()

  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [query, setQuery] = useState("")
  const [view, setView] = useState<ViewMode>("grid")

  const loadCategories = useCallback(async () => {
    setLoading(true)
    setError("")
    try {
      const { data, error: queryError } = await supabase
        .from("categories")
        .select("id, name")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })

      if (queryError) throw queryError
      setCategories(data ?? [])
    } catch (err) {
      console.error("Failed to load categories:", err)
      setError("Ntibyashobotse kubona ibyiciro. Ongera ugerageze.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadCategories()
  }, [loadCategories])

  function openCategory(category: Category) {
    navigate(`/?category=${encodeURIComponent(category.name)}`)
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return categories
    return categories.filter((c) => c.name.toLowerCase().includes(q))
  }, [categories, query])

  const cCount = useCountUp(categories.length)
  const cFiltered = useCountUp(filtered.length)

  if (loading) {
    return (
      <main
        className="min-h-screen bg-[#F4F5F7] dark:bg-[#0B0D11]"
        style={{ fontFamily: '"Inter", system-ui, -apple-system, sans-serif' }}
      >
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#FAFBFD]/95 backdrop-blur dark:border-[#242934] dark:bg-[#10131A]/95">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="h-9 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-[#242934]" />
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="h-32 animate-pulse rounded-2xl bg-slate-200 dark:bg-[#242934]" />
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-2xl border border-slate-200/80 bg-white dark:border-[#242934] dark:bg-[#161A22]"
              />
            ))}
          </div>
        </div>
      </main>
    )
  }

  return (
    <main
      className="min-h-screen bg-[#F4F5F7] text-slate-900 antialiased dark:bg-[#0B0D11] dark:text-slate-100"
      style={{ fontFamily: '"Inter", system-ui, -apple-system, sans-serif' }}
    >
      

      <section className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* WORKSPACE HEADER CARD */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs dark:border-[#242934] dark:bg-[#161A22] sm:p-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#4AB39E]/30 bg-[#4AB39E]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2E8F7C] dark:text-[#66C7B3]">
                <Icon.Grid className="w-3.5 h-3.5" />
                Shakisha ku byiciro
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Ibyiciro byose
              </h1>

              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Hitamo icyiciro cy'ibicuruzwa ushaka kureba, ushakishe ibyo ukeneye ku isoko ryo mu Rwanda.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] px-4 py-3 dark:border-[#242934] dark:bg-[#10131A]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  BYOSE
                </p>
                <p className="mt-0.5 text-2xl font-bold text-slate-900 dark:text-white">{cCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-700 dark:text-rose-300">
            <Icon.Alert className="w-4 h-4 shrink-0" />
            <span className="flex-1">{error}</span>
            <button
              type="button"
              onClick={() => void loadCategories()}
              className="shrink-0 rounded-lg bg-[#D96B52] px-3 py-1 text-xs font-semibold text-white transition hover:bg-[#C65B43]"
            >
              Ongera
            </button>
          </div>
        )}

        {/* EMPTY */}
        {!error && categories.length === 0 && (
          <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-8 py-16 text-center dark:border-[#242934] dark:bg-[#161A22]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3B708B]/12 text-[#3B708B]">
              <Icon.Folder className="w-6 h-6" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
              Nta byiciro bihari ubu
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
              Ibyiciro bizagaragara hano igihe bizaba biri muri sisitemu.
            </p>
            <Link
              to="/"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#D96B52] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C65B43]"
            >
              Subira Ahabanza
              <Icon.ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}

        {/* TOOLBAR + GRID / LIST */}
        {!error && categories.length > 0 && (
          <>
            <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 dark:border-[#242934] dark:bg-[#161A22] sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Icon.Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Shakisha icyiciro..."
                  className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] py-2 pl-10 pr-9 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#D96B52] focus:bg-white dark:border-[#242934] dark:bg-[#10131A] dark:text-white"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Kuraho gushakisha"
                    className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-[#242934]"
                  >
                    <Icon.Close className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:bg-[#242934] dark:text-slate-300">
                  {cFiltered} {filtered.length === 1 ? "icyiciro" : "ibyiciro"}
                </span>

                <div className="flex rounded-xl border border-slate-200 bg-[#FAFBFD] p-0.5 dark:border-[#242934] dark:bg-[#10131A]">
                  {[
                    { key: "grid" as ViewMode, icon: Icon.Grid, label: "Imbonerahamwe" },
                    { key: "list" as ViewMode, icon: Icon.List, label: "Urutonde" },
                  ].map(({ key, icon: VIcon, label }) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setView(key)}
                      aria-label={label}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                        view === key
                          ? "bg-[#D96B52] text-white"
                          : "text-slate-500 hover:text-slate-900 dark:text-slate-400"
                      }`}
                    >
                      <VIcon className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center dark:border-[#242934] dark:bg-[#161A22]">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400 dark:bg-[#242934]">
                  <Icon.Search className="w-5 h-5" />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Nta cyiciro cyabonetse
                </p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-3 text-xs font-semibold text-[#D96B52] hover:underline"
                >
                  Kuraho gushakisha
                </button>
              </div>
            ) : view === "grid" ? (
              <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {filtered.map((category, index) => {
                  const tone = toneForIndex(index)
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => openCategory(category)}
                      className="group relative flex min-h-[144px] flex-col items-start rounded-2xl border border-slate-200/90 bg-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D96B52]/60 dark:border-[#242934] dark:bg-[#161A22]"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone.bg} ${tone.text}`}
                      >
                        <Icon.Folder className="w-5 h-5" />
                      </div>

                      <span className="mt-3.5 line-clamp-2 text-sm font-semibold leading-snug text-slate-900 dark:text-white">
                        {category.name}
                      </span>

                      <span
                        className={`mt-auto flex items-center gap-1 pt-3 text-xs font-semibold ${tone.text}`}
                      >
                        Reba ibicuruzwa
                        <Icon.ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="mt-4 space-y-2">
                {filtered.map((category, index) => {
                  const tone = toneForIndex(index)
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => openCategory(category)}
                      className="group flex w-full items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-3.5 text-left transition-all hover:border-[#D96B52]/60 dark:border-[#242934] dark:bg-[#161A22]"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone.bg} ${tone.text}`}
                      >
                        <Icon.Folder className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {category.name}
                        </p>
                        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                          IBYICIRO
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition group-hover:bg-[#D96B52] group-hover:text-white dark:bg-[#242934] dark:text-slate-300">
                        <Icon.ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  )
                })}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <Icon.Shield className="w-3.5 h-3.5 text-[#4AB39E]" />
                Umutekano
              </span>
              <span className="flex items-center gap-1.5">
                <Icon.Bolt className="w-3.5 h-3.5 text-[#D96B52]" />
                Byihuse
              </span>
              <span className="flex items-center gap-1.5">
                <Icon.Sparkles className="w-3.5 h-3.5 text-[#3B708B]" />
                {categories.length} ibyiciro byose
              </span>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export default Categories