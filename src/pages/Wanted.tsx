import { Link, useSearchParams } from "react-router-dom"
import { useEffect, useState } from "react"
import WantedFeed from "../components/WantedFeed"

export default function Wanted() {
  const [params] = useSearchParams()
  const posted = params.get("posted")
  const [showSuccess, setShowSuccess] = useState(Boolean(posted))

  useEffect(() => {
    if (posted) {
      const t = setTimeout(() => setShowSuccess(false), 6000)
      return () => clearTimeout(t)
    }
  }, [posted])

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7faff] text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      
      {/* ── AMBIENT BACKGROUND GLOWS ── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-[#3B708B]/10 blur-[140px] dark:bg-[#3B708B]/[0.08]" />
        <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-[#C45A1F]/10 blur-[140px] dark:bg-[#C45A1F]/[0.06]" />
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: "linear-gradient(#102436 1px, transparent 1px), linear-gradient(90deg, #102436 1px, transparent 1px)",
            backgroundSize: "44px 44px"
          }}
        />
      </div>

      {/* ── FLOATING SUCCESS TOAST ── */}
      {showSuccess && (
        <div className="fixed left-1/2 top-6 z-50 -translate-x-1/2 animate-in slide-in-from-top-4 fade-in duration-500">
          <div className="flex items-center gap-3 rounded-full border border-[#3B708B]/30 bg-white/90 px-5 py-3 shadow-[0_20px_50px_-10px_rgba(59,112,139,0.3)] backdrop-blur-xl dark:border-[#3B708B]/40 dark:bg-slate-900/90">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#3B708B] to-[#2A5266] text-white shadow-sm">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </span>
            <p className="text-sm font-black text-slate-900 dark:text-white">
              Icyifuzo cyawe cyashyizweho! Abagurisha bazakibona.
            </p>
          </div>
        </div>
      )}

      {/* ── MAIN CONTAINER ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 sm:pt-10">
        
        {/* Floating Back Button */}
        <div className="mb-8">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2.5 text-xs font-black text-slate-700 shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <svg className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Ahabanza
          </Link>
        </div>

        {/* ── HERO SECTION ── */}
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/60 px-6 py-12 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.05)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/60 dark:shadow-black/40 sm:px-10 sm:py-16">
          {/* Subtle inner glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C45A1F]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#3B708B]/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            
            {/* Left: Text */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/60 bg-white/80 px-3 py-1.5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#3B708B] opacity-75" />
                  <span className="relative flex h-2 w-2 rounded-full bg-[#3B708B]" />
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-700 dark:text-slate-300">
                  Isoko Ry'Ibyifuzo
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-black leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                Ibyifuzo <br className="hidden sm:block" />
                <span className="bg-gradient-to-r from-[#3B708B] via-[#4A8CAE] to-[#C45A1F] bg-clip-text text-transparent">
                  by'Abaguzi.
                </span>
              </h1>
              
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
                Abaguzi bavuga icyo bashaka. Niba ufite ikintu kibakwiriye, hamagara cyangwa ubatumire ubutumwa. <strong className="font-black text-slate-900 dark:text-white">Ntuzabure amahirwe yo kugurisha!</strong>
              </p>
            </div>

            {/* Right: CTA */}
            <div className="shrink-0">
              <Link
                to="/CreatewantedAd"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#C45A1F] via-[#D97435] to-[#A84A15] px-8 py-4 text-sm font-black text-white shadow-[0_16px_38px_-10px_rgba(196,90,31,0.6)] transition-all hover:-translate-y-1 hover:shadow-[0_22px_45px_-10px_rgba(196,90,31,0.8)]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                <span className="relative flex items-center gap-2">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  Vuga icyo ushaka
                </span>
              </Link>
            </div>

          </div>
        </div>

        {/* ── THE FEED ── */}
        {/* We wrap the WantedFeed in a glass container to give it a 3D frame */}
        <div className="relative mt-8 overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/40 p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.05)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/40 dark:shadow-black/40 sm:p-4">
          <div className="rounded-[2rem] bg-transparent">
            <WantedFeed />
          </div>
        </div>

      </div>
    </main>
  )
}