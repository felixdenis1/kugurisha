import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { supabase } from "../services/supabase"

/* 🏠 House categories FIRST — house rental is the primary use case */
const CATEGORY_TABS = [
  { value: "inzu", label: "Inzu" },
  { value: "imodoka", label: "Imodoka" },
  { value: "ibikoresho", label: "Ibikoresho" },
  { value: "ibindi", label: "Ibindi" },
  { value: "all", label: "Byose" },
] as const

const PROPERTY_TYPES = [
  { value: "all", label: "Ubwoko bwose" },
  { value: "icyumba", label: "Icyumba" },
  { value: "aparitama", label: "Aparitama" },
  { value: "inzu", label: "Inzu isanzwe" },
] as const

const SORT_OPTIONS = [
  { value: "newest", label: "Nshya mbere" },
  { value: "price-asc", label: "Igiciro: gito → kinini" },
  { value: "price-desc", label: "Igiciro: kinini → gito" },
] as const

const PROPERTY_LABEL: Record<string, string> = {
  icyumba: "Icyumba",
  aparitama: "Aparitama",
  inzu: "Inzu",
}

const RENTAL_LABEL: Record<string, string> = {
  inzu: "Inzu",
  imodoka: "Imodoka",
  ibikoresho: "Ibikoresho",
  ibindi: "Ibindi",
}

type RentalCategory = "inzu" | "imodoka" | "ibikoresho" | "ibindi" | "all"
type SortKey = "newest" | "price-asc" | "price-desc"

type RentItem = {
  id: string
  title: string
  description: string | null
  price: number | null
  rental_category: string
  property_type: string | null
  bedrooms: number | null
  bathrooms: number | null
  furnished: boolean | null
  location: string
  image: string | null
  createdAt: string
}

function formatPrice(value: number | string | null | undefined): string {
  if (value == null || value === "") return "—"
  const n = Number(value)
  if (Number.isNaN(n)) return String(value)
  return new Intl.NumberFormat("rw-RW").format(n)
}

type RentCardProps = { item: RentItem }

function RentCard({ item }: RentCardProps) {
  const isHouse = item.rental_category === "inzu"
  const badgeLabel = isHouse
    ? PROPERTY_LABEL[item.property_type ?? ""] || "Inzu"
    : RENTAL_LABEL[item.rental_category] || "Ikindi"

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D96B52]/50 dark:border-[#242934] dark:bg-[#161A22]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-[#10131A]">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400 dark:text-slate-600">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m3 10 9-7 9 7" />
              <path d="M5 9v11h14V9" />
              <path d="M9 20v-6h6v6" />
            </svg>
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#D96B52] shadow-xs backdrop-blur dark:bg-[#161A22]/85 dark:text-[#E28672]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D96B52]" />
            {badgeLabel}
          </span>
          {isHouse && item.furnished && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D96B52] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
              Ifite ibikoresho
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 text-[15px] font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {item.title}
          </h3>
          <p className="shrink-0 text-[13.5px] font-extrabold text-[#D96B52]">
            {formatPrice(item.price)}
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400"> / ukwezi</span>
          </p>
        </div>

        {isHouse && (item.bedrooms != null || item.bathrooms != null) && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {item.bedrooms != null && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 10h18M3 14h18M3 18h18M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3" />
                </svg>
                {item.bedrooms} {Number(item.bedrooms) === 1 ? "icyumba" : "ibyumba"}
              </span>
            )}
            {item.bathrooms != null && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12h18M5 12v5a3 3 0 003 3h8a3 3 0 003-3v-5M7 12V6a2 2 0 012-2h1a2 2 0 012 2" />
                </svg>
                {item.bathrooms} ubwiherero
              </span>
            )}
          </div>
        )}

        <p className="mt-2 flex items-center gap-1.5 text-[12px] font-medium text-slate-500 dark:text-slate-400">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {item.location || "Aho hataramenyeshejwe"}
        </p>

        {item.description && (
          <p className="mt-2.5 line-clamp-2 text-[13px] leading-6 text-slate-600 dark:text-slate-400">{item.description}</p>
        )}

        <Link
          to={`/listing/${item.id}`}
          className="group/btn mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#D96B52] px-4 py-2.5 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65B43]"
        >
          Reba
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover/btn:translate-x-0.5">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  )
}

type EmptyStateProps = { category: string }

function EmptyState({ category }: EmptyStateProps) {
  const isHouse = category === "inzu" || category === "all"
  return (
    <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-[#242934] dark:bg-[#161A22]">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#D96B52]/10 text-[#D96B52]">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v11h14V9" />
          <path d="M9 20v-6h6v6" />
        </svg>
      </div>
      <h3 className="mt-4 text-[17px] font-bold text-slate-900 dark:text-slate-50">
        Nta kintu kirabaho
      </h3>
      <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-6 text-slate-500 dark:text-slate-400">
        Nta kintu cyabonetse kuri filtre wahisemo. Gerageza uhindure filtre cyangwa urabe nyuma.
      </p>
      <Link
        to="/create-listing"
        className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#D96B52] px-5 py-2.5 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65B43]"
      >
        {isHouse ? "Shyiraho inzu yawe" : "Shyiraho icyo ukodesha"}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </Link>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white dark:border-[#242934] dark:bg-[#161A22]">
      <div className="aspect-[4/3] w-full animate-pulse bg-slate-200 dark:bg-[#242934]" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-[#242934]" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-[#242934]" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-[#242934]" />
        <div className="h-9 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-[#242934]" />
      </div>
    </div>
  )
}

function RentListings() {
  const [items, setItems] = useState<RentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [rentalCategory, setRentalCategory] = useState<RentalCategory>("inzu")
  const [propertyType, setPropertyType] = useState("all")
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<SortKey>("newest")

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError("")
      try {
        const { data, error: err } = await supabase
          .from("listings")
          .select(`
            id, title, description, price,
            listing_type, rental_category, property_type,
            bedrooms, bathrooms, furnished,
            status, created_at,
            locations ( province, district, sector ),
            listing_images ( image_url, sort_order )
          `)
          .eq("listing_type", "rent")
          .eq("status", "active")
          .order("created_at", { ascending: false })

        if (err) throw err
        if (cancelled) return

        const mapped: RentItem[] = (data || []).map((row: any) => {
          const loc = row.locations
          const location = loc ? [loc.sector, loc.district, loc.province].filter(Boolean).join(", ") : ""
          const imgs = Array.isArray(row.listing_images)
            ? [...row.listing_images].sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
            : []
          return {
            id: row.id,
            title: row.title,
            description: row.description,
            price: row.price,
            rental_category: row.rental_category || "inzu",
            property_type: row.property_type,
            bedrooms: row.bedrooms,
            bathrooms: row.bathrooms,
            furnished: row.furnished,
            location,
            image: imgs[0]?.image_url || null,
            createdAt: row.created_at,
          }
        })

        setItems(mapped)
      } catch (e) {
        console.error("Failed to load rentals:", e)
        if (!cancelled) setError("Ntibyakunze kubona ibikodeshwa. Ongera ugerageze.")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    void load()
    return () => { cancelled = true }
  }, [])

  const filtered = useMemo(() => {
    let out = items
    if (rentalCategory !== "all") out = out.filter((l) => l.rental_category === rentalCategory)
    if (propertyType !== "all" && rentalCategory === "inzu") out = out.filter((l) => l.property_type === propertyType)

    const q = query.trim().toLowerCase()
    if (q) {
      out = out.filter((l) =>
        l.title?.toLowerCase().includes(q) ||
        l.location?.toLowerCase().includes(q) ||
        l.description?.toLowerCase().includes(q)
      )
    }

    if (sort === "price-asc") out = [...out].sort((a, b) => Number(a.price) - Number(b.price))
    else if (sort === "price-desc") out = [...out].sort((a, b) => Number(b.price) - Number(a.price))
    else out = [...out].sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())

    return out
  }, [items, rentalCategory, propertyType, query, sort])

  const isHouseView = rentalCategory === "inzu" || rentalCategory === "all"

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F4F5F7] text-slate-900 antialiased transition-colors duration-300 dark:bg-[#0B0D11] dark:text-slate-100">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-[#242934] dark:bg-[#10131A]">
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition hover:border-[#D96B52] hover:text-[#D96B52] dark:border-[#242934] dark:bg-[#161A22] dark:text-slate-200"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Ahabanza
          </Link>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D96B52]/25 bg-[#D96B52]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#D96B52]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D96B52]" />
                IBIKODESHWA · KUGURISHA.COM
              </span>

              <h1 className="mt-4 text-[28px] font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-[38px]">
                Inzu zo <span className="text-[#D96B52]">gukodesha.</span>
              </h1>

              <p className="mt-3 max-w-xl text-[14px] leading-7 text-slate-500 dark:text-slate-400">
                Inzu ni byo bikodeshwa cyane — icyumba, apartama cyangwa inzu isanzwe. Hari n&apos;ibindi bikodeshwa nk&apos;imodoka n&apos;ibikoresho.
              </p>
            </div>

            <Link
              to="/create-listing"
              className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#D96B52] px-5 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65B43]"
            >
              Shyiraho icyo ukodesha
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Category tabs */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((t) => {
            const active = rentalCategory === t.value
            const isHouseTab = t.value === "inzu"
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => setRentalCategory(t.value)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold transition-all duration-300 ${
                  active
                    ? "bg-[#D96B52] text-white shadow-xs"
                    : "border border-slate-200/90 bg-white text-slate-600 hover:border-[#D96B52]/50 hover:text-[#D96B52] dark:border-[#242934] dark:bg-[#161A22] dark:text-slate-300"
                }`}
              >
                {isHouseTab && (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3 10 9-7 9 7" />
                    <path d="M5 9v11h14V9" />
                    <path d="M9 20v-6h6v6" />
                  </svg>
                )}
                {t.label}
              </button>
            )
          })}
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-5 dark:border-[#242934] dark:bg-[#161A22]">
          <div className={`grid gap-3 ${isHouseView ? "sm:grid-cols-[1fr_auto_auto]" : "sm:grid-cols-[1fr_auto]"}`}>
            <label className="relative block">
              <span className="sr-only">Shakisha</span>
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Shakisha ..."
                className="w-full rounded-xl border border-slate-200 bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-[13px] font-medium text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#D96B52] dark:border-[#242934] dark:bg-[#10131A] dark:text-slate-100"
              />
            </label>

            {isHouseView && (
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="rounded-xl border border-slate-200 bg-[#F8F9FA] px-3.5 py-2.5 text-[13px] font-semibold text-slate-700 outline-none transition focus:border-[#D96B52] dark:border-[#242934] dark:bg-[#10131A] dark:text-slate-200"
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            )}

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-xl border border-slate-200 bg-[#F8F9FA] px-3.5 py-2.5 text-[13px] font-semibold text-slate-700 outline-none transition focus:border-[#D96B52] dark:border-[#242934] dark:bg-[#10131A] dark:text-slate-200"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {!loading && !error && (
            <p className="mt-3 text-[12px] font-semibold text-slate-500 dark:text-slate-400">
              <span className="text-slate-900 dark:text-slate-50">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "ikintu cyabonetse" : "bintu byabonetse"}
            </p>
          )}
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error ? (
          <div className="rounded-2xl border border-[#D96B52]/30 bg-[#D96B52]/10 p-5 text-[13px] font-semibold text-[#D96B52]">
            {error}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : filtered.length === 0 ? (
              <EmptyState category={rentalCategory} />
            ) : (
              filtered.map((item) => <RentCard key={item.id} item={item} />)
            )}
          </div>
        )}
      </section>
    </main>
  )
}

export default RentListings