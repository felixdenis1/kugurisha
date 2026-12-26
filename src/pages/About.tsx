import { useEffect, useState } from "react"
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
  Home: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v11h14V9" />
      <path d="M9 20v-6h6v6" />
    </svg>
  ),
  Search: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  ),
  Store: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10h18l-2-6H5l-2 6Z" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-5h6v5" />
    </svg>
  ),
  Message: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  ),
  Users: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Shield: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  Check: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5L20 7" />
    </svg>
  ),
  Plus: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  Document: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  ),
  Globe: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
    </svg>
  ),
  Building: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21h18" />
      <path d="M5 21V7l8-4 8 4v14" />
      <path d="M9 21v-6h6v6" />
      <path d="M10 11h4" />
    </svg>
  ),
  Door: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" />
    </svg>
  ),
}

function About() {
  const [showSellHeadline, setShowSellHeadline] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setShowSellHeadline((prev) => !prev)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F4F5F7] text-slate-900 antialiased transition-colors duration-300 dark:bg-[#0B0D11] dark:text-slate-100">
      <style>{`
        @keyframes aboutReveal {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes aboutHeadingSlow {
          0% { opacity: 0; transform: translateY(6px); }
          18% { opacity: 1; transform: translateY(0); }
          84% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-5px); }
        }
        .about-reveal {
          animation: aboutReveal 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .about-heading-slow {
          animation: aboutHeadingSlow 5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .about-classic-underline {
          text-decoration: underline;
          text-decoration-thickness: 1.5px;
          text-underline-offset: 7px;
          text-decoration-color: rgba(217, 107, 82, 0.68);
        }
        .dark .about-classic-underline {
          text-decoration-color: rgba(226, 134, 114, 0.65);
        }
        @media (prefers-reduced-motion: reduce) {
          .about-reveal, .about-heading-slow { animation: none !important; }
        }
      `}</style>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-[#242934] dark:bg-[#10131A]">
        <div className="relative mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-16 lg:px-8">
          <Link
            to="/"
            className="about-reveal inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-slate-700 transition hover:border-[#D96B52] hover:text-[#D96B52] dark:border-[#242934] dark:bg-[#161A22] dark:text-slate-200"
          >
            <Icon.ArrowLeft className="h-3.5 w-3.5" />
            Ahabanza
          </Link>

          <div className="mt-7 grid items-center gap-9 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="about-reveal" style={{ animationDelay: "80ms" }}>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4AB39E]/30 bg-[#4AB39E]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#2E8F7C] dark:text-[#6EE7B7]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4AB39E]" />
                KUGURISHA.COM
              </span>

              <h1 className="mt-4 max-w-3xl text-[28px] font-extrabold leading-[1.14] tracking-tight text-slate-900 dark:text-white sm:text-[40px]">
                Turi kumwe mu
                <span className="block text-[#D96B52]">
                  isoko ryo mu Rwanda.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-[14.5px] leading-7 text-slate-500 dark:text-slate-400">
                KUGURISHA.COM ni urubuga rugamije korohereza Abanyarwanda kugura no kugurisha, bahuriza hamwe abakeneye ibicuruzwa na serivisi n&apos;abafite ibyo batanga ku isoko.
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  to="/create-listing"
                  className="group inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D96B52] px-5 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65B43]"
                >
                  Gurisha ubu
                  <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200/90 bg-white px-5 py-3 text-[13px] font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D96B52] hover:text-[#D96B52] dark:border-[#242934] dark:bg-[#161A22] dark:text-slate-200"
                >
                  Reba ibicuruzwa
                </Link>
              </div>
            </div>

            {/* Right summary card */}
            <div className="about-reveal relative" style={{ animationDelay: "160ms" }}>
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] dark:border-[#242934] dark:bg-[#161A22]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4AB39E]/10 text-[#2E8F7C]">
                    <Icon.Home className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
                      Isoko rimwe
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-slate-500 dark:text-slate-400">
                      Amahirwe menshi kuri buri wese
                    </p>
                  </div>
                </div>

                <div className="my-5 h-px bg-slate-100 dark:bg-[#242934]" />

                <div className="space-y-4">
                  <div className="group flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D96B52]/10 text-[#D96B52] transition-transform duration-300 group-hover:scale-105">
                      <Icon.Search className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-[13.5px] font-bold text-slate-900 dark:text-white">Kugura byoroshye</h2>
                      <p className="mt-0.5 text-[12.5px] leading-5 text-slate-500 dark:text-slate-400">
                        Shakisha ibicuruzwa, urebe ibisobanuro hanyuma uhuze n&apos;ubigurisha.
                      </p>
                    </div>
                  </div>

                  <div className="group flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4AB39E]/10 text-[#2E8F7C] transition-transform duration-300 group-hover:scale-105">
                      <Icon.Store className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-[13.5px] font-bold text-slate-900 dark:text-white">Kugurisha byoroshye</h2>
                      <p className="mt-0.5 text-[12.5px] leading-5 text-slate-500 dark:text-slate-400">
                        Shyiraho amatangazo y&apos;ibyo ugurisha, wongere amahirwe yo kubonwa n&apos;ababikeneye.
                      </p>
                    </div>
                  </div>

                  <div className="group flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#3B708B]/10 text-[#3B708B] transition-transform duration-300 group-hover:scale-105 dark:text-[#7BB1CC]">
                      <Icon.Message className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-[13.5px] font-bold text-slate-900 dark:text-white">Guhana amakuru</h2>
                      <p className="mt-0.5 text-[12.5px] leading-5 text-slate-500 dark:text-slate-400">
                        Abaguzi n&apos;abacuruzi bashobora kuvugana kugira ngo bumvikane ku bicuruzwa.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-slate-100 bg-[#F8F9FA] p-3.5 dark:border-[#242934] dark:bg-[#10131A]">
                  <p className="text-[12.5px] font-bold text-slate-800 dark:text-slate-100">
                    Isoko ryawe ryo mu Rwanda
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-slate-500 dark:text-slate-400">
                    Gura icyo ushaka. Gurisha icyo ufite.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="about-reveal max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D96B52]">
            Icyo tugamije
          </p>
          <h2 className="about-classic-underline mt-2 inline-block text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
            Korohereza abantu gucuruzanya.
          </h2>
          <p className="mt-3.5 text-[14px] leading-7 text-slate-500 dark:text-slate-400">
            Twifuza ko kubona ibyo umuntu akeneye no kugeza ibyo afite ku bandi byoroha, hifashishijwe urubuga rumwe rworoshye gukoresha kandi rwubakiye ku byo abakoresha bo mu Rwanda bakeneye.
          </p>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <article className="about-reveal group rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D96B52]/50 dark:border-[#242934] dark:bg-[#161A22]" style={{ animationDelay: "60ms" }}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D96B52]/10 text-[#D96B52] transition-transform duration-300 group-hover:scale-105">
              <Icon.Shield className="h-4.5 w-4.5" />
            </div>
            <h3 className="mt-3.5 text-[15.5px] font-bold text-slate-900 dark:text-white">Intego yacu</h3>
            <p className="mt-1.5 text-[13px] leading-6 text-slate-500 dark:text-slate-400">
              Guhuza abaguzi n&apos;abagurisha, koroshya kubona ibicuruzwa no gufasha abantu kwamamaza ibyo bafite ku buryo bworoshye.
            </p>
          </article>

          <article className="about-reveal group rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B708B]/50 dark:border-[#242934] dark:bg-[#161A22]" style={{ animationDelay: "120ms" }}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B708B]/10 text-[#3B708B] transition-transform duration-300 group-hover:scale-105 dark:text-[#7BB1CC]">
              <Icon.Globe className="h-4.5 w-4.5" />
            </div>
            <h3 className="mt-3.5 text-[15.5px] font-bold text-slate-900 dark:text-white">Icyerekezo cyacu</h3>
            <p className="mt-1.5 text-[13px] leading-6 text-slate-500 dark:text-slate-400">
              Gukomeza guteza imbere isoko ryo kuri internet ryorohereza Abanyarwanda kugura no kugurisha ibintu bitandukanye, harimo ibikoresho, ibikoresho byo mu rugo, ubutaka n&apos;amazu.
            </p>
          </article>
        </div>
      </section>

      {/* Rental Section */}
      <section className="relative overflow-hidden border-y border-slate-200/80 bg-white dark:border-[#242934] dark:bg-[#10131A]">
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="about-reveal mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B708B]/25 bg-[#3B708B]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#3B708B] dark:text-[#7BB1CC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D96B52]" />
              INZU ZO KUKODESHA
            </span>
            <h2 className="about-classic-underline mt-3.5 inline-block text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
              Niba ufite inzu, uyikodeshe hano.
            </h2>
            <p className="mt-3.5 text-[14px] leading-7 text-slate-500 dark:text-slate-400">
              KUGURISHA.COM ikugezaho uburyo bworoshye bwo kwamamaza inzu yawe. Icyumba, apartema, cyangwa inzu isanzwe — yose ishobora kugaragara ku isoko ryacu mu buryo bweruye kandi bwizewe.
            </p>
          </div>

          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            {/* For landlords */}
            <article className="about-reveal group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8F9FA] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D96B52]/50 dark:border-[#242934] dark:bg-[#161A22]" style={{ animationDelay: "80ms" }}>
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D96B52] text-white transition-transform duration-300 group-hover:scale-105">
                  <Icon.Building className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[15.5px] font-bold tracking-tight text-slate-900 dark:text-white">
                    Niba ufite inzu yo gukodesha
                  </h3>
                  <p className="mt-0.5 text-[12.5px] text-slate-500 dark:text-slate-400">
                    Shyira itangazo ryawe ku isoko
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[13.5px] leading-7 text-slate-600 dark:text-slate-400">
                Niba ufite icyumba, apartema, cyangwa inzu isanzwe ushaka kukodesha, ushobora kuyishyira ku rubuga hano. Itangazo ryawe rigomba kugaragaza neza amafoto y&apos;inzu, ibisobanuro birambuye, n&apos;igiciro cy&apos;ukwezi.
              </p>

              <ul className="mt-4 space-y-2.5">
                {[
                  { t: "Amafoto meza y'inzu", d: "werekane ibice byose by'ingenzi." },
                  { t: "Ibisobanuro birambuye", d: "uko inzu imeze, ibice byayo n'ibikoresho biyirimo." },
                  { t: "Igiciro cy'ukwezi", d: "tanga igiciro gisobanutse kandi kigaragara." },
                  { t: "Aho iherereye", d: "menyesha akarere n'ahantu nyaburanga." },
                ].map((item) => (
                  <li key={item.t} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#D96B52]/15 text-[#D96B52]">
                      <Icon.Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="text-[12.5px] leading-6 text-slate-600 dark:text-slate-400">
                      <strong className="font-bold text-slate-900 dark:text-slate-100">{item.t}</strong> — {item.d}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to="/create-listing"
                className="group/btn mt-6 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D96B52] px-5 py-2.5 text-[12.5px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65B43]"
              >
                Shyira inzu yawe ku isoko
                <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
            </article>

            {/* For tenants */}
            <article className="about-reveal group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8F9FA] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B708B]/50 dark:border-[#242934] dark:bg-[#161A22]" style={{ animationDelay: "140ms" }}>
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3B708B] text-white transition-transform duration-300 group-hover:scale-105">
                  <Icon.Search className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[15.5px] font-bold tracking-tight text-slate-900 dark:text-white">
                    Niba ushaka inzu yo gukodesha
                  </h3>
                  <p className="mt-0.5 text-[12.5px] text-slate-500 dark:text-slate-400">
                    Shakisha inzu ikwiye hano
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[13.5px] leading-7 text-slate-600 dark:text-slate-400">
                Niba ushaka inzu yo gukodesha, uri ahantu heza. Ushobora kubona inzu zose zishyizwe ku rubuga, ugasuzuma amafoto, ibisobanuro, igiciro cy&apos;ukwezi ndetse n&apos;aho iherereye — hanyuma ugahitamo iyo ikwiye.
              </p>

              <ul className="mt-4 space-y-2.5">
                {[
                  "Reba inzu zose zishyizweho n'abantu batandukanye.",
                  "Gereranya ibiciro n'ahantu kugira ngo uhitemo neza.",
                  "Huza n'umukodesha ugasobanura ibyo ushaka.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#3B708B]/15 text-[#3B708B] dark:text-[#7BB1CC]">
                      <Icon.Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="text-[12.5px] leading-6 text-slate-600 dark:text-slate-400">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to="/ibikodeshwa"
                className="group/btn mt-6 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-[12.5px] font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B708B] hover:text-[#3B708B] dark:border-[#242934] dark:bg-[#10131A] dark:text-slate-200"
              >
                Shakisha inzu zo gukodesha
                <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
            </article>
          </div>

          {/* Property types */}
          <div className="mt-9">
            <p className="text-center text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-400">
              Ubwoko bw&apos;inzu ushobora gushyiraho
            </p>
            <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
              <div className="about-reveal rounded-2xl border border-slate-200/90 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-0.5 dark:border-[#242934] dark:bg-[#161A22]">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#D96B52]/10 text-[#D96B52]">
                  <Icon.Door className="h-4.5 w-4.5" />
                </div>
                <h4 className="mt-3 text-[13.5px] font-bold text-slate-900 dark:text-white">Icyumba</h4>
                <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">
                  Icyumba cyo mu nzu cyangwa cyigenga
                </p>
              </div>

              <div className="about-reveal rounded-2xl border border-slate-200/90 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-0.5 dark:border-[#242934] dark:bg-[#161A22]" style={{ animationDelay: "60ms" }}>
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B708B]/10 text-[#3B708B] dark:text-[#7BB1CC]">
                  <Icon.Building className="h-4.5 w-4.5" />
                </div>
                <h4 className="mt-3 text-[13.5px] font-bold text-slate-900 dark:text-white">Aparitama</h4>
                <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">
                  Aparitama yigenga n&apos;ibikoresho byayo
                </p>
              </div>

              <div className="about-reveal rounded-2xl border border-slate-200/90 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-0.5 dark:border-[#242934] dark:bg-[#161A22]" style={{ animationDelay: "120ms" }}>
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#4AB39E]/10 text-[#2E8F7C]">
                  <Icon.Home className="h-4.5 w-4.5" />
                </div>
                <h4 className="mt-3 text-[13.5px] font-bold text-slate-900 dark:text-white">Inzu isanzwe</h4>
                <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">
                  Inzu yuzuye n&apos;ibice byayo byose
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WANTED / REQUESTS SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-[#242934] dark:bg-[#10131A]">
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="about-reveal mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B708B]/25 bg-[#3B708B]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#3B708B] dark:text-[#7BB1CC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D96B52]" />
              ISOKO RY&apos;IBYIFUZO
            </span>
            <h2 className="about-classic-underline mt-3.5 inline-block text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
              Ntibisanzwe — <span className="text-[#D96B52]">vuga icyo ushaka.</span>
            </h2>
            <p className="mt-3.5 text-[14px] leading-7 text-slate-500 dark:text-slate-400">
              Ntugomba kubona gusa ibyo abandi bagurisha. Ushobora <strong className="font-bold text-slate-900 dark:text-white">kuvuga icyo ushaka</strong> n&apos;ingengo y&apos;imari yawe — abagurisha bafite ibyo ushaka bazabona icyifuzo cyawe, bakakwandikira.
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: <Icon.Document className="h-4.5 w-4.5" />,
                title: "Andika icyo ushaka",
                desc: "Vuga ikintu ushaka, ingano, ibara, n'ingengo y'imari yawe. Bidategetswe kuba ari ikintu kimwe — ushobora kuvuga byinshi.",
                badge: "bg-[#D96B52]/10 text-[#D96B52]",
              },
              {
                icon: <Icon.Users className="h-4.5 w-4.5" />,
                title: "Abagurisha barabona",
                desc: "Icyifuzo cyawe kigaragara mu Isoko ry'Ibyifuzo. Abagurisha bafite ibyo ushaka bashobora kukwandikira cyangwa bakaguhamagara.",
                badge: "bg-[#3B708B]/10 text-[#3B708B] dark:text-[#7BB1CC]",
              },
              {
                icon: <Icon.Message className="h-4.5 w-4.5" />,
                title: "Mwumvikane",
                desc: "Ushobora kuvugana n'ubwohereje igisubizo, ukabaza ibibazo, ukagera ku masezerano. Ntacyo utakora ku isoko.",
                badge: "bg-[#4AB39E]/10 text-[#2E8F7C]",
              },
            ].map((item, idx) => (
              <article
                key={item.title}
                className="about-reveal group rounded-2xl border border-slate-200/90 bg-[#F8F9FA] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D96B52]/40 dark:border-[#242934] dark:bg-[#161A22]"
                style={{ animationDelay: `${idx * 70}ms` }}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.badge} transition-transform duration-300 group-hover:scale-105`}>
                  {item.icon}
                </div>
                <h3 className="mt-3.5 text-[14.5px] font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-6 text-slate-500 dark:text-slate-400">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/CreatewantedAd"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D96B52] px-5 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65B43]"
            >
              <Icon.Plus className="h-4 w-4" />
              Vuga icyo ushaka
            </Link>

            <Link
              to="/wanted"
              className="group inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-5 py-3 text-[13px] font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B708B] hover:text-[#3B708B] dark:border-[#242934] dark:bg-[#161A22] dark:text-slate-200"
            >
              Reba ibyifuzo byose
              <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-slate-200/80 bg-white dark:border-[#242934] dark:bg-[#10131A]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="about-reveal mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D96B52]">
              Amahame yacu
            </p>
            <h2 className="about-classic-underline mt-2.5 inline-block text-[22px] font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[26px]">
              Ibyo twubakiraho
            </h2>
            <p className="mt-3.5 text-[14px] leading-7 text-slate-500 dark:text-slate-400">
              Dushaka gukora urubuga rworoshye, rufasha abantu kandi rukomeza kunozwa hashingiwe ku byo bakeneye.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="about-reveal group rounded-2xl border border-slate-200/90 bg-[#F8F9FA] p-6 transition-all duration-300 hover:-translate-y-0.5 dark:border-[#242934] dark:bg-[#161A22]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B708B]/10 text-[#3B708B] transition-transform duration-300 group-hover:scale-105 dark:text-[#7BB1CC]">
                <Icon.Users className="h-4.5 w-4.5" />
              </div>
              <h3 className="mt-3.5 text-[14.5px] font-bold text-slate-900 dark:text-white">Guhuza abantu</h3>
              <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500 dark:text-slate-400">
                Korohereza abaguzi n&apos;abagurisha kubona abo bahuza n&apos;ibyo bakeneye.
              </p>
            </div>

            <div className="about-reveal group rounded-2xl border border-slate-200/90 bg-[#F8F9FA] p-6 transition-all duration-300 hover:-translate-y-0.5 dark:border-[#242934] dark:bg-[#161A22]" style={{ animationDelay: "60ms" }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D96B52]/10 text-[#D96B52] transition-transform duration-300 group-hover:scale-105">
                <Icon.Shield className="h-4.5 w-4.5" />
              </div>
              <h3 className="mt-3.5 text-[14.5px] font-bold text-slate-900 dark:text-white">Ubworoherane</h3>
              <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500 dark:text-slate-400">
                Gutegura uburyo bworoshye bwo gushakisha no gushyira amatangazo ku rubuga.
              </p>
            </div>

            <div className="about-reveal group rounded-2xl border border-slate-200/90 bg-[#F8F9FA] p-6 transition-all duration-300 hover:-translate-y-0.5 sm:col-span-2 lg:col-span-1 dark:border-[#242934] dark:bg-[#161A22]" style={{ animationDelay: "120ms" }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4AB39E]/10 text-[#2E8F7C] transition-transform duration-300 group-hover:scale-105">
                <Icon.Globe className="h-4.5 w-4.5" />
              </div>
              <h3 className="mt-3.5 text-[14.5px] font-bold text-slate-900 dark:text-white">Kwita ku Rwanda</h3>
              <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500 dark:text-slate-400">
                Kubaka ubunararibonye bujyanye n&apos;ibyo abakoresha bo mu Rwanda bakeneye.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="about-reveal relative overflow-hidden rounded-2xl bg-slate-900 px-6 py-9 text-white sm:px-9 sm:py-10 dark:bg-[#161A22] dark:ring-1 dark:ring-[#242934]">
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D96B52]">
                Tangira uyu munsi
              </p>
              <h2 className="mt-2 text-[22px] font-extrabold tracking-tight sm:text-[26px]">
                <span
                  key={showSellHeadline ? "rent" : "sell"}
                  className="about-heading-slow about-classic-underline inline-block"
                >
                  {showSellHeadline
                    ? "Ufite icyo ushaka kugurisha cyangwa inzu yo gukodesha?"
                    : "Ufite inzu cyangwa igicuruzwa ushaka kugeza ku bandi?"}
                </span>
              </h2>
              <p className="mt-3 text-[13.5px] leading-6 text-slate-300">
                Shyira itangazo ryawe kuri KUGURISHA.COM, cyangwa ushakishe ibicuruzwa n&apos;inzu ushaka.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
              <Link
                to="/create-listing"
                className="inline-flex items-center justify-center rounded-lg bg-[#D96B52] px-5 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C65B43]"
              >
                Tangira kugurisha
              </Link>

              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15"
              >
                Shakisha ibicuruzwa
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About