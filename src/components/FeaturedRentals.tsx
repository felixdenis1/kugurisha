import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { supabase } from "../services/supabase"

const PROPERTY_LABEL: Record<string, string> = {
  icyumba: "Icyumba",
  aparitama: "Aparitama",
  inzu: "Inzu",
}

function formatPrice(value: number | string | null | undefined): string {
  if (value == null || value === "") return "—"
  const n = Number(value)
  if (Number.isNaN(n)) return String(value)
  return new Intl.NumberFormat("rw-RW").format(n)
}

type FeaturedItem = {
  id: string
  title: string
  price: number | null
  property_type: string | null
  bedrooms: number | null
  bathrooms: number | null
  furnished: boolean | null
  location: string
  image: string | null
}

type FeaturedCardProps = { item: FeaturedItem }

function FeaturedCard({ item }: FeaturedCardProps) {
  const propertyLabel = PROPERTY_LABEL[item.property_type ?? ""] || "Inzu"

  return (
    <Link
      to={`/listing/${item.id}`}
      className="group block overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40 dark:hover:shadow-black/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-blue-700 shadow-sm backdrop-blur dark:bg-slate-900/80 dark:text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            {propertyLabel}
          </span>
          {item.furnished && (
            <span className="inline-flex items-center rounded-full bg-emerald-500/90 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-white shadow-sm">
              Ifite ibikoresho
            </span>
          )}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-sm font-black tracking-tight text-slate-900 dark:text-slate-50">
            {item.title}
          </h3>
          <p className="shrink-0 text-sm font-black text-blue-600 dark:text-blue-400">
            {formatPrice(item.price)}
          </p>
        </div>

        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          FRW / ukwezi
        </p>

        {(item.bedrooms != null || item.bathrooms != null) && (
          <div className="mt-2 flex flex-wrap gap-1">
            {item.bedrooms != null && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 10h18M3 14h18M3 18h18M5 10V7a2 2 0 012-2h10a2 2 0 012 2v3" />
                </svg>
                {item.bedrooms} {Number(item.bedrooms) === 1 ? "icyumba" : "ibyumba"}
              </span>
            )}
            {item.bathrooms != null && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12h18M5 12v5a3 3 0 003 3h8a3 3 0 003-3v-5M7 12V6a2 2 0 012-2h1a2 2 0 012 2" />
                </svg>
                {item.bathrooms} ubwiherero
              </span>
            )}
          </div>
        )}

        <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span className="line-clamp-1">{item.location || "Rwanda"}</span>
        </p>
      </div>
    </Link>
  )
}

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="aspect-[4/3] w-full animate-pulse bg-slate-200 dark:bg-slate-800" />
      <div className="space-y-2 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  )
}

type FeaturedRentalsProps = {
  limit?: number
}

export default function FeaturedRentals({ limit = 6 }: FeaturedRentalsProps) {
  const [items, setItems] = useState<FeaturedItem[]>([])
  const [loading, setLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const { data, error } = await supabase
          .from("listings")
          .select(`
            id, title, price,
            rental_category, property_type, bedrooms, bathrooms, furnished,
            created_at,
            locations ( province, district, sector ),
            listing_images ( image_url, sort_order )
          `)
          .eq("listing_type", "rent")
          .eq("status", "active")
          .eq("rental_category", "inzu")
          .order("created_at", { ascending: false })
          .limit(limit)

        if (error) throw error
        if (cancelled) return

        const mapped: FeaturedItem[] = (data || []).map((row: any) => {
          const loc = row.locations
          const location = loc
            ? [loc.sector, loc.district, loc.province].filter(Boolean).join(", ")
            : ""
          const imgs = Array.isArray(row.listing_images)
            ? [...row.listing_images].sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
            : []
          return {
            id: row.id,
            title: row.title,
            price: row.price,
            property_type: row.property_type,
            bedrooms: row.bedrooms,
            bathrooms: row.bathrooms,
            furnished: row.furnished,
            location,
            image: imgs[0]?.image_url || null,
          }
        })

        setItems(mapped)
      } catch (e) {
        console.error("Failed to load featured rentals:", e)
        if (!cancelled) setHasError(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [limit])

  if (!loading && (hasError || items.length === 0)) return null

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
            Ibikodeshwa
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
            Inzu zigezweho zo gukodesha
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
            Hitamo mu nzu nshya zishyizwe ku isoko. Icyumba, apartama cyangwa inzu isanzwe.
          </p>
        </div>

        <Link
          to="/ibikodeshwa"
          className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
        >
          Reba byose
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          items.map((item) => <FeaturedCard key={item.id} item={item} />)
        )}
      </div>

      <div className="mt-6 flex justify-center sm:hidden">
        <Link
          to="/ibikodeshwa"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
        >
          Reba inzu zose
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  )
}