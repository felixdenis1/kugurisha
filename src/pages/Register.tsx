import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { supabase } from "../services/supabase"

type IconProps = { className?: string }
const Icon = {
  User: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
  ),
  Mail: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  ),
  Lock: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
  Eye: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  EyeOff: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  ArrowLeft: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
  ),
  Alert: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
    </svg>
  ),
  Check: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  ),
  ShoppingCart: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  ),
  Store: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
    </svg>
  ),
  Warning: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
}

function TypingSubtitle() {
  const phrases = [
    "Uzuza amakuru make hanyuma utangire .",
    "Fungura konti yawe ubu, utangire gukodesha,kugurisha.",
    "injira uvuge icyo wifuza nawe.",
    "Byoroshye, byihuse kandi byizewe.",
  ]

  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [reverse, setReverse] = useState(false)

  useEffect(() => {
    if (subIndex === phrases[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2500)
      return () => clearTimeout(timeout)
    }
    if (subIndex === 0 && reverse) {
      setReverse(false)
      setIndex((prev) => (prev + 1) % phrases.length)
      return
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1))
    }, reverse ? 30 : 60)
    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse, phrases])

  return (
    <p className="mt-1.5 min-h-[22px] text-[13px] font-normal text-slate-500 dark:text-slate-400">
      {phrases[index].substring(0, subIndex)}
      <span className="ml-1 inline-block h-3 w-1 rounded-full bg-[#D96B59] align-middle animate-pulse" />
    </p>
  )
}

function BrandSidebar({
  stepIndex,
  totalSteps,
  onResetTerms,
}: {
  stepIndex?: number
  totalSteps?: number
  onResetTerms?: () => void
}) {
  return (
    <aside className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#DF7260] via-[#CE6250] to-[#A94D3E] px-6 pb-14 pt-7 text-white lg:h-full lg:px-8 lg:py-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-20">
        <div className="absolute bottom-0 left-4 h-28 w-16 rounded-t-md bg-slate-950/35" />
        <div className="absolute bottom-0 left-24 h-36 w-20 rounded-t-md bg-slate-950/30" />
        <div className="absolute bottom-5 left-28 h-2.5 w-12 rounded-full bg-[#F4B4A8]/70" />
        <div className="absolute bottom-14 left-28 h-2 w-10 rounded-full bg-white/40" />
        <div className="absolute bottom-0 right-6 h-24 w-24 rounded-t-xl bg-slate-950/30" />
      </div>

      <div className="relative z-10 flex items-center justify-between lg:justify-start">
        <Link to="/" className="inline-flex items-center gap-2.5 text-white/95 hover:opacity-90">
          <img src="/favicon.svg" alt="KUGURISHA" className="h-8 w-8 rounded-lg bg-white/95 p-1 object-contain" />
          <span className="text-[13px] font-semibold tracking-wide">KUGURISHA.COM</span>
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white transition hover:bg-white/25 lg:hidden"
        >
          <Icon.ArrowLeft className="w-3 h-3" />
          Isoko
        </Link>
      </div>

      <div className="relative z-10 my-9 flex flex-col items-center text-center lg:my-auto">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/25 bg-white/15 shadow-sm backdrop-blur-sm">
          <img src="/favicon.svg" alt="KUGURISHA logo" className="h-10 w-10 object-contain" />
        </div>
        <p className="text-[13px] font-medium text-white/85">Fungura konti kuri</p>
        <h2 className="mt-1 text-[24px] font-bold tracking-tight text-white lg:text-[26px]">
          KUGURISHA.COM
        </h2>
        <p className="mt-2 max-w-[25ch] text-[12px] leading-relaxed text-white/80">
          Gura, kodesha, cyangwa ugurishe ibicuruzwa byawe mu buryo bwihuse kandi bwizewe.
        </p>

        {typeof stepIndex === "number" && typeof totalSteps === "number" && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-medium text-white">
            <span>Intambwe {stepIndex + 1} / {totalSteps}</span>
          </div>
        )}
      </div>

      <div className="relative z-10 hidden items-center justify-between text-[11px] text-white/80 lg:flex">
        <Link to="/" className="inline-flex items-center gap-1.5 hover:text-white">
          <Icon.ArrowLeft className="w-3.5 h-3.5" />
          Subira ku isoko
        </Link>
        {onResetTerms ? (
          <button type="button" onClick={onResetTerms} className="hover:text-white hover:underline">
            Amabwiriza
          </button>
        ) : (
          <span>Isoko ryawe</span>
        )}
      </div>
    </aside>
  )
}

const STEPS = ["name", "email", "password", "role"]

const inputClass =
  "h-11 w-full rounded-xl border border-slate-200/90 bg-white/90 pl-10 pr-4 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-[#D96B59] dark:border-slate-700/80 dark:bg-[#11151C] dark:text-slate-100 dark:focus:border-[#E58373]"

function FormCardStyles() {
  return (
    <style>{`
      .kug-form-card-wrap {
        padding: 1.5px;
        background: linear-gradient(
          125deg,
          rgba(74, 179, 158, 0.65) 0%,
          rgba(116, 158, 198, 0.45) 36%,
          rgba(232, 122, 92, 0.66) 72%,
          rgba(217, 107, 89, 0.82) 100%
        );
        box-shadow:
          0 20px 48px -22px rgba(24, 24, 27, 0.22),
          0 8px 22px -12px rgba(217, 107, 89, 0.16);
      }
      .dark .kug-form-card-wrap {
        background: linear-gradient(
          125deg,
          rgba(74, 179, 158, 0.45) 0%,
          rgba(116, 158, 198, 0.32) 36%,
          rgba(217, 107, 89, 0.52) 72%,
          rgba(229, 98, 66, 0.62) 100%
        );
      }
      .kug-form-card-inner {
        background:
          radial-gradient(circle at 0% 0%, rgba(214, 243, 240, 0.42) 0%, transparent 45%),
          radial-gradient(circle at 100% 100%, rgba(254, 226, 214, 0.52) 0%, transparent 48%),
          linear-gradient(180deg, #FFFFFF 0%, #FAFBFB 100%);
      }
      .dark .kug-form-card-inner {
        background:
          radial-gradient(circle at 0% 0%, rgba(74, 179, 158, 0.10) 0%, transparent 48%),
          radial-gradient(circle at 100% 100%, rgba(217, 107, 89, 0.12) 0%, transparent 50%),
          linear-gradient(180deg, #181E27 0%, #141921 100%);
      }
    `}</style>
  )
}

function Register() {
  const navigate = useNavigate()

  const [termsAccepted, setTermsAccepted] = useState(false)
  const [termsChecked, setTermsChecked] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState<"buyer" | "seller">("buyer")

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [success, setSuccess] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  const isNameValid = fullName.trim().length >= 2
  const isEmailValid = email.includes("@") && email.includes(".")
  const isPasswordValid = password.length >= 6

  const stepDoneMap = {
    name: isNameValid,
    email: isEmailValid,
    password: isPasswordValid,
    role: true,
  }

  const handleNext = () => {
    if (stepIndex < STEPS.length - 1) setStepIndex((i) => i + 1)
  }

  const handleBack = () => {
    if (stepIndex > 0) setStepIndex((i) => i - 1)
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    if (!termsAccepted) {
      setMessage("Ugomba kwemera amabwiriza mbere yo gukomeza.")
      return
    }

    setLoading(true)
    setMessage("")
    setSuccess(false)

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim(), role },
      },
    })

    if (error) {
      setMessage(error.message)
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)

    if (data.session) {
      setMessage("Konti yakozwe neza! Turimo kukujyana ahatangirira...")
      setTimeout(() => navigate("/"), 1000)
    } else {
      setMessage("Konti yakozwe neza. Reba email yawe niba verification isabwa.")
    }
  }

  /* Terms Gate */
  if (!termsAccepted) {
    return (
      <main className="min-h-screen bg-[#CE6250] transition-colors duration-300 lg:grid lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] lg:bg-[#F4F5F7] dark:lg:bg-[#11151C]">
        <FormCardStyles />
        <BrandSidebar />

        <section className="relative -mt-7 flex min-h-[calc(100vh-240px)] flex-col items-center justify-center rounded-t-[28px] bg-white px-5 pb-8 pt-8 shadow-lg dark:bg-[#151A22] lg:mt-0 lg:min-h-screen lg:rounded-none lg:bg-[#F4F5F7] lg:px-10 lg:py-12 lg:shadow-none dark:lg:bg-[#11151C]">
          {/* Terms Form Card */}
          <div className="w-full max-w-[490px] lg:kug-form-card-wrap lg:rounded-[28px]">
            <div className="kug-form-card-inner lg:rounded-[26.5px] lg:p-8">
              <div className="mb-4 flex items-center gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D96B59]/15 text-[#C95A47] dark:text-[#E58373]">
                  <Icon.Warning className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-[17px] font-semibold text-slate-900 dark:text-slate-100">
                    Amabwiriza &amp; Amategeko
                  </h2>
                  <p className="text-[12px] font-medium text-[#C95A47] dark:text-[#E58373]">
                    Ugomba kuyasoma mbere yo gukomeza
                  </p>
                </div>
              </div>

              <div className="max-h-[42vh] space-y-4 overflow-y-auto pr-2 text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
                <section>
                  <h3 className="mb-1 font-semibold text-slate-900 dark:text-slate-100">
                    01. Kwiyandikisha n&apos;ubushobozi
                  </h3>
                  <p>
                    Kugira ngo ugurishe cyangwa ugure binyuze kuri KUGURISHA.COM, ugomba kuba ufite nibura imyaka 18 y&apos;amavuko kandi ukagurisha ikintu uzi neza ko ari icyawe.
                  </p>
                </section>
                <section>
                  <h3 className="mb-1 font-semibold text-slate-900 dark:text-slate-100">
                    02. Ibicuruzwa byemewe
                  </h3>
                  <p>
                    Kuri KUGURISHA.COM hashobora gushyirwaho ibicuruzwa byemewe n&apos;amategeko y&apos;u Rwanda.
                  </p>
                </section>
                <section>
                  <h3 className="mb-1 font-semibold text-slate-900 dark:text-slate-100">
                    03. Ingwate n&apos;ubwishingizi
                  </h3>
                  <p>
                    KUGURISHA.COM ni isoko rihuza abagurisha n&apos;abagura. Ntitwishingira ubwiza cyangwa ukuri kw&apos;ibicuruzwa byatanzwe n&apos;umugurisha.
                  </p>
                </section>
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200/90 bg-white/80 p-3 dark:border-slate-800 dark:bg-[#11151C]">
                <input
                  type="checkbox"
                  checked={termsChecked}
                  onChange={(e) => setTermsChecked(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#D96B59]"
                />
                <span className="text-[12px] font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                  Ndasomye kandi nemera{" "}
                  <span className="text-[#C95A47] underline dark:text-[#E58373]">Amabwiriza yo gukoresha</span>{" "}
                  agenga urubuga rwa KUGURISHA.COM.
                </span>
              </label>

              <button
                type="button"
                disabled={!termsChecked}
                onClick={() => setTermsAccepted(true)}
                className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#D96B59] text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(201,90,71,0.55)] transition-all hover:bg-[#C35846] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
              >
                <Icon.Check className="w-4 h-4" />
                Emeza &amp; Tangira
              </button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  /* Wizard UI */
  const currentStepKey = STEPS[stepIndex]

  return (
    <main className="min-h-screen bg-[#CE6250] transition-colors duration-300 lg:grid lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] lg:bg-[#F4F5F7] dark:lg:bg-[#11151C]">
      <FormCardStyles />
      <BrandSidebar
        stepIndex={stepIndex}
        totalSteps={STEPS.length}
        onResetTerms={() => setTermsAccepted(false)}
      />

      <section className="relative -mt-7 flex min-h-[calc(100vh-240px)] flex-col items-center justify-center rounded-t-[28px] bg-white px-5 pb-8 pt-8 shadow-lg transition-colors dark:bg-[#151A22] lg:mt-0 lg:min-h-screen lg:rounded-none lg:bg-[#F4F5F7] lg:px-10 lg:py-12 lg:shadow-none dark:lg:bg-[#11151C]">
        {/* Wizard Form Card */}
        <div className="w-full max-w-[410px] lg:kug-form-card-wrap lg:rounded-[28px]">
          <div className="kug-form-card-inner lg:rounded-[26.5px] lg:p-9">
            <div className="mb-5 text-center">
              <h1 className="text-[24px] font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Fungura Konti Nshya
              </h1>
              <TypingSubtitle />

              <div className="mt-4 flex items-center justify-center gap-1.5">
                {STEPS.map((s, i) => (
                  <span
                    key={s}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === stepIndex
                        ? "w-7 bg-[#D96B59]"
                        : i < stepIndex
                          ? "w-3 bg-emerald-500"
                          : "w-1.5 bg-slate-200 dark:bg-slate-700"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Intambwe {stepIndex + 1} kuri {STEPS.length}
              </p>
            </div>

            <form onSubmit={handleRegister}>
              <div className="flex min-h-[175px] flex-col justify-center">
                {stepIndex === 0 && (
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-[12px] font-medium text-slate-700 dark:text-slate-300">
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-[#D96B59]/15 text-[#C95A47] dark:text-[#E58373]">
                        <Icon.User className="w-3.5 h-3.5" />
                      </span>
                      Amazina yawe
                    </label>
                    <div className="relative">
                      <span
                        className={`pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center transition-colors ${
                          focused === "name" ? "text-[#D96B59]" : "text-slate-400"
                        }`}
                      >
                        <Icon.User className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                        autoFocus
                        placeholder="Andika amazina yawe"
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {stepIndex === 1 && (
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-[12px] font-medium text-slate-700 dark:text-slate-300">
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-[#D96B59]/15 text-[#C95A47] dark:text-[#E58373]">
                        <Icon.Mail className="w-3.5 h-3.5" />
                      </span>
                      Email
                    </label>
                    <div className="relative">
                      <span
                        className={`pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center transition-colors ${
                          focused === "email" ? "text-[#D96B59]" : "text-slate-400"
                        }`}
                      >
                        <Icon.Mail className="w-4 h-4" />
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setFocused("email")}
                        onBlur={() => setFocused(null)}
                        autoFocus
                        placeholder="email@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {stepIndex === 2 && (
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-[12px] font-medium text-slate-700 dark:text-slate-300">
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-[#D96B59]/15 text-[#C95A47] dark:text-[#E58373]">
                        <Icon.Lock className="w-3.5 h-3.5" />
                      </span>
                      Password
                    </label>
                    <div className="relative">
                      <span
                        className={`pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center transition-colors ${
                          focused === "password" ? "text-[#D96B59]" : "text-slate-400"
                        }`}
                      >
                        <Icon.Lock className="w-4 h-4" />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={() => setFocused("password")}
                        onBlur={() => setFocused(null)}
                        autoFocus
                        placeholder="Nibura inyuguti 6"
                        className={`${inputClass} pr-10`}
                      />
                      <button
                        type="button"
                        aria-label={showPassword ? "Hisha password" : "Erekana password"}
                        onClick={() => setShowPassword((p) => !p)}
                        className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-slate-400 transition-colors hover:text-[#D96B59]"
                      >
                        {showPassword ? <Icon.EyeOff className="w-4 h-4" /> : <Icon.Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                )}

                {stepIndex === 3 && (
                  <div>
                    <p className="mb-3 text-center text-[13px] font-medium text-slate-900 dark:text-slate-100">
                      Uje gukora iki kuri KUGURISHA?
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { value: "buyer" as const, icon: Icon.ShoppingCart, title: "KUGURA", subtitle: "Ndashaka kugura" },
                        { value: "seller" as const, icon: Icon.Store, title: "KUGURISHA", subtitle: "Ndashaka kugurisha" },
                      ].map((option) => {
                        const isActive = role === option.value
                        const OptionIcon = option.icon
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setRole(option.value)}
                            className={`relative flex flex-col items-center rounded-xl border p-3.5 transition-all ${
                              isActive
                                ? "border-[#D96B59] bg-[#D96B59]/10"
                                : "border-slate-200/90 bg-white/85 hover:bg-white dark:border-slate-700/80 dark:bg-[#11151C]"
                            }`}
                          >
                            <span
                              className={`mb-2 flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                                isActive
                                  ? "bg-[#D96B59] text-white"
                                  : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                              }`}
                            >
                              <OptionIcon className="w-4 h-4" />
                            </span>
                            <p
                              className={`text-[11px] font-semibold tracking-wide ${
                                isActive ? "text-[#C95A47] dark:text-[#E58373]" : "text-slate-700 dark:text-slate-300"
                              }`}
                            >
                              {option.title}
                            </p>
                            <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                              {option.subtitle}
                            </p>
                            {isActive && (
                              <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#D96B59] text-white">
                                <Icon.Check className="w-2.5 h-2.5" />
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>

              {message && (
                <div
                  className={`mt-4 flex items-start gap-2 rounded-xl border p-2.5 text-[12px] font-medium ${
                    success
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
                      : "border-rose-200 bg-rose-50/85 text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300"
                  }`}
                >
                  <Icon.Alert className="mt-0.5 w-4 h-4 shrink-0" />
                  <p className="leading-4">{message}</p>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                {stepIndex > 0 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-4 text-[12px] font-medium text-slate-700 transition-colors hover:bg-white dark:border-slate-700 dark:bg-[#11151C] dark:text-slate-300"
                  >
                    <Icon.ArrowLeft className="w-3.5 h-3.5" />
                    Inyuma
                  </button>
                ) : (
                  <div />
                )}

                {stepIndex === STEPS.length - 1 ? (
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#D96B59] px-5 text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(201,90,71,0.55)] transition-all hover:bg-[#C35846] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
                  >
                    {loading ? (
                      <>
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        <span>Turimo...</span>
                      </>
                    ) : (
                      <>
                        <span>Fungura Konti</span>
                        <Icon.ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!stepDoneMap[currentStepKey as keyof typeof stepDoneMap]}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#D96B59] px-5 text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(201,90,71,0.55)] transition-all hover:bg-[#C35846] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
                  >
                    Komeza
                    <Icon.ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>

            <div className="mt-6 space-y-2.5 text-center">
              <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                Usanzwe ufite konti?{" "}
                <Link to="/login" className="font-semibold text-[#C95A47] hover:underline dark:text-[#E58373]">
                  Injira ubu
                </Link>
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 transition-colors hover:text-slate-700 dark:hover:text-slate-200 lg:hidden"
              >
                <Icon.ArrowLeft className="w-3 h-3" />
                Subira ku isoko
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Register