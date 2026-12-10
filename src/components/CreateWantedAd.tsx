import { useEffect, useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { supabase } from "../services/supabase"

type Category = { id: string; name: string }

/* 🎨 The dynamic word pairs that cycle in the background and headline */
const CYCLING_STATES = [
  {
    word1: "Ikintu",
    word2: "Ushaka",
    color: "#C45A1F", // Brand Orange
    gradient: "from-[#C45A1F] via-[#D97435] to-[#A84A15]",
    glow: "bg-[#C45A1F]/20 dark:bg-[#C45A1F]/10",
  },
  {
    word1: "Icyifuzo",
    word2: "Cyawe",
    color: "#3B708B", // NEW: Teal/Slate Blue from image
    gradient: "from-[#3B708B] via-[#4A8CAE] to-[#2A5266]",
    glow: "bg-[#3B708B]/20 dark:bg-[#3B708B]/10",
  }
]

export default function CreateWantedAd() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState<Category[]>([])
  
  // Form State
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [budgetMin, setBudgetMin] = useState("")
  const [budgetMax, setBudgetMax] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  
  // Design State
  const [cycleIndex, setCycleIndex] = useState(0)
  const activeState = CYCLING_STATES[cycleIndex]

  useEffect(() => {
    // Load Categories
    void (async () => {
      const { data } = await supabase
        .from("categories")
        .select("id, name")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
      setCategories(data || [])
    })()

    // Auto-cycle background and headline
    const timer = setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % CYCLING_STATES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    if (!title.trim()) { setError("Andika icyo ushaka."); return }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      navigate("/login?redirect=/wanted/new")
      return
    }

    setSaving(true)
    try {
      const { error: insertError } = await supabase.from("wanted_ads").insert({
        title: title.trim(),
        description: description.trim() || null,
        category_id: categoryId || null,
        budget_min: budgetMin.trim() !== "" ? Number(budgetMin) : null,
        budget_max: budgetMax.trim() !== "" ? Number(budgetMax) : null,
      })

      if (insertError) throw insertError
      navigate("/wanted?posted=1")
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Habaye ikibazo."
      setError(msg)
    } finally {
      setSaving(false)
    }
  }

  // Live Budget Translator
  const getBudgetText = () => {
    const min = Number(budgetMin) || 0
    const max = Number(budgetMax) || 0
    if (min > 0 && max > 0) return `Hagati ya ${min.toLocaleString()} na ${max.toLocaleString()} FRW`
    if (max > 0) return `Munsi ya ${max.toLocaleString()} FRW`
    if (min > 0) return `Hejuru ya ${min.toLocaleString()} FRW`
    return "Ntacyo wagaragaje"
  }

  const budgetPresets = [
    { label: "Munsi ya 100K", max: 100_000 },
    { label: "Munsi ya 500K", max: 500_000 },
    { label: "Munsi ya 1M", max: 1_000_000 },
    { label: "Munsi ya 5M", max: 5_000_000 },
  ]

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7faff] text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      
      {/* ══════════════════════════════════════════════════════════════
          BACKGROUND MAGIC: Blurred Moving Typography & Ambient Glows 
          ══════════════════════════════════════════════════════════════ */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden flex items-center justify-center">
        
        {/* Giant Blurred Words that cycle */}
        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-40 dark:opacity-20 mix-blend-multiply dark:mix-blend-screen">
           <h1 
             key={`bg-word-1-${cycleIndex}`}
             className="text-[15vw] font-black leading-none tracking-tighter text-[#C45A1F] blur-[80px] animate-in fade-in zoom-in-95 duration-1000 ease-out"
           >
             {activeState.word1}
           </h1>
           <h1 
             key={`bg-word-2-${cycleIndex}`}
             className="text-[15vw] font-black leading-none tracking-tighter text-[#3B708B] blur-[80px] animate-in fade-in zoom-in-95 duration-1000 ease-out delay-150"
           >
             {activeState.word2}
           </h1>
        </div>

        {/* Ambient Color Glows matching the cycle */}
        <div className={`absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full ${activeState.glow} blur-[120px] transition-colors duration-1000`} />
        <div className={`absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full ${activeState.glow} blur-[120px] transition-colors duration-1000`} />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: "linear-gradient(#102436 1px, transparent 1px), linear-gradient(90deg, #102436 1px, transparent 1px)",
            backgroundSize: "44px 44px"
          }}
        />
      </div>

      {/* ══════════════════════════════════════════════════════════════
          TOP NAVIGATION (Floating Glass Return Button)
          ══════════════════════════════════════════════════════════════ */}
      <div className="relative z-20 mx-auto max-w-3xl px-4 pt-6 sm:px-6">
        <Link 
          to="/"
          className="group inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2.5 text-xs font-black text-slate-700 shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <svg className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Subira ahabanza
        </Link>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          MAIN CONTENT
          ══════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        
        {/* HEADER */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/60 px-4 py-2 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/60">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#C45A1F] opacity-75" />
              <span className="relative flex h-2 w-2 rounded-full bg-[#C45A1F]" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-700 dark:text-slate-300">
              Isoko ry'Ibyifuzo
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-black leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Vuga icyo <br className="sm:hidden" />
            <span className="relative inline-block">
              <span 
                className={`bg-gradient-to-r ${activeState.gradient} bg-clip-text text-transparent transition-all duration-700`}
                style={{ textShadow: `0 10px 40px ${activeState.color}40` }}
              >
                ushaka kugura.
              </span>
            </span>
          </h1>
          
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            Andika icyo ushaka n'ingengo y'imari yawe. <strong className="font-black text-slate-900 dark:text-white">Abagurisha bafite ibyo ushaka</strong> bazabona icyifuzo cyawe, baguhe amahirwe yo kubona ikintu cyiza ku giciro cyiza.
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* SECTION 1: THE COMMAND */}
          <div className="relative rounded-[2.5rem] border border-white/80 bg-white/70 p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.1)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/50 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C45A1F] to-[#A84A15] text-white shadow-lg shadow-[#C45A1F]/30">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </span>
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">Ushaka iki?</h2>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Vuga neza icyo ushaka kugura.</p>
              </div>
            </div>

            <div className="mt-6">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={80}
                required
                placeholder="Urugero: Nshaka iPhone 13 Pro Max cyangwa moto nziza"
                className="w-full rounded-2xl border border-slate-200/80 bg-white/50 px-5 py-4 text-sm font-bold text-slate-900 outline-none transition-all placeholder:font-semibold placeholder:text-slate-400 focus:border-[#C45A1F] focus:bg-white focus:ring-4 focus:ring-[#C45A1F]/10 dark:border-white/10 dark:bg-black/20 dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-black/40"
              />
              <div className="mt-1.5 flex justify-end">
                <span className={`text-[10px] font-bold ${title.length > 70 ? "text-amber-500" : "text-slate-400"}`}>
                  {title.length}/80
                </span>
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-2 block text-sm font-black text-slate-900 dark:text-white">
                Ibisobanuro <span className="text-slate-400 font-medium">(bidategetswe)</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={500}
                rows={3}
                placeholder="Vuga ibintu by'ingenzi: imiterere, ibara, ingano, aho ushaka kubona..."
                className="min-h-[120px] w-full resize-none rounded-2xl border border-slate-200/80 bg-white/50 px-5 py-4 text-sm font-medium text-slate-900 outline-none transition-all placeholder:font-medium placeholder:text-slate-400 focus:border-[#C45A1F] focus:bg-white focus:ring-4 focus:ring-[#C45A1F]/10 dark:border-white/10 dark:bg-black/20 dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-black/40"
              />
            </div>
          </div>

          {/* SECTION 2: THE SMART BUDGET */}
          <div className="relative rounded-[2.5rem] border border-white/80 bg-white/70 p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.1)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/50 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B708B] to-[#2A5266] text-white shadow-lg shadow-[#3B708B]/30">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">Ingengo y'imari</h2>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Bishyire kugira ngo abagurisha babone icyifuzo cyawe.</p>
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-black text-slate-900 dark:text-white">Icyiciro</label>
              <div className="relative">
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full cursor-pointer appearance-none rounded-2xl border border-slate-200/80 bg-white/50 px-5 py-4 pr-12 text-sm font-bold text-slate-900 outline-none transition-all focus:border-[#3B708B] focus:bg-white dark:border-white/10 dark:bg-black/20 dark:text-white dark:focus:bg-black/40"
                >
                  <option value="">Hitamo icyiciro (bidategetswe)</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </span>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <label className="text-sm font-black text-slate-900 dark:text-white">Ingengo y'imari (FRW)</label>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#3B708B] dark:text-[#4A8CAE]">Bishobora guhinduka</span>
              </div>
              
              {/* Smart Presets */}
              <div className="mt-3 flex flex-wrap gap-2">
                {budgetPresets.map((p) => {
                  const isActive = budgetMax === String(p.max) && !budgetMin
                  return (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => { setBudgetMin(""); setBudgetMax(String(p.max)) }}
                      className={`rounded-xl px-4 py-2 text-[11px] font-black transition-all duration-300 ${
                        isActive
                          ? "bg-[#3B708B] text-white shadow-md shadow-[#3B708B]/25"
                          : "border border-slate-200 bg-white/60 text-slate-600 hover:border-[#3B708B]/40 hover:bg-[#3B708B]/5 hover:text-[#3B708B] dark:border-white/10 dark:bg-black/20 dark:text-slate-300 dark:hover:bg-white/[0.08]"
                      }`}
                    >
                      {p.label}
                    </button>
                  )
                })}
              </div>

              {/* Min/Max Inputs */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400">MIN</span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={budgetMin}
                    onChange={(e) => setBudgetMin(e.target.value)}
                    placeholder="0"
                    className="w-full rounded-2xl border border-slate-200/80 bg-white/50 py-4 pl-12 pr-4 text-sm font-bold text-slate-900 outline-none transition-all focus:border-[#3B708B] focus:bg-white dark:border-white/10 dark:bg-black/20 dark:text-white dark:focus:bg-black/40"
                  />
                </div>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400">MAX</span>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={budgetMax}
                    onChange={(e) => setBudgetMax(e.target.value)}
                    placeholder="1000000"
                    className="w-full rounded-2xl border border-slate-200/80 bg-white/50 py-4 pl-12 pr-4 text-sm font-bold text-slate-900 outline-none transition-all focus:border-[#C45A1F] focus:bg-white dark:border-white/10 dark:bg-black/20 dark:text-white dark:focus:bg-black/40"
                  />
                </div>
              </div>
              
              {/* Live Budget Translation Text */}
              <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-slate-200/50 bg-slate-50 py-2.5 text-xs font-bold text-slate-600 dark:border-white/5 dark:bg-white/[0.02] dark:text-slate-400">
                <svg className="h-4 w-4 text-[#3B708B] dark:text-[#4A8CAE]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Ushaka ikintu : <span className="font-black text-slate-900 dark:text-white">{getBudgetText()}</span>
              </div>
            </div>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="animate-in slide-in-from-top-2 rounded-2xl border border-rose-500/25 bg-rose-500/10 p-4 text-center text-sm font-bold text-rose-600 dark:text-rose-400">
              {error}
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <div className="relative pt-4">
            <button
              type="submit"
              disabled={saving}
              className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-[#C45A1F] via-[#D97435] to-[#A84A15] py-5 text-center text-base font-black text-white shadow-[0_20px_50px_-10px_rgba(196,90,31,0.7)] transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-10px_rgba(196,90,31,0.9)] disabled:opacity-50"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              <span className="relative flex items-center justify-center gap-2">
                {saving ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Birikoherezwa...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                    Ohereza 
                  </>
                )}
              </span>
            </button>
            <p className="mt-4 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Abagurisha bazabona icyifuzo cyawe mu <strong className="text-slate-900 dark:text-white">Isoko ry'Ibyifuzo</strong>.
            </p>
          </div>

        </form>
      </div>
    </main>
  )
}