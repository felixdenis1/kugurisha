import { Link } from "react-router-dom"

/* ──────────────────────────────────────────────────────────────────────────
   DATA
   ────────────────────────────────────────────────────────────────────────── */

const buySteps = [
  {
    number: "01",
    title: "Shakisha icyo ukeneye",
    description:
      "Koresha search ya KUGURISHA.COM cyangwa AI, ushakishe ibicuruzwa, inzu, imodoka n'ibindi byose biri ku isoko.",
    color: "brand",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Reba ibisobanuro",
    description:
      "Fungura itangazo urebe amafoto, igiciro, aho kiri n'ibindi bisobanuro. Kubikodeshwa hari n'ibyumba n'ubwiherero.",
    color: "brandDark",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Bika cyangwa vugana",
    description:
      "Kanda kuri ❤ kubika icyo ukunze, cyangwa koresha ubutumwa bwo kuri rubuga uve kuri listing.",
    color: "rose",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Mwumvikane",
    description:
      "Muganire ku giciro, aho muzahurira n'uburyo bwo guhererekanya. Banza ugenzure neza mbere yo kwishyura.",
    color: "emerald",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
] as const

const rentSteps = [
  {
    number: "01",
    title: "Hitamo ubwoko",
    description:
      "Inzu, imodoka, cyangwa ibindi bikoresho — buri bwoko bufite filtre zihariye zikugirira byoroshye.",
    color: "brand",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Genzura ibiciro",
    description:
      "Gereranya ibiciro by'ukwezi, ibyumba, ubwiherero n'ahantu. Inzu ziri ku isoko zose zigaragara.",
    color: "brandDark",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3v18h18" />
        <path d="m7 12 4-4 4 4 5-5" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Sura cyangwa baza",
    description:
      "Ushobora kujya kureba inzu ku murongo cyangwa ukavugana n'umukodesha ku butumwa — ibyo ni wowe uhitamo.",
    color: "emerald",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Kodesha",
    description:
      "Mwumvikane ku masezerano, igihe n'uburyo bwo kwishyura. Banza usuzume inzu cyangwa ikintu mbere yo kwishyura.",
    color: "amber",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="8" cy="15" r="4" />
        <path d="m10.85 12.15 8.4-8.4M18 5h4v4" />
      </svg>
    ),
  },
] as const

const requestSteps = [
  {
    number: "01",
    title: "Andika icyo ushaka",
    description:
      "Vuga ikintu ushaka, ingano, ibara, aho ushaka kubona n'ingengo y'imari yawe. Bidategetswe kuba ari ikintu kimwe.",
    color: "brand",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Shyira ku isoko",
    description:
      "Icyifuzo cyawe kigaragara mu Isoko ry'Ibyifuzo. Abagurisha bafite ibyo ushaka babona icyo ushaka, bakakwandikira.",
    color: "brandDark",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10h18" />
        <path d="M5 10V6l7-3 7 3v4" />
        <path d="M5 10v10h14V10" />
        <path d="M9 20v-5h6v5" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Subiza abagurisha",
    description:
      "Abagurisha bafite ibyo ushaka bazakwandikira cyangwa bakaguhamagara. Subiza, baza ibibazo, mwumvikane ku giciro.",
    color: "emerald",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Gura neza",
    description:
      "Umaze kubona ugurisha ukwiye, reba ikintu, mwumvikane kandi ugure neza. Banza usuzume ibintu mbere yo kwishyura.",
    color: "amber",
    icon: (
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
] as const

const colorMap = {
  brand: { light: "bg-[#FDF1E9] text-[#C45A1F]", dark: "dark:bg-[#C45A1F]/15 dark:text-[#E8956B] dark:ring-1 dark:ring-[#C45A1F]/25", hoverNum: "group-hover:text-[#FAE1CE] dark:group-hover:text-[#C45A1F]/25" },
  brandDark: { light: "bg-[#FAE1CE] text-[#A84A15]", dark: "dark:bg-[#A84A15]/20 dark:text-[#E8956B] dark:ring-1 dark:ring-[#A84A15]/30", hoverNum: "group-hover:text-[#FDF1E9] dark:group-hover:text-[#A84A15]/30" },
  indigo: { light: "bg-indigo-50 text-indigo-600", dark: "dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-1 dark:ring-indigo-500/20", hoverNum: "group-hover:text-indigo-100 dark:group-hover:text-indigo-500/20" },
  emerald: { light: "bg-emerald-50 text-emerald-600", dark: "dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-1 dark:ring-emerald-500/20", hoverNum: "group-hover:text-emerald-100 dark:group-hover:text-emerald-500/20" },
  amber: { light: "bg-amber-50 text-amber-600", dark: "dark:bg-amber-500/15 dark:text-amber-300 dark:ring-1 dark:ring-amber-500/20", hoverNum: "group-hover:text-amber-100 dark:group-hover:text-amber-500/20" },
  rose: { light: "bg-rose-50 text-rose-600", dark: "dark:bg-rose-500/15 dark:text-rose-300 dark:ring-1 dark:ring-rose-500/20", hoverNum: "group-hover:text-rose-100 dark:group-hover:text-rose-500/20" },
} as const

type StepColor = keyof typeof colorMap

const capabilities = [
  {
    title: "Gura",
    description: "Shakisha ibicuruzwa ku isoko, ubone ibiciro n'amafoto.",
    to: "/",
    accent: "from-[#C45A1F] to-[#A84A15]",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13 5.4 5M7 13l-2 5h13" />
        <circle cx="9" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" />
      </svg>
    ),
  },
  {
    title: "Gurisha",
    description: "Shyiraho ibyo ufite ku isoko mu buryo bworoshye.",
    to: "/create-listing?type=sale",
    accent: "from-emerald-500 to-emerald-700",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10h18" /><path d="M5 10V6l7-3 7 3v4" /><path d="M5 10v10h14V10" /><path d="M9 20v-5h6v5" />
      </svg>
    ),
  },
  {
    title: "Kodesha",
    description: "Inzu, imodoka cyangwa ibindi bikoresho — kubikodesha ni byoroshye.",
    to: "/ibikodeshwa",
    accent: "from-[#3B708B] to-[#2A5266]",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="8" cy="15" r="4" /><path d="m10.85 12.15 8.4-8.4M18 5h4v4" />
      </svg>
    ),
  },
  {
    title: "Saba",
    description: "Vuga icyo ushaka n'ingengo y'imari yawe — abagurisha bazakubonera.",
    to: "/CreatewantedAd",
    accent: "from-[#C45A1F] to-[#D97435]",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
      </svg>
    ),
  },
  {
    title: "Bika",
    description: "Kanda kuri ❤ kubika ibyo ukunze, uzabyagarukire igihe ushakiye.",
    to: "/favorites",
    accent: "from-rose-500 to-pink-600",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    title: "Vugana",
    description: "Andikira ugurisha cyangwa umukodesha ukoresheje ubutumwa bwo kuri rubuga.",
    to: "/messages",
    accent: "from-purple-500 to-indigo-600",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
  },
  {
    title: "Baza AI",
    description: "Shakisha ukoresheje ururimi rusanzwe — AI izakubonera ibyo ushaka.",
    to: "/ai-search",
    accent: "from-amber-500 to-orange-600",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
] as const

/* ──────────────────────────────────────────────────────────────────────────
   STEP CARD
   ────────────────────────────────────────────────────────────────────────── */
function StepCard({ step }: { step: { number: string; title: string; description: string; color: StepColor; icon: React.ReactNode } }) {
  const c = colorMap[step.color]
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#E8956B] hover:shadow-xl hover:shadow-[#C45A1F]/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#C45A1F]/40 dark:hover:shadow-black/40 sm:p-7">
      <span className={`absolute right-5 top-5 text-4xl font-black tracking-tighter text-slate-100 transition ${c.hoverNum}`}>
        {step.number}
      </span>
      <div className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${c.light} ${c.dark}`}>
        {step.icon}
      </div>
      <h3 className="relative mt-6 text-lg font-black leading-6">{step.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{step.description}</p>
    </article>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   MAIN PAGE
   ────────────────────────────────────────────────────────────────────────── */
function HowItWorks() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f7faff] text-slate-950 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-50">
      {/* ───── HERO ───── */}
      <section className="relative overflow-hidden border-b border-[#FAE1CE] bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FAE1CE]/70 blur-3xl dark:bg-[#C45A1F]/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#FDF1E9]/80 blur-3xl dark:bg-[#A84A15]/10" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-[#C45A1F] hover:text-[#C45A1F] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-[#C45A1F] dark:hover:text-[#E8956B]">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Ahabanza
          </Link>

          <div className="mx-auto mt-10 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FAE1CE] bg-[#FDF1E9] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#A84A15] dark:border-[#C45A1F]/30 dark:bg-[#C45A1F]/10 dark:text-[#E8956B]">
              <span className="h-2 w-2 rounded-full bg-[#C45A1F] dark:bg-[#E8956B]" />
              KUGURISHA.COM
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Gura. Gurisha. Kodesha. Saba.
              <span className="block bg-gradient-to-r from-[#C45A1F] via-[#D97435] to-[#A84A15] bg-clip-text text-transparent dark:from-[#E8956B] dark:via-[#D97435] dark:to-[#C45A1F]">
                Byose ahantu hamwe.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
              KUGURISHA.COM ni isoko ryawe ryuzuye. Gura, gurisha, kodesha, saba icyo ushaka, bika ibyo ukunze, kandi vugane n'abandi — byose ku rubuga rumwe.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#C45A1F] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#C45A1F]/25 transition hover:-translate-y-0.5 hover:bg-[#A84A15] hover:shadow-xl hover:shadow-[#C45A1F]/30">
                Tangira gushakisha
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <Link to="/create-listing" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-[#C45A1F] hover:text-[#C45A1F] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-[#C45A1F] dark:hover:text-[#E8956B]">
                Shyiraho itangazo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───── WHAT YOU CAN DO ───── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#C45A1F] dark:text-[#E8956B]">
            Byose hamwe
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
            Ibyo ushobora gukora
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
            Uru rubuga rwakorewe Abanyarwanda — gura, gurisha, kodesha, saba, bika, vugana, cyangwa baza AI.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <Link
              key={c.title}
              to={c.to}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#C45A1F] hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:hover:border-[#C45A1F]/40 dark:hover:shadow-black/40"
            >
              <div className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${c.accent} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`} />
              <div className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${c.accent} text-white shadow-lg transition group-hover:scale-110`}>
                {c.icon}
              </div>
              <h3 className="relative mt-5 text-lg font-black text-slate-900 dark:text-white">
                {c.title}
              </h3>
              <p className="relative mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {c.description}
              </p>
              <span className="relative mt-4 inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-[#C45A1F] transition group-hover:gap-2 dark:text-[#E8956B]">
                Tangira
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ───── BUY STEPS ───── */}
      <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#C45A1F] dark:text-[#E8956B]">
              Intambwe zo kugura
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              Uko ugura kuri KUGURISHA.COM
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Kurikiza izi ntambwe kugira ngo ubone icyo ukeneye, ubike ibyo ukunze, cyangwa uvugane n'ugurisha.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {buySteps.map((step) => <StepCard key={step.number} step={step} />)}
          </div>
        </div>
      </section>

      {/* ───── 🆕 REQUEST STEPS ───── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#C45A1F] dark:text-[#E8956B]">
            Ntibisanzwe — vuga icyo ushaka
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
            Uko usaba icyo ushaka
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
            Ntugomba kubona gusa ibyo abandi bagurisha. Ushobora{" "}
            <strong className="font-black text-slate-900 dark:text-white">kuvuga icyo ushaka</strong>{" "}
            n'ingengo y'imari yawe, abagurisha bafite ibyo ushaka bakabona icyifuzo cyawe.
            <Link to="/wanted" className="ml-1 font-black text-[#C45A1F] hover:underline dark:text-[#E8956B]">
              Reba ibyifuzo →
            </Link>
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {requestSteps.map((step) => <StepCard key={step.number} step={step} />)}
        </div>
      </section>

      {/* ───── HOW TO CONTACT ───── */}
      <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#C45A1F] dark:text-[#E8956B]">
              Ihuza
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              Uko uhuza n'ugurisha cyangwa umukodesha
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              KUGURISHA.COM iguha <strong className="font-black text-slate-900 dark:text-white">uburyo bubiri</strong> bwo
              kuvugana n'ubwohereje itangazo — ubutumwa bwo kuri rubuga cyangwa telefoni. Hitamo uko ubishaka.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {/* Chat method */}
            <article className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#C45A1F]/40 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-[#C45A1F]/10 to-transparent blur-3xl" />
              <div className="relative flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C45A1F] to-[#A84A15] text-white shadow-lg shadow-[#C45A1F]/30">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                  </svg>
                </span>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C45A1F] dark:text-[#E8956B]">
                    Uburyo bwa 1
                  </p>
                  <h3 className="mt-0.5 text-xl font-black">Andikira ku rubuga (Chat)</h3>
                </div>
              </div>

              <p className="relative mt-5 text-sm leading-7 text-slate-600 dark:text-slate-400">
                Kuri buri listing, uzabona buto ya <strong className="font-black text-slate-900 dark:text-white">"Vugisha ugurisha"</strong>.
                Kanda, andika ubutumwa bwawe, hanyuma ubone igisubizo mu <strong className="font-black text-slate-900 dark:text-white">Butumwa</strong> bwawe.
              </p>

              <ul className="relative mt-4 space-y-2.5">
                {[
                  "Ntibisaba telefoni — ukoresha ubutumwa gusa.",
                  "Ushobora kubaza ibibazo byinshi ku kintu kimwe.",
                  "Ubutumwa bwawe buhabwa umwanya wihariye mu butumwa.",
                  "Umukodesha/ugurisha ashobora gusubiza igihe ari kuri rubuga.",
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FDF1E9] text-[#C45A1F] dark:bg-[#C45A1F]/15 dark:text-[#E8956B]">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                    </span>
                    <span className="text-sm leading-6 text-slate-700 dark:text-slate-300">{tip}</span>
                  </li>
                ))}
              </ul>

              <Link to="/messages" className="relative mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C45A1F] px-5 py-2.5 text-xs font-black text-white shadow-lg shadow-[#C45A1F]/25 transition hover:-translate-y-0.5 hover:bg-[#A84A15]">
                Reba ubutumwa bwawe
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </article>

            {/* Phone method */}
            <article className="group relative overflow-hidden rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl dark:border-emerald-500/30 dark:bg-slate-900 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-emerald-500/10 to-transparent blur-3xl" />
              <div className="relative flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-600/30">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </span>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                    Uburyo bwa 2
                  </p>
                  <h3 className="mt-0.5 text-xl font-black">Hamagara (Telefoni)</h3>
                </div>
              </div>

              <p className="relative mt-5 text-sm leading-7 text-slate-600 dark:text-slate-400">
                Niba ugurisha/umukodesha yashyize nimero ye, uzabona buto ya <strong className="font-black text-slate-900 dark:text-white">"Hamagara ugurisha"</strong>.
                Kuri telefoni, ikanda ihita ihamagara. Kuri mudasobwa, nimero iragaragara — ushobora kuyikoporora.
              </p>

              <ul className="relative mt-4 space-y-2.5">
                {[
                  "Ugurisha agena niba nimero ye igaragara — biri muri control ye.",
                  "Kuri telefoni, ukanda rimwe uhamagara ubwo nyine.",
                  "Kuri mudasobwa, hakoresha 'Koporora' ukoreshe mudasobwa yawe.",
                  "Ni uburyo bworoshye kandi bwihuse — cyane cyane mu Rwanda.",
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                    </span>
                    <span className="text-sm leading-6 text-slate-700 dark:text-slate-300">{tip}</span>
                  </li>
                ))}
              </ul>

              <Link to="/ibikodeshwa" className="relative mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-black text-white shadow-lg shadow-emerald-600/25 transition hover:-translate-y-0.5 hover:bg-emerald-700">
                Reba ibikodeshwa
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </article>
          </div>

          {/* Sellers — how to add phone */}
          <div className="mt-8 relative overflow-hidden rounded-3xl border border-[#C45A1F]/25 bg-gradient-to-br from-[#FDF1E9] via-white to-[#FDF1E9] p-6 sm:p-8 dark:border-[#C45A1F]/30 dark:from-[#C45A1F]/[0.08] dark:via-slate-900 dark:to-[#C45A1F]/[0.08]">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#C45A1F]/20 blur-3xl" />

            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C45A1F] to-[#A84A15] text-white shadow-lg shadow-[#C45A1F]/30">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C45A1F] dark:text-[#E8956B]">
                  Ku bagurisha n'abakodesha
                </p>
                <h3 className="mt-1 text-xl font-black text-slate-900 dark:text-white">
                  Ongeramo nimero yawe igihe ushyiraho itangazo
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  Iyo ushyiraho itangazo rishya kuri <strong className="font-black text-slate-900 dark:text-white">KUGURISHA.COM</strong>,
                  hari <strong className="font-black text-slate-900 dark:text-white">uburyo bubiri</strong> bwo kwerekana nimero yawe:
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m5 12 5 5L20 7" />
                        </svg>
                      </span>
                      <p className="text-xs font-black">Yego — nshaka guhamagarwa</p>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                      Nimero yawe igaragara kuri listing. Abaguzi bazahamagara.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-white/10 dark:bg-slate-800/50">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-400">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M6 6l12 12M18 6 6 18" />
                        </svg>
                      </span>
                      <p className="text-xs font-black">Oya — ubutumwa gusa</p>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                      Abaguzi bazakwandikira gusa. Nimero ntabwo igaragara.
                    </p>
                  </div>
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-[#C45A1F] dark:text-[#E8956B]">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4M12 16h.01" />
                  </svg>
                  Nimero yawe ibikwa mu buryo butekanye — ihabwa abaguzi gusa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── RENT STEPS ───── */}
      <section className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#C45A1F] dark:text-[#E8956B]">
              Intambwe zo gukodesha
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              Uko ukodesha
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Waba ushaka inzu, imodoka cyangwa ikindi kintu — ibikodeshwa byose biri ku rubuga rumwe.
              <Link to="/ibikodeshwa" className="ml-1 font-black text-[#C45A1F] hover:underline dark:text-[#E8956B]">
                Reba ibikodeshwa →
              </Link>
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rentSteps.map((step) => <StepCard key={step.number} step={step} />)}
          </div>
        </div>
      </section>

      {/* ───── SELLING ───── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
              Ku bagurisha n'abakodesha
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              Ufite icyo kugurisha cyangwa gukodesha?
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Shyiraho itangazo ry'ibyo ugurisha <strong className="font-black text-slate-800 dark:text-white">cyangwa</strong> ibyo ukodesha.
              Tanga amafoto, ibisobanuro, igiciro n'ahantu — abantu bazabona bakakwandikira cyangwa bakaguhamagara.
            </p>

            <ul className="mt-6 space-y-4">
              {[
                "Tanga amakuru yumvikana ku kintu cyangwa inzu.",
                "Ongeraho amafoto meza agaragaza uko bimeze.",
                "Shyiraho igiciro kigaragara — cyangwa 'Vugana nanjye'.",
                "Kubikodeshwa, tanga ibyumba, ubwiherero n'ibikoresho.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-1 dark:ring-emerald-500/30">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </span>
                  <span className="text-sm leading-6 text-slate-700 dark:text-slate-300">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-2 sm:flex-row">
              <Link to="/create-listing?type=sale" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-emerald-600/25 transition hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl dark:shadow-emerald-500/20">
                Gurisha
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <Link to="/create-listing?type=rent" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#C45A1F] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#C45A1F]/25 transition hover:-translate-y-0.5 hover:bg-[#A84A15] hover:shadow-xl dark:shadow-[#C45A1F]/20">
                Kodesha
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-emerald-100 via-[#FDF1E9] to-white blur-xl dark:from-emerald-500/20 dark:via-[#C45A1F]/10 dark:to-transparent" />

            <div className="relative rounded-3xl border border-slate-200 bg-[#f7faff] p-6 shadow-sm sm:p-8 dark:border-slate-700/60 dark:bg-slate-800/50 dark:shadow-black/40">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C45A1F] to-[#A84A15] text-white shadow-lg shadow-[#C45A1F]/30 ring-1 ring-white/40">
                  <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 10h18" /><path d="M5 10V6l7-3 7 3v4" /><path d="M5 10v10h14V10" /><path d="M9 20v-5h6v5" />
                  </svg>
                </div>
                <div>
                  <p className="font-black">Byoroshye, intambwe ku yindi</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Gurisha cyangwa kodesha mu minota mike
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                {[
                  ["1", "Fungura konti yawe"],
                  ["2", "Hitamo: gurisha cyangwa kodesha"],
                  ["3", "Shyiraho amafoto, ibisobanuro, nimero"],
                  ["4", "Tegereza abaguzi bakwandikire"],
                ].map(([number, label]) => (
                  <div key={number} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-[#C45A1F]/40 dark:border-slate-700 dark:bg-slate-900/60">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDF1E9] text-sm font-black text-[#C45A1F] dark:bg-[#C45A1F]/20 dark:text-[#E8956B] dark:ring-1 dark:ring-[#C45A1F]/30">
                      {number}
                    </span>
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── SAFETY ───── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-8 dark:border-amber-500/30 dark:bg-amber-500/10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-200/40 blur-3xl dark:bg-amber-500/10" />

          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 shadow-sm ring-1 ring-amber-200 dark:bg-amber-500/20 dark:text-amber-300 dark:ring-amber-500/30">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />
                <path d="M12 8v4" /><path d="M12 16h.01" />
              </svg>
            </div>

            <div>
              <h2 className="text-lg font-black text-amber-950 dark:text-amber-200">
                Jya ugura cyangwa ukodesha witonze
              </h2>
              <p className="mt-2 text-sm leading-7 text-amber-900/80 dark:text-amber-100/70">
                Banza urebe neza ikintu cyangwa inzu, ubaze ibibazo bikenewe, kandi mwumvikane ku buryo bwo guhererekanya cyangwa kwishyura.
                Ntukohereze amafaranga utabanje kugenzura amakuru n'ubwizerwe bw'uwo muganira. <strong className="font-black text-amber-900 dark:text-amber-200">KUBIKODESHWA</strong>, sura inzu mbere yo kwishyura.
                KUGURISHA.COM ihuza abaguzi n'abagurisha/abakodesha; buri ruhande rugomba kwitwararika mu masezerano rugirana n'urundi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── FINAL CTA ───── */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14 dark:bg-slate-900 dark:ring-1 dark:ring-slate-800">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#C45A1F]/30 blur-3xl dark:bg-[#C45A1F]/20" />
          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-[#A84A15]/20 blur-3xl dark:bg-[#A84A15]/15" />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                Witeguye gutangira?
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                Shakisha ibicuruzwa, reba ibikodeshwa, cyangwa shyiraho itangazo ryawe — byose kuri KUGURISHA.COM.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Link to="/" className="inline-flex items-center justify-center rounded-xl bg-[#C45A1F] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#C45A1F]/25 transition hover:-translate-y-0.5 hover:bg-[#A84A15]">
                Shakisha
              </Link>
              <Link to="/ibikodeshwa" className="inline-flex items-center justify-center rounded-xl bg-[#3B708B] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#3B708B]/25 transition hover:-translate-y-0.5 hover:bg-[#2A5266]">
                Ibikodeshwa
              </Link>
              <Link to="/CreatewantedAd" className="inline-flex items-center justify-center rounded-xl bg-[#D97435] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#D97435]/25 transition hover:-translate-y-0.5 hover:bg-[#C45A1F]">
                Saba icyo ushaka
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default HowItWorks