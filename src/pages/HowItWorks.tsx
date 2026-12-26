import { Link } from "react-router-dom"

type IconProps = { className?: string }

const Icon = {
  ArrowLeft: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  ),
  Search: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  ),
  Eye: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Heart: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
  Shield: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  Home: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v11h14V9" />
      <path d="M9 20v-6h6v6" />
    </svg>
  ),
  Chart: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3v18h18" />
      <path d="m7 12 4-4 4 4 5-5" />
    </svg>
  ),
  Pin: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
      <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0z" />
    </svg>
  ),
  Key: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="15" r="4" />
      <path d="m10.85 12.15 8.4-8.4M18 5h4v4" />
    </svg>
  ),
  Plus: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  Store: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10h18" />
      <path d="M5 10V6l7-3 7 3v4" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-5h6v5" />
    </svg>
  ),
  Message: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
    </svg>
  ),
  Sparkle: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09z" />
    </svg>
  ),
  Cart: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13 5.4 5M7 13l-2 5h13" />
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="17" cy="20" r="1.5" />
    </svg>
  ),
  Phone: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  Check: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 4 4L19 6" />
    </svg>
  ),
  X: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  Info: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4M12 16h.01" />
    </svg>
  ),
}

const buySteps = [
  {
    number: "01",
    title: "Shakisha icyo ukeneye",
    description:
      "Koresha search ya KUGURISHA.COM cyangwa AI, ushakishe ibicuruzwa, inzu, imodoka n'ibindi byose biri ku isoko.",
    icon: <Icon.Search className="h-5 w-5" />,
  },
  {
    number: "02",
    title: "Reba ibisobanuro",
    description:
      "Fungura itangazo urebe amafoto, igiciro, aho kiri n'ibindi bisobanuro. Kubikodeshwa hari n'ibyumba n'ubwiherero.",
    icon: <Icon.Eye className="h-5 w-5" />,
  },
  {
    number: "03",
    title: "Bika cyangwa vugana",
    description:
      "Kanda kuri ❤ kubika icyo ukunze, cyangwa koresha ubutumwa bwo kuri rubuga uve kuri listing.",
    icon: <Icon.Heart className="h-5 w-5" />,
  },
  {
    number: "04",
    title: "Mwumvikane",
    description:
      "Muganire ku giciro, aho muzahurira n'uburyo bwo guhererekanya. Banza ugenzure neza mbere yo kwishyura.",
    icon: <Icon.Shield className="h-5 w-5" />,
  },
]

const rentSteps = [
  {
    number: "01",
    title: "Hitamo ubwoko",
    description:
      "Inzu, imodoka, cyangwa ibindi bikoresho — buri bwoko bufite filtre zihariye zikugirira byoroshye.",
    icon: <Icon.Home className="h-5 w-5" />,
  },
  {
    number: "02",
    title: "Genzura ibiciro",
    description:
      "Gereranya ibiciro by'ukwezi, ibyumba, ubwiherero n'ahantu. Inzu ziri ku isoko zose zigaragara.",
    icon: <Icon.Chart className="h-5 w-5" />,
  },
  {
    number: "03",
    title: "Sura cyangwa baza",
    description:
      "Ushobora kujya kureba inzu ku murongo cyangwa ukavugana n'umukodesha ku butumwa — ibyo ni wowe uhitamo.",
    icon: <Icon.Pin className="h-5 w-5" />,
  },
  {
    number: "04",
    title: "Kodesha",
    description:
      "Mwumvikane ku masezerano, igihe n'uburyo bwo kwishyura. Banza usuzume inzu cyangwa ikintu mbere yo kwishyura.",
    icon: <Icon.Key className="h-5 w-5" />,
  },
]

const requestSteps = [
  {
    number: "01",
    title: "Andika icyo ushaka",
    description:
      "Vuga ikintu ushaka, ingano, ibara, aho ushaka kubona n'ingengo y'imari yawe. Bidategetswe kuba ari ikintu kimwe.",
    icon: <Icon.Plus className="h-5 w-5" />,
  },
  {
    number: "02",
    title: "Shyira ku isoko",
    description:
      "Icyifuzo cyawe kigaragara mu Isoko ry'Ibyifuzo. Abagurisha bafite ibyo ushaka babona icyo ushaka, bakakwandikira.",
    icon: <Icon.Store className="h-5 w-5" />,
  },
  {
    number: "03",
    title: "Subiza abagurisha",
    description:
      "Abagurisha bafite ibyo ushaka bazakwandikira cyangwa bakaguhamagara. Subiza, baza ibibazo, mwumvikane ku giciro.",
    icon: <Icon.Message className="h-5 w-5" />,
  },
  {
    number: "04",
    title: "Gura neza",
    description:
      "Umaze kubona ugurisha ukwiye, reba ikintu, mwumvikane kandi ugure neza. Banza usuzume ibintu mbere yo kwishyura.",
    icon: <Icon.Shield className="h-5 w-5" />,
  },
]

const capabilities = [
  {
    title: "Gura",
    description: "Shakisha ibicuruzwa ku isoko, ubone ibiciro n'amafoto.",
    to: "/",
    badge: "bg-[#D96B52]/10 text-[#D96B52]",
    icon: <Icon.Cart className="h-5 w-5" />,
  },
  {
    title: "Gurisha",
    description: "Shyiraho ibyo ufite ku isoko mu buryo bworoshye.",
    to: "/create-listing?type=sale",
    badge: "bg-[#4AB39E]/10 text-[#2E8F7C]",
    icon: <Icon.Store className="h-5 w-5" />,
  },
  {
    title: "Kodesha",
    description: "Inzu, imodoka cyangwa ibindi bikoresho — kubikodesha ni byoroshye.",
    to: "/ibikodeshwa",
    badge: "bg-[#3B708B]/10 text-[#3B708B]",
    icon: <Icon.Key className="h-5 w-5" />,
  },
  {
    title: "Saba",
    description: "Vuga icyo ushaka n'ingengo y'imari yawe — abagurisha bazakubonera.",
    to: "/CreatewantedAd",
    badge: "bg-[#D96B52]/10 text-[#D96B52]",
    icon: <Icon.Message className="h-5 w-5" />,
  },
  {
    title: "Bika",
    description: "Kanda kuri ❤ kubika ibyo ukunze, uzabyagarukire igihe ushakiye.",
    to: "/favorites",
    badge: "bg-[#D96B52]/10 text-[#D96B52]",
    icon: <Icon.Heart className="h-5 w-5" />,
  },
  {
    title: "Vugana",
    description: "Andikira ugurisha cyangwa umukodesha ukoresheje ubutumwa bwo kuri rubuga.",
    to: "/messages",
    badge: "bg-[#3B708B]/10 text-[#3B708B]",
    icon: <Icon.Message className="h-5 w-5" />,
  },
  {
    title: "Baza AI",
    description: "Shakisha ukoresheje ururimi rusanzwe — AI izakubonera ibyo ushaka.",
    to: "/ai-search",
    badge: "bg-[#4AB39E]/10 text-[#2E8F7C]",
    icon: <Icon.Sparkle className="h-5 w-5" />,
  },
]

function StepCard({
  step,
  index = 0,
}: {
  step: { number: string; title: string; description: string; icon: React.ReactNode }
  index?: number
}) {
  const badgeStyles = [
    "bg-[#D96B52]/10 text-[#D96B52]",
    "bg-[#3B708B]/10 text-[#3B708B] dark:text-[#7BB1CC]",
    "bg-[#4AB39E]/10 text-[#2E8F7C]",
    "bg-[#D96B52]/10 text-[#D96B52]",
  ]
  const badge = badgeStyles[index % badgeStyles.length]

  return (
    <article
      className="hiw-reveal group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D96B52]/40 dark:border-[#242934] dark:bg-[#161A22]"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <span className="absolute right-4 top-4 text-3xl font-extrabold tracking-tighter text-slate-100 transition-colors duration-300 group-hover:text-slate-200/80 dark:text-[#242934]">
        {step.number}
      </span>
      <div className={`relative flex h-10 w-10 items-center justify-center rounded-xl ${badge} transition-transform duration-300 group-hover:scale-105`}>
        {step.icon}
      </div>
      <h3 className="relative mt-4 text-[14.5px] font-bold text-slate-900 dark:text-white">
        {step.title}
      </h3>
      <p className="mt-1.5 text-[13px] leading-6 text-slate-500 dark:text-slate-400">
        {step.description}
      </p>
    </article>
  )
}

function HowItWorks() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F4F5F7] text-slate-900 antialiased transition-colors duration-300 dark:bg-[#0B0D11] dark:text-slate-100">
      <style>{`
        @keyframes hiwReveal {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hiw-reveal {
          animation: hiwReveal 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .hiw-classic-underline {
          text-decoration: underline;
          text-decoration-thickness: 1.5px;
          text-underline-offset: 7px;
          text-decoration-color: rgba(217, 107, 82, 0.68);
        }
        .dark .hiw-classic-underline {
          text-decoration-color: rgba(226, 134, 114, 0.65);
        }
        @media (prefers-reduced-motion: reduce) {
          .hiw-reveal { animation: none !important; }
        }
      `}</style>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-[#242934] dark:bg-[#10131A]">
        <div className="relative mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-16 lg:px-8">
          <Link
            to="/"
            className="hiw-reveal inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition hover:border-[#D96B52] hover:text-[#D96B52] dark:border-[#242934] dark:bg-[#161A22] dark:text-slate-200"
          >
            <Icon.ArrowLeft className="h-3.5 w-3.5" />
            Ahabanza
          </Link>

          <div className="mx-auto mt-8 max-w-3xl text-center">
            <span className="hiw-reveal inline-flex items-center gap-1.5 rounded-full border border-[#4AB39E]/30 bg-[#4AB39E]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#2E8F7C] dark:text-[#6EE7B7]" style={{ animationDelay: "60ms" }}>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4AB39E]" />
              KUGURISHA.COM
            </span>

            <h1 className="hiw-reveal mt-4 text-[28px] font-extrabold leading-[1.14] tracking-tight text-slate-900 dark:text-white sm:text-[40px]" style={{ animationDelay: "120ms" }}>
              Gura. Gurisha. Kodesha. Saba.
              <span className="block text-[#D96B52]">
                Byose ahantu hamwe.
              </span>
            </h1>

            <p className="hiw-reveal mx-auto mt-4 max-w-2xl text-[14.5px] leading-7 text-slate-500 dark:text-slate-400" style={{ animationDelay: "180ms" }}>
              KUGURISHA.COM ni isoko ryawe ryuzuye. Gura, gurisha, kodesha, saba icyo ushaka, bika ibyo ukunze, kandi vugane n&apos;abandi — byose ku rubuga rumwe.
            </p>

            <div className="hiw-reveal mt-6 flex flex-col justify-center gap-2.5 sm:flex-row" style={{ animationDelay: "240ms" }}>
              <Link
                to="/"
                className="group inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D96B52] px-5 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65B43]"
              >
                Tangira gushakisha
                <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/create-listing"
                className="inline-flex items-center justify-center rounded-lg border border-slate-200/90 bg-white px-5 py-3 text-[13px] font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D96B52] hover:text-[#D96B52] dark:border-[#242934] dark:bg-[#161A22] dark:text-slate-200"
              >
                Shyiraho itangazo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU CAN DO */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="hiw-reveal max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D96B52]">
            Byose hamwe
          </p>
          <h2 className="hiw-classic-underline mt-2 inline-block text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
            Ibyo ushobora gukora
          </h2>
          <p className="mt-3.5 text-[14px] leading-7 text-slate-500 dark:text-slate-400">
            Uru rubuga rwakorewe Abanyarwanda — gura, gurisha, kodesha, saba, bika, vugana, cyangwa baza AI.
          </p>
        </div>

        <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, idx) => (
            <Link
              key={c.title}
              to={c.to}
              className="hiw-reveal group rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D96B52]/40 dark:border-[#242934] dark:bg-[#161A22]"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.badge} transition-transform duration-300 group-hover:scale-105`}>
                {c.icon}
              </div>
              <h3 className="mt-3.5 text-[14.5px] font-bold text-slate-900 dark:text-white">
                {c.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-6 text-slate-500 dark:text-slate-400">
                {c.description}
              </p>
              <span className="mt-3.5 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#D96B52] transition-all duration-300 group-hover:gap-2">
                Tangira
                <Icon.ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* BUY STEPS */}
      <section className="border-y border-slate-200/80 bg-white dark:border-[#242934] dark:bg-[#10131A]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="hiw-reveal max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D96B52]">
              Intambwe zo kugura
            </p>
            <h2 className="hiw-classic-underline mt-2 inline-block text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
              Uko ugura kuri KUGURISHA.COM
            </h2>
            <p className="mt-3.5 text-[14px] leading-7 text-slate-500 dark:text-slate-400">
              Kurikiza izi ntambwe kugira ngo ubone icyo ukeneye, ubike ibyo ukunze, cyangwa uvugane n&apos;ugurisha.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {buySteps.map((step, idx) => (
              <StepCard key={step.number} step={step} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* REQUEST STEPS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="hiw-reveal max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D96B52]">
            Ntibisanzwe — vuga icyo ushaka
          </p>
          <h2 className="hiw-classic-underline mt-2 inline-block text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
            Uko usaba icyo ushaka
          </h2>
          <p className="mt-3.5 text-[14px] leading-7 text-slate-500 dark:text-slate-400">
            Ntugomba kubona gusa ibyo abandi bagurisha. Ushobora{" "}
            <strong className="font-bold text-slate-900 dark:text-white">kuvuga icyo ushaka</strong>{" "}
            n&apos;ingengo y&apos;imari yawe, abagurisha bafite ibyo ushaka bakabona icyifuzo cyawe.{" "}
            <Link to="/wanted" className="font-bold text-[#D96B52] hover:underline">
              Reba ibyifuzo →
            </Link>
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {requestSteps.map((step, idx) => (
            <StepCard key={step.number} step={step} index={idx} />
          ))}
        </div>
      </section>

      {/* HOW TO CONTACT */}
      <section className="border-y border-slate-200/80 bg-white dark:border-[#242934] dark:bg-[#10131A]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="hiw-reveal max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D96B52]">
              Ihuza
            </p>
            <h2 className="hiw-classic-underline mt-2 inline-block text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
              Uko uhuza n&apos;ugurisha cyangwa umukodesha
            </h2>
            <p className="mt-3.5 text-[14px] leading-7 text-slate-500 dark:text-slate-400">
              KUGURISHA.COM iguha <strong className="font-bold text-slate-900 dark:text-white">uburyo bubiri</strong> bwo
              kuvugana n&apos;ubwohereje itangazo — ubutumwa bwo kuri rubuga cyangwa telefoni. Hitamo uko ubishaka.
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {/* Chat method */}
            <article className="hiw-reveal rounded-2xl border border-slate-200/90 bg-[#F8F9FA] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D96B52]/40 dark:border-[#242934] dark:bg-[#161A22]">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D96B52] text-white">
                  <Icon.Message className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#D96B52]">
                    Uburyo bwa 1
                  </p>
                  <h3 className="mt-0.5 text-[16px] font-bold text-slate-900 dark:text-white">
                    Andikira ku rubuga (Chat)
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[13.5px] leading-7 text-slate-600 dark:text-slate-400">
                Kuri buri listing, uzabona buto ya <strong className="font-bold text-slate-900 dark:text-white">&quot;Vugisha ugurisha&quot;</strong>.
                Kanda, andika ubutumwa bwawe, hanyuma ubone igisubizo mu <strong className="font-bold text-slate-900 dark:text-white">Butumwa</strong> bwawe.
              </p>

              <ul className="mt-4 space-y-2.5">
                {[
                  "Ntibisaba telefoni — ukoresha ubutumwa gusa.",
                  "Ushobora kubaza ibibazo byinshi ku kintu kimwe.",
                  "Ubutumwa bwawe buhabwa umwanya wihariye mu butumwa.",
                  "Umukodesha/ugurisha ashobora gusubiza igihe ari kuri rubuga.",
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#D96B52]/15 text-[#D96B52]">
                      <Icon.Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="text-[12.5px] leading-6 text-slate-600 dark:text-slate-400">{tip}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/messages"
                className="group mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#D96B52] px-4 py-2.5 text-[12.5px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65B43]"
              >
                Reba ubutumwa bwawe
                <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </article>

            {/* Phone method */}
            <article className="hiw-reveal rounded-2xl border border-slate-200/90 bg-[#F8F9FA] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B708B]/50 dark:border-[#242934] dark:bg-[#161A22]" style={{ animationDelay: "80ms" }}>
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B708B] text-white">
                  <Icon.Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#3B708B] dark:text-[#7BB1CC]">
                    Uburyo bwa 2
                  </p>
                  <h3 className="mt-0.5 text-[16px] font-bold text-slate-900 dark:text-white">
                    Hamagara (Telefoni)
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-[13.5px] leading-7 text-slate-600 dark:text-slate-400">
                Niba ugurisha/umukodesha yashyize nimero ye, uzabona buto ya <strong className="font-bold text-slate-900 dark:text-white">&quot;Hamagara ugurisha&quot;</strong>.
                Kuri telefoni, ikanda ihita ihamagara. Kuri mudasobwa, nimero iragaragara — ushobora kuyikoporora.
              </p>

              <ul className="mt-4 space-y-2.5">
                {[
                  "Ugurisha agena niba nimero ye igaragara — biri muri control ye.",
                  "Kuri telefoni, ukanda rimwe uhamagara ubwo nyine.",
                  "Kuri mudasobwa, hakoresha 'Koporora' ukoreshe mudasobwa yawe.",
                  "Ni uburyo bworoshye kandi bwihuse — cyane cyane mu Rwanda.",
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#3B708B]/15 text-[#3B708B] dark:text-[#7BB1CC]">
                      <Icon.Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="text-[12.5px] leading-6 text-slate-600 dark:text-slate-400">{tip}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/ibikodeshwa"
                className="group mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#3B708B] px-4 py-2.5 text-[12.5px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2A5266]"
              >
                Reba ibikodeshwa
                <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </article>
          </div>

          {/* Sellers — how to add phone */}
          <div className="hiw-reveal mt-6 rounded-2xl border border-slate-200/90 bg-[#F8F9FA] p-6 dark:border-[#242934] dark:bg-[#161A22]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D96B52] text-white">
                <Icon.Phone className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#D96B52]">
                  Ku bagurisha n&apos;abakodesha
                </p>
                <h3 className="mt-1 text-[16px] font-bold text-slate-900 dark:text-white">
                  Ongeramo nimero yawe igihe ushyiraho itangazo
                </h3>
                <p className="mt-2 text-[13.5px] leading-7 text-slate-600 dark:text-slate-400">
                  Iyo ushyiraho itangazo rishya kuri <strong className="font-bold text-slate-900 dark:text-white">KUGURISHA.COM</strong>,
                  hari <strong className="font-bold text-slate-900 dark:text-white">uburyo bubiri</strong> bwo kwerekana nimero yawe:
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 dark:border-[#242934] dark:bg-[#10131A]">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#4AB39E]/15 text-[#2E8F7C]">
                        <Icon.Check className="h-3 w-3" />
                      </span>
                      <p className="text-[12.5px] font-bold text-slate-900 dark:text-white">Yego — nshaka guhamagarwa</p>
                    </div>
                    <p className="mt-1.5 text-[11.5px] leading-5 text-slate-500 dark:text-slate-400">
                      Nimero yawe igaragara kuri listing. Abaguzi bazahamagara.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 dark:border-[#242934] dark:bg-[#10131A]">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#D96B52]/15 text-[#D96B52]">
                        <Icon.X className="h-3 w-3" />
                      </span>
                      <p className="text-[12.5px] font-bold text-slate-900 dark:text-white">Oya — ubutumwa gusa</p>
                    </div>
                    <p className="mt-1.5 text-[11.5px] leading-5 text-slate-500 dark:text-slate-400">
                      Abaguzi bazakwandikira gusa. Nimero ntabwo igaragara.
                    </p>
                  </div>
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                  <Icon.Info className="h-3.5 w-3.5 text-[#D96B52]" />
                  Nimero yawe ibikwa mu buryo butekanye — ihabwa abaguzi gusa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RENT STEPS */}
      <section className="border-b border-slate-200/80 bg-white dark:border-[#242934] dark:bg-[#10131A]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="hiw-reveal max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D96B52]">
              Intambwe zo gukodesha
            </p>
            <h2 className="hiw-classic-underline mt-2 inline-block text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
              Uko ukodesha
            </h2>
            <p className="mt-3.5 text-[14px] leading-7 text-slate-500 dark:text-slate-400">
              Waba ushaka inzu, imodoka cyangwa ikindi kintu — ibikodeshwa byose biri ku rubuga rumwe.{" "}
              <Link to="/ibikodeshwa" className="font-bold text-[#D96B52] hover:underline">
                Reba ibikodeshwa →
              </Link>
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rentSteps.map((step, idx) => (
              <StepCard key={step.number} step={step} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SELLING */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2">
          <div className="hiw-reveal">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4AB39E] dark:text-[#6EE7B7]">
              Ku bagurisha n&apos;abakodesha
            </p>

            <h2 className="hiw-classic-underline mt-2 inline-block text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
              Ufite icyo kugurisha cyangwa gukodesha?
            </h2>

            <p className="mt-4 text-[14px] leading-7 text-slate-500 dark:text-slate-400">
              Shyiraho itangazo ry&apos;ibyo ugurisha <strong className="font-bold text-slate-800 dark:text-white">cyangwa</strong> ibyo ukodesha.
              Tanga amafoto, ibisobanuro, igiciro n&apos;ahantu — abantu bazabona bakakwandikira cyangwa bakaguhamagara.
            </p>

            <ul className="mt-5 space-y-3">
              {[
                "Tanga amakuru yumvikana ku kintu cyangwa inzu.",
                "Ongeraho amafoto meza agaragaza uko bimeze.",
                "Shyiraho igiciro kigaragara — cyangwa 'Vugana nanjye'.",
                "Kubikodeshwa, tanga ibyumba, ubwiherero n'ibikoresho.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#4AB39E]/15 text-[#2E8F7C]">
                    <Icon.Check className="h-2.5 w-2.5" />
                  </span>
                  <span className="text-[13px] leading-6 text-slate-600 dark:text-slate-400">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link
                to="/create-listing?type=sale"
                className="group inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#4AB39E] px-5 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#399A86]"
              >
                Gurisha
                <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/create-listing?type=rent"
                className="group inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D96B52] px-5 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65B43]"
              >
                Kodesha
                <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="hiw-reveal" style={{ animationDelay: "100ms" }}>
            <div className="relative rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-[#242934] dark:bg-[#161A22]">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D96B52] text-white">
                  <Icon.Store className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[15px] font-bold text-slate-900 dark:text-white">
                    Byoroshye, intambwe ku yindi
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-slate-500 dark:text-slate-400">
                    Gurisha cyangwa kodesha mu minota mike
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {[
                  ["1", "Fungura konti yawe"],
                  ["2", "Hitamo: gurisha cyangwa kodesha"],
                  ["3", "Shyiraho amafoto, ibisobanuro, nimero"],
                  ["4", "Tegereza abaguzi bakwandikire"],
                ].map(([number, label]) => (
                  <div
                    key={number}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-[#F8F9FA] p-3.5 dark:border-[#242934] dark:bg-[#10131A]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D96B52]/10 text-[12.5px] font-bold text-[#D96B52]">
                      {number}
                    </span>
                    <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-300">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SAFETY */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-14 lg:px-8">
        <div className="hiw-reveal rounded-2xl border border-[#D96B52]/25 bg-[#D96B52]/5 p-6 dark:border-[#D96B52]/30 dark:bg-[#D96B52]/10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D96B52]/15 text-[#D96B52]">
              <Icon.Shield className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">
                Jya ugura cyangwa ukodesha witonze
              </h2>
              <p className="mt-2 text-[13.5px] leading-7 text-slate-600 dark:text-slate-400">
                Banza urebe neza ikintu cyangwa inzu, ubaze ibibazo bikenewe, kandi mwumvikane ku buryo bwo guhererekanya cyangwa kwishyura.
                Ntukohereze amafaranga utabanje kugenzura amakuru n&apos;ubwizerwe bw&apos;uwo muganira.{" "}
                <strong className="font-bold text-slate-900 dark:text-white">KUBIKODESHWA</strong>, sura inzu mbere yo kwishyura.
                KUGURISHA.COM ihuza abaguzi n&apos;abagurisha/abakodesha; buri ruhande rugomba kwitwararika mu masezerano rugirana n&apos;urundi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default HowItWorks