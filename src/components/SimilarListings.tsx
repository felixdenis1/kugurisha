import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { supabase } from "../services/supabase"

const PROPERTY_LABEL: Record<string, string> = { icyumba: "Icyumba", aparitama: "Aparitama", inzu: "Inzu" }
const RENTAL_LABEL: Record<string, string> = { inzu: "Inzu", imodoka: "Imodoka", ibikoresho: "Ibikoresho", ibindi: "Ibindi" }

function formatPrice(value: number | string | null | undefined) {
  if (value == null || value === "") return "—"
  const n = Number(value)
  if (Number.isNaN(n)) return String(value)
  return new Intl.NumberFormat("rw-RW").format(n)
}

type SimilarItem = {
  id: string
  title: string
  price: number | null
  listing_type: string
  rental_category: string | null
  property_type: string | null
  location: string
  image: string | null
  createdAt: string
  _priceGap: number
}

type SimilarCardProps = { item: SimilarItem }

function SimilarCard({ item }: SimilarCardProps) {
  const isRent = item.listing_type === "rent"
  const isHouse = isRent && item.rental_category === "inzu"
  const badge = isHouse
    ? PROPERTY_LABEL[item.property_type ?? ""] || "Inzu"
    : isRent
      ? RENTAL_LABEL[item.rental_category ?? ""] || "Ikindi"
      : "Kugurisha"

  return (
    <Link
      to={`/listing/${item.id}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40 dark:hover:shadow-black/40"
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
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m3 10 9-7 9 7" />
              <path d="M5 9v11h14V9" />
              <path d="M9 20v-6h6v6" />
            </svg>
          </div>
        )}
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-blue-700 shadow-sm backdrop-blur dark:bg-slate-900/80 dark:text-blue-300">
          <span className="h-1 w-1 rounded-full bg-blue-600 dark:bg-blue-400" />
          {badge}
        </span>
      </div>

      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-sm font-black tracking-tight text-slate-900 dark:text-slate-50">
            {item.title}
          </h3>
          <p className="shrink-0 text-xs font-black text-blue-600 dark:text-blue-400">
            {formatPrice(item.price)}
          </p>
        </div>
        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {isRent ? "FRW / ukwezi" : "FRW"}
        </p>
        <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span className="line-clamp-1">{item.location || "Rwanda"}</span>
        </p>
      </div>
    </Link>
  )
}

type SimilarListingsProps = {
  current: {
    id: string
    category_id?: string | null
    listing_type?: string | null
    rental_category?: string | null
    price?: number | null
  }
  limit?: number
}

export default function SimilarListings({ current, limit = 3 }: SimilarListingsProps) {
  const [items, setItems] = useState<SimilarItem[]>([])
  const [loading, setLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (!current?.id) return
    let cancelled = false

    async function load() {
      try {
        setLoading(true)
        setHasError(false)

        let query = supabase
          .from("listings")
          .select(`
            id, title, price,
            listing_type, rental_category, property_type,
            created_at,
            locations ( province, district, sector ),
            listing_images ( image_url, sort_order )
          `)
          .eq("status", "active")
          .neq("id", current.id)
          .order("created_at", { ascending: false })
          .limit(20)

        if (current.listing_type) query = query.eq("listing_type", current.listing_type)
        if (current.category_id) query = query.eq("category_id", current.category_id)
        if (current.listing_type === "rent" && current.rental_category) {
          query = query.eq("rental_category", current.rental_category)
        }

        const { data, error } = await query
        if (error) throw error
        if (cancelled) return

        const currentPrice = Number(current.price) || 0

        const mapped: SimilarItem[] = (data || []).map((row: any) => {
          const loc = row.locations
          const location = loc
            ? [loc.sector, loc.district, loc.province].filter(Boolean).join(", ")
            : ""
          const imgs = Array.isArray(row.listing_images)
            ? [...row.listing_images].sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
            : []
          const rowPrice = Number(row.price) || 0
          const priceGap =
            currentPrice > 0 && rowPrice > 0
              ? Math.abs(rowPrice - currentPrice) / Math.max(currentPrice, rowPrice)
              : 1
          return {
            id: row.id,
            title: row.title,
            price: row.price,
            listing_type: row.listing_type,
            rental_category: row.rental_category,
            property_type: row.property_type,
            location,
            image: imgs[0]?.image_url || null,
            createdAt: row.created_at,
            _priceGap: priceGap,
          }
        })

        mapped.sort((a, b) => {
          if (a._priceGap !== b._priceGap) return a._priceGap - b._priceGap
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        })

        setItems(mapped.slice(0, limit))
      } catch (e) {
        console.error("Failed to load similar listings:", e)
        if (!cancelled) setHasError(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()
    return () => { cancelled = true }
  }, [current?.id, current?.category_id, current?.listing_type, current?.rental_category, current?.price, limit])

  if (!loading && (hasError || items.length === 0)) return null

  return (
    <section className="mt-12 border-t border-slate-200 pt-10 dark:border-slate-800">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
            Zishobora kukushimisha
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-[-0.04em] sm:text-3xl">
            Izi ni nyingine zisa n'iyi
          </h2>
        </div>
        <Link
          to="/ibikodeshwa"
          className="hidden text-xs font-black uppercase tracking-wider text-blue-600 transition hover:text-blue-700 sm:inline-flex dark:text-blue-400 dark:hover:text-blue-300"
        >
          Reba byinshi →
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <>
            {Array.from({ length: limit }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="aspect-[4/3] w-full animate-pulse bg-slate-200 dark:bg-slate-800" />
                <div className="space-y-2 p-3.5">
                  <div className="h-3 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-2.5 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            ))}
          </>
        ) : (
          items.map((item) => <SimilarCard key={item.id} item={item} />)
        )}
      </div>
    </section>
  )
}