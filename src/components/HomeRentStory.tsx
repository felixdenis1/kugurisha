import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"

type Step = {
  number: string
  badge: string
  title: string
  description: string
  accent: string
  scene: "house" | "list" | "keys"
}

const steps: Step[] = [
  {
    number: "01",
    badge: "Intambwe ya 1",
    title: "Fata amafoto y'inzu",
    description:
      "Fata amafoto meza y'inzu cyangwa amazu yawe, werekane ibyumba, uruganiriro n'ahantu heza.",
    accent: "#39778f",
    scene: "house",
  },
  {
    number: "02",
    badge: "Intambwe ya 2",
    title: "Yishyire ku isoko",
    description:
      "Shyira inzu yawe kuri KUGURISHA.COM kugira ngo abashaka gukodesha cyangwa kugura bayibone.",
    accent: "#427c94",
    scene: "list",
  },
  {
    number: "03",
    badge: "Intambwe ya 3",
    title: "Hura n'ukeneye",
    description:
      "Abashaka gukodesha cyangwa kugura inzu yawe bazaguhamagara,bazakoherereza ubutumwa, mwumvikane ku giciro.",
    accent: "#569ab5",
    scene: "keys",
  },
]

const RENT_HEADINGS = [
  {
    prefix: "Ufite inzu ushaka gukodesha, ariko",
    highlight: "ukabura abashaka gukodesha?",
  },
  {
    prefix: "Amazu yawe ari mu Rwanda hose,",
    highlight: "hura n'abayakeneye vuba.",
  },
  {
    prefix: "Gukodesha cyangwa kugura inzu,",
    highlight: "byose mu mucyo kuri make.",
  },
]

export default function HomeRentStory() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const [headingIndex, setHeadingIndex] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (!("IntersectionObserver" in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || paused) return
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [visible, paused])

  // Slow-motion heading rotation every 15 seconds (paragraphs stay static)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeadingIndex((prev) => (prev + 1) % RENT_HEADINGS.length)
    }, 15_000)
    return () => window.clearInterval(timer)
  }, [])

  const currentHeading = RENT_HEADINGS[headingIndex]

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full overflow-x-clip bg-gradient-to-b from-[#ECEEF1] via-[#E4E7EB] to-[#DFE3E8] py-16 dark:from-[#10141C] dark:via-[#0C0F15] dark:to-[#090C11] sm:py-24"
    >
      <style>{`
        @keyframes kug-rent-heading {
          0% {
            opacity: 0;
            transform: translateY(8px);
            filter: blur(5px);
          }
          8% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0px);
          }
          92% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0px);
          }
          100% {
            opacity: 0;
            transform: translateY(-8px);
            filter: blur(5px);
          }
        }
        @keyframes kug-rent-underline {
          0% { transform: scaleX(0); transform-origin: left; opacity: 0.4; }
          18% { transform: scaleX(1); transform-origin: left; opacity: 1; }
          82% { transform: scaleX(1); transform-origin: right; opacity: 1; }
          100% { transform: scaleX(0); transform-origin: right; opacity: 0.3; }
        }
        .kug-rent-heading {
          animation: kug-rent-heading 15s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .kug-rent-underline {
          animation: kug-rent-underline 15s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .kug-rent-surface {
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.96) 0%,
            rgba(248, 250, 252, 0.88) 100%
          );
          backdrop-filter: blur(22px) saturate(145%);
          -webkit-backdrop-filter: blur(22px) saturate(145%);
          box-shadow:
            inset 0 1.5px 0 0 #ffffff,
            0 18px 42px -18px rgba(15, 23, 42, 0.14),
            0 2px 10px -2px rgba(15, 23, 42, 0.05);
        }
        .dark .kug-rent-surface {
          background: linear-gradient(
            180deg,
            rgba(24, 29, 40, 0.92) 0%,
            rgba(16, 20, 28, 0.86) 100%
          );
          backdrop-filter: blur(22px) saturate(145%);
          -webkit-backdrop-filter: blur(22px) saturate(145%);
          box-shadow:
            inset 0 1px 0 0 rgba(255, 255, 255, 0.11),
            0 22px 48px -18px rgba(0, 0, 0, 0.68);
        }
      `}</style>

      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#F55036]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-sky-400/12 blur-3xl dark:bg-sky-500/10" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. HEADING SECTION */}
        <div
          className={`kug-rent-surface relative mb-5 flex flex-col items-center justify-center overflow-hidden rounded-[24px] border border-white px-6 py-14 text-center transition-all duration-1000 dark:border-white/10 sm:px-10 sm:py-16 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-90 dark:opacity-50"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.5) 50%, rgba(245,80,54,0.07) 100%)",
            }}
          />

          <div className="relative inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-zinc-600 shadow-xs dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F55036]" />
            Amazu &amp; Ubuhahirane
          </div>

          <h2
            key={headingIndex}
            className="kug-rent-heading relative mt-4 flex flex-wrap items-center justify-center gap-2 text-center text-[21px] font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-[28px]"
          >
            <span>{currentHeading.prefix}</span>
            <span className="relative inline-flex items-center gap-1.5 text-[#F55036]">
             
              {currentHeading.highlight}
              <span className="kug-rent-underline absolute -bottom-1 left-0 h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#F55036] via-[#FF8A75] to-transparent" />
            </span>
          </h2>

          <p className="relative mt-4 max-w-xl text-center text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-300/85 sm:text-[15px]">
            Hari igihe ufite inzu cyangwa amazu ahari, ariko ukabura abayakodesha cyangwa abayagura. KUGURISHA.COM iguha aho werekanira inzu yawe kugira ngo abayikeneye babashe kuyibona vuba.
          </p>

          <div className="relative mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              to="/create-listing"
              className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full border-[1.5px] border-[#F55036] bg-white px-8 text-[14px] font-semibold text-zinc-900 shadow-[0_0_0_4px_rgba(245,80,54,0.09),0_8px_20px_-6px_rgba(245,80,54,0.25)] transition-all duration-300 hover:bg-[#F55036] hover:text-white hover:shadow-[0_12px_26px_-4px_rgba(245,80,54,0.45)] active:scale-[0.98] dark:bg-[#191E29] dark:text-white dark:hover:bg-[#F55036]"
            >
              
              Shyiraho inzu yawe
            </Link>

            <Link
              to="/ibikodeshwa"
              className="inline-flex h-[44px] items-center justify-center rounded-full border border-white/85 bg-white/80 px-8 text-[14px] font-semibold text-zinc-700 backdrop-blur-md transition-all hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
            >
              Reba amazu ari ku isoko
            </Link>
          </div>
        </div>

        {/* 2. TOP CARD (Usage & Upgrade) */}
        <div className="kug-rent-surface relative overflow-hidden rounded-[24px] border border-white dark:border-white/10">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200/80 p-6 dark:border-white/10 md:flex-row md:items-center">
            <div className="flex items-center gap-4">

              <div>
                <h2 className="relative inline-block text-[20px] font-semibold tracking-tight text-zinc-900 dark:text-white">
                  Kodesha ubu
                  <span className="absolute -bottom-0.5 left-0 h-[2px] w-12 rounded-full bg-[#F55036]/70" />
                </h2>
                <p className="mt-1 text-[13.5px] text-zinc-600 dark:text-zinc-400">
                  Ntugomba gutegereza ko inzu yawe yangirika ugitegereje uyikodesha.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-3">
            {/* Stat Mock */}
            <div className="flex flex-col justify-center rounded-2xl border border-white/80 bg-white/65 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="text-[15.5px] font-semibold text-zinc-900 dark:text-white">
                Amahirwe yo gukodesha
              </h3>
              <p className="mt-1 text-[13px] text-zinc-500 dark:text-zinc-400">
                Ufite inzu ushaka gukodesha
              </p>

              <div className="mt-4 flex items-end gap-2">
                <span className="text-[22px] font-bold text-zinc-900 dark:text-white">
                  100%
                </span>
                <svg
                  className="h-4 w-4 text-emerald-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>

              <div className="relative mt-2 h-10 w-full">
                <svg
                  viewBox="0 0 200 40"
                  className="h-full w-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,38 L120,38 L130,32 L140,38 L200,38"
                    fill="none"
                    stroke="#3B708B"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M0,38 L120,38 L130,32 L140,38 L200,38 L200,40 L0,40 Z"
                    fill="#3B708B"
                    opacity="0.14"
                  />
                </svg>
              </div>
              
            </div>

            {/* Text Info */}
            <div className="flex flex-col justify-center px-1">
              <h3 className="text-[16px] font-semibold text-zinc-900 dark:text-white">
                Isoko Ryawe
              </h3>
              <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                Huza n&apos;abantu bakeneye inzu vuba kandi mu mucyo.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex flex-col items-start justify-center md:items-center">
              <Link
                to="/create-listing"
                className="inline-flex h-[42px] items-center justify-center gap-2 rounded-full border border-[#F55036] bg-white px-5 text-[13.5px] font-semibold text-zinc-900 shadow-xs transition-all hover:bg-[#F55036] hover:text-white dark:bg-[#191E29] dark:text-zinc-100 dark:hover:bg-[#F55036]"
              >
                
                Shyiraho inzu yawe
              </Link>
              <p className="mt-2.5 text-center text-[12px] leading-snug text-zinc-500 dark:text-zinc-400">
                Kwerekana inzu yawe ni ubuntu.
                <br />
                Tangira uyu munsi.
              </p>
            </div>
          </div>
        </div>

        {/* 3. 3-COLUMN GRID (Heading-only slow-motion underline & full untruncated copy) */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="kug-rent-surface relative mt-5 overflow-hidden rounded-[24px] border border-white p-5 dark:border-white/10 sm:p-6"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {steps.map((step, index) => {
              const accents = [
                {
                  border: "border-teal-400/55 dark:border-teal-400/35",
                  glow: "bg-teal-400/18 dark:bg-teal-500/15",
                  badge:
                    "border-teal-500/25 bg-teal-500/12 text-teal-700 dark:text-teal-300",
                  bar: "bg-teal-500",
                },
                {
                  border: "border-amber-400/60 dark:border-amber-400/35",
                  glow: "bg-amber-400/18 dark:bg-amber-500/15",
                  badge:
                    "border-amber-500/25 bg-amber-500/12 text-amber-700 dark:text-amber-300",
                  bar: "bg-amber-500",
                },
                {
                  border: "border-sky-400/55 dark:border-sky-400/35",
                  glow: "bg-sky-400/18 dark:bg-sky-500/15",
                  badge:
                    "border-sky-500/25 bg-sky-500/12 text-sky-700 dark:text-sky-300",
                  bar: "bg-sky-500",
                },
              ]
              const accent = accents[index % accents.length]
              const isSelected = activeStep === index

              const icons = [
                ,
               
              ]

              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(index)}
                  className={`group relative flex min-h-[210px] cursor-pointer flex-col justify-between gap-4 overflow-hidden rounded-2xl border bg-gradient-to-b from-white/95 to-white/80 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-16px_rgba(15,23,42,0.16)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 dark:from-[#181D27]/95 dark:to-[#131720]/90 ${accent.border} ${
                    isSelected ? "ring-2 ring-[#F55036]/25" : ""
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-125 ${accent.glow}`}
                  />

                  <div className="relative flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accent.badge}`}
                    >
                      {icons[index]}
                    </div>
                    <span className="text-xs font-bold tracking-widest text-zinc-400 dark:text-zinc-500">
                      {step.number}
                    </span>
                  </div>

                  <div className="relative space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="relative inline-block text-[17px] font-semibold text-zinc-900 dark:text-white">
                        {step.title}
                        <span
                          className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full transition-all duration-700 ease-out ${accent.bar} ${
                            isSelected ? "w-full" : "w-0 group-hover:w-full"
                          }`}
                        />
                      </h3>
                      <span className="shrink-0 text-[12px] font-medium text-zinc-500 dark:text-zinc-400">
                        {step.badge}
                      </span>
                    </div>

                    <p className="text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300/85">
                      {step.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
