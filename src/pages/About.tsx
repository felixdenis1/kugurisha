import { Link } from "react-router-dom"

function About() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f7faff] text-slate-950 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl dark:bg-blue-500/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-indigo-100/60 blur-3xl dark:bg-indigo-500/10" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Ahabanza
          </Link>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
                <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                KUGURISHA.COM
              </span>

              <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Turi kumwe mu
                <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
                  isoko ryo mu Rwanda.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
                KUGURISHA.COM ni urubuga rugamije korohereza
                Abanyarwanda kugura no kugurisha, bahuriza hamwe
                abakeneye ibicuruzwa na serivisi n'abafite ibyo
                batanga ku isoko.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/create-listing"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 dark:shadow-blue-500/20"
                >
                  Gurisha ubu
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>

                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                >
                  Reba ibicuruzwa
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-100 via-indigo-50 to-white blur-xl dark:from-blue-500/20 dark:via-indigo-500/10 dark:to-transparent" />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-blue-100 bg-white p-6 shadow-xl shadow-slate-200/60 backdrop-blur-sm sm:p-8 dark:border-slate-700/60 dark:bg-slate-800/60 dark:shadow-black/40">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-600/30 ring-1 ring-white/40 dark:from-blue-500 dark:to-indigo-600 dark:shadow-blue-500/30">
                    <svg
                      width="27"
                      height="27"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m3 10 9-7 9 7" />
                      <path d="M5 9v11h14V9" />
                      <path d="M9 20v-6h6v6" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-lg font-black tracking-tight">
                      Isoko rimwe
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Amahirwe menshi kuri buri wese
                    </p>
                  </div>
                </div>

                <div className="my-7 h-px bg-slate-100 dark:bg-slate-700/60" />

                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 text-blue-600 ring-1 ring-blue-100 dark:from-blue-500/20 dark:to-blue-500/10 dark:text-blue-300 dark:ring-blue-500/20">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-4-4" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="font-extrabold">Kugura byoroshye</h2>
                      <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        Shakisha ibicuruzwa, urebe ibisobanuro
                        hanyuma uhuze n'ubigurisha.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 to-indigo-50 text-indigo-600 ring-1 ring-indigo-100 dark:from-indigo-500/20 dark:to-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-500/20">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 10h18" />
                        <path d="M5 10V6l7-3 7 3v4" />
                        <path d="M5 10v10h14V10" />
                        <path d="M9 20v-5h6v5" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="font-extrabold">Kugurisha byoroshye</h2>
                      <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        Shyiraho amatangazo y'ibyo ugurisha,
                        wongere amahirwe yo kubonwa n'ababikeneye.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-50 text-emerald-600 ring-1 ring-emerald-100 dark:from-emerald-500/20 dark:to-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="font-extrabold">Guhana amakuru</h2>
                      <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        Abaguzi n'abacuruzi bashobora kuvugana
                        kugira ngo bumvikane ku bicuruzwa.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 rounded-2xl bg-slate-50 p-4 dark:bg-slate-900/60">
                  <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                    Isoko ryawe ryo mu Rwanda
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    Gura icyo ushaka. Gurisha icyo ufite.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
            Icyo tugamije
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
            Korohereza abantu gucuruzanya.
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-400">
            Twifuza ko kubona ibyo umuntu akeneye no kugeza ibyo
            afite ku bandi byoroha, hifashishijwe urubuga rumwe
            rworoshye gukoresha kandi rwubakiye ku byo abakoresha
            bo mu Rwanda bakeneye.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/50 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40 dark:hover:shadow-black/40">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 text-blue-600 ring-1 ring-blue-100 transition group-hover:from-blue-600 group-hover:to-blue-700 group-hover:text-white group-hover:ring-blue-500 dark:from-blue-500/20 dark:to-blue-500/10 dark:text-blue-300 dark:ring-blue-500/20 dark:group-hover:from-blue-600 dark:group-hover:to-blue-700">
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m8 12 2.5 2.5L16 9" />
              </svg>
            </div>

            <h3 className="mt-5 text-xl font-black">Intego yacu</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Guhuza abaguzi n'abagurisha, koroshya kubona
              ibicuruzwa no gufasha abantu kwamamaza ibyo bafite
              ku buryo bworoshye.
            </p>
          </article>

          <article className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/50 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/40 dark:hover:shadow-black/40">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-indigo-50 text-indigo-600 ring-1 ring-indigo-100 transition group-hover:from-indigo-600 group-hover:to-indigo-700 group-hover:text-white group-hover:ring-indigo-500 dark:from-indigo-500/20 dark:to-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-500/20 dark:group-hover:from-indigo-600 dark:group-hover:to-indigo-700">
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>

            <h3 className="mt-5 text-xl font-black">Icyerekezo cyacu</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Gukomeza guteza imbere isoko ryo kuri internet
              ryorohereza Abanyarwanda kugura no kugurisha ibintu
              bitandukanye, harimo ibikoresho, ibikoresho byo mu
              rugo, ubutaka n'amazu.
            </p>
          </article>
        </div>
      </section>

      {/* Rental — NEW SECTION */}
      <section className="relative overflow-hidden border-y border-slate-200 bg-white transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-blue-50 blur-3xl dark:bg-blue-500/10" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-indigo-50 blur-3xl dark:bg-indigo-500/10" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
              <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
              INZU ZO KUKODESHA
            </span>
            <h2 className="mt-5 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              Niba ufite inzu, uyikodeshe hano.
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-400">
              KUGURISHA.COM ikugezaho uburyo bworoshye bwo
              kwamamaza inzu yawe. Icyumba, apartema, cyangwa inzu
              isanzwe — yose ishobora kugaragara ku isoko ryacu
              mu buryo bweruye kandi bwizewe.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* For landlords */}
            <article className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-[#f7faff] p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60 sm:p-8 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-blue-500/40 dark:hover:shadow-black/40">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-100/60 blur-2xl dark:bg-blue-500/20" />

              <div className="relative flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-600/30 ring-1 ring-white/40 dark:from-blue-500 dark:to-indigo-600 dark:shadow-blue-500/30">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 21h18" />
                    <path d="M5 21V7l8-4 8 4v14" />
                    <path d="M9 21v-6h6v6" />
                    <path d="M10 11h4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-black tracking-tight">
                    Niba ufite inzu yo gukodesha
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Shyira itangazo ryawe ku isoko
                  </p>
                </div>
              </div>

              <p className="relative mt-5 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
                Niba ufite icyumba, apartema, cyangwa inzu isanzwe
                ushaka kukodesha, ushobora kuyishyira ku rubuga
                hano. Itangazo ryawe rigomba kugaragaza neza
                amafoto y'inzu, ibisobanuro birambuye, n'igiciro
                cy'ukwezi.
              </p>

              <ul className="relative mt-5 space-y-3">
                {[
                  { t: "Amafoto meza y'inzu", d: "werekane ibice byose by'ingenzi." },
                  { t: "Ibisobanuro birambuye", d: "uko inzu imeze, ibice byayo n'ibikoresho biyirimo." },
                  { t: "Igiciro cy'ukwezi", d: "tanga igiciro gisobanutse kandi kigaragara." },
                  { t: "Aho iherereye", d: "menyesha akarere n'ahantu nyaburanga." },
                ].map((item) => (
                  <li key={item.t} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/20 dark:text-blue-300 dark:ring-blue-500/30">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                    </span>
                    <span className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                      <strong className="font-bold text-slate-800 dark:text-slate-200">{item.t}</strong> — {item.d}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to="/create-listing"
                className="group/btn relative mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 dark:shadow-blue-500/20"
              >
                Shyira inzu yawe ku isoko
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="transition-transform group-hover/btn:translate-x-0.5"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </article>

            {/* For tenants */}
            <article className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-[#f7faff] p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-200/60 sm:p-8 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-indigo-500/40 dark:hover:shadow-black/40">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-100/60 blur-2xl dark:bg-indigo-500/20" />

              <div className="relative flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-lg shadow-indigo-600/30 ring-1 ring-white/40 dark:from-indigo-500 dark:to-purple-600 dark:shadow-indigo-500/30">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-black tracking-tight">
                    Niba ushaka inzu yo gukodesha
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Shakisha inzu ikwiye hano
                  </p>
                </div>
              </div>

              <p className="relative mt-5 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
                Niba ushaka inzu yo gukodesha, uri ahantu
                heza. Ushobora kubona inzu zose zishyizwe ku
                rubuga, ugasuzuma amafoto, ibisobanuro,
                igiciro cy'ukwezi ndetse n'aho iherereye —
                hanyuma ugahitamo iyo ikwiye.
              </p>

              <ul className="relative mt-5 space-y-3">
                {[
                  "Reba inzu zose zishyizweho n'abantu batandukanye.",
                  "Gereranya ibiciro n'ahantu kugira ngo uhitemo neza.",
                  "Huza n'umukodesha ugasobanura ibyo ushaka.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-700 ring-1 ring-indigo-200 dark:bg-indigo-500/20 dark:text-indigo-300 dark:ring-indigo-500/30">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                    </span>
                    <span className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to="/"
                className="group/btn relative mt-7 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
              >
                Shakisha inzu zo gukodesha
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="transition-transform group-hover/btn:translate-x-0.5"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </article>
          </div>

          {/* Property types */}
          <div className="mt-12">
            <p className="text-center text-xs font-black uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Ubwoko bw'inzu ushobora gushyiraho
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-blue-500/30">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 text-blue-600 ring-1 ring-blue-100 dark:from-blue-500/20 dark:to-blue-500/10 dark:text-blue-300 dark:ring-blue-500/20">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18" />
                  </svg>
                </div>
                <h4 className="mt-3 font-black">Icyumba</h4>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Icyumba cyo mu nzu cyangwa cyigenga
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-indigo-500/30">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 to-indigo-50 text-indigo-600 ring-1 ring-indigo-100 dark:from-indigo-500/20 dark:to-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-500/20">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 21h18" />
                    <path d="M5 21V7l8-4 8 4v14" />
                    <path d="M9 21v-6h6v6" />
                  </svg>
                </div>
                <h4 className="mt-3 font-black">Aparitama</h4>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Aparitama yigenga n'ibikoresho byayo
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-emerald-500/30">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-50 text-emerald-600 ring-1 ring-emerald-100 dark:from-emerald-500/20 dark:to-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3 10 9-7 9 7" />
                    <path d="M5 9v11h14V9" />
                    <path d="M9 20v-6h6v6" />
                  </svg>
                </div>
                <h4 className="mt-3 font-black">Inzu isanzwe</h4>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Inzu yuzuye n'ibice byayo byose
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-slate-200 bg-white transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
              Amahame yacu
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              Ibyo twubakiraho
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Dushaka gukora urubuga rworoshye, rufasha abantu
              kandi rukomeza kunozwa hashingiwe ku byo bakeneye.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-[#f7faff] p-6 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 text-blue-600 ring-1 ring-blue-100 dark:from-blue-500/20 dark:to-blue-500/10 dark:text-blue-300 dark:ring-blue-500/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3 className="mt-4 font-black">Guhuza abantu</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Korohereza abaguzi n'abagurisha kubona abo
                bahuza n'ibyo bakeneye.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#f7faff] p-6 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 text-amber-600 ring-1 ring-amber-100 dark:from-amber-500/20 dark:to-amber-500/10 dark:text-amber-300 dark:ring-amber-500/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                  <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V18h6v-1.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z" />
                </svg>
              </div>
              <h3 className="mt-4 font-black">Ubworoherane</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Gutegura uburyo bworoshye bwo gushakisha no
                gushyira amatangazo ku rubuga.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#f7faff] p-6 transition hover:-translate-y-0.5 hover:shadow-md sm:col-span-2 lg:col-span-1 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-50 text-emerald-600 ring-1 ring-emerald-100 dark:from-emerald-500/20 dark:to-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
                </svg>
              </div>
              <h3 className="mt-4 font-black">Kwita ku Rwanda</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                Kubaka ubunararibonye bujyanye n'ibyo abakoresha
                bo mu Rwanda bakeneye.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14 dark:bg-slate-900 dark:ring-1 dark:ring-slate-800">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-blue-500/30 blur-3xl dark:bg-blue-500/20" />
          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/15" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-300">
                Tangira uyu munsi
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                Ufite icyo ushaka kugurisha cyangwa inzu yo gukodesha?
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                Shyira itangazo ryawe kuri KUGURISHA.COM,
                cyangwa ushakishe ibicuruzwa n'inzu ushaka.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                to="/create-listing"
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-500"
              >
                Tangira kugurisha
              </Link>

              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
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