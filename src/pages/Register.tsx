import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { supabase } from "../services/supabase"

/* ──────────────────────────────────────────────────────────────────────────
   ICON SYSTEM
   ────────────────────────────────────────────────────────────────────────── */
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
  Shield: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  Sparkles: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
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
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
  ),
}

/* ──────────────────────────────────────────────────────────────────────────
   TYPEWRITER SUBTITLE
   ────────────────────────────────────────────────────────────────────────── */
function TypingSubtitle() {
  const phrases = [
    "Uzuza amakuru make hanyuma utangire gukoresha KUGURISHA.COM.",
    "Fungura konti yawe ubu, utangire kugura cyangwa kugurisha.",
    "Injira mu isoko rinini ry'abanyarwanda, ubone amahirwe menshi.",
    "Byoroshye, byihuse kandi ni ubuntu. Tangira ubu."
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
    <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400 min-h-[32px]">
      {phrases[index].substring(0, subIndex)}
      <span className="inline-block w-1 h-3.5 ml-1 bg-[#FF5D00] animate-pulse align-middle rounded-full" />
    </p>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ────────────────────────────────────────────────────────────────────────── */
const STEPS = ["name", "email", "password", "role"]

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

  // Validation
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
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1)
    }
  }

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1)
    }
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

  const currentStepKey = STEPS[stepIndex]

  /* ──────────────────────────────────────────────────────────────────────────
     TERMS & CONDITIONS GATE (LEGAL)
     ────────────────────────────────────────────────────────────────────────── */
  if (!termsAccepted) {
    return (
      <main className="relative flex min-h-screen items-center justify-center bg-slate-50 p-4 text-[#0F172A] dark:bg-[#060f19] dark:text-slate-100">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-orange-500/5 blur-[120px] dark:bg-orange-500/[0.05]" />
        </div>

        <div className="relative z-10 w-full max-w-xl rounded-[1.5rem] border border-slate-200/60 bg-white/95 p-5 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95 sm:p-7">
          <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">
              <Icon.Warning className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">Amabwiriza & Amategeko</h2>
              <p className="text-xs font-bold text-orange-600 dark:text-orange-400">Ugomba kuyasoma mbere yo gukomeza</p>
            </div>
          </div>

          <div className="max-h-[40vh] space-y-4 overflow-y-auto pr-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 custom-scrollbar">
            <section>
              <h3 className="mb-1 font-black text-slate-900 dark:text-white">01. Kwiyandikisha n'ubushobozi</h3>
              <p>Kugira ngo ugurishe cyangwa ugure binyuze kuri KUGURISHA.COM, ugomba kuba ufite nibura imyaka 18 y'amavuko kandi ukagurisha ikintu uzi neza ko ari icyawe.</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-orange-500">
                <li>Ugomba gutanga amakuru y'ukuri igihe wiyandikisha.</li>
                <li>Ugomba kugumana ibanga ry'ijambo banga (password) yawe.</li>
                <li>Konti imwe ni iy'umuntu umwe.</li>
              </ul>
            </section>
            <section>
              <h3 className="mb-1 font-black text-slate-900 dark:text-white">02. Ibicuruzwa byemewe</h3>
              <p>Kuri KUGURISHA.COM hashobora gushyirwaho ibicuruzwa byemewe n'amategeko y'u Rwanda. Ibicuruzwa bikurikira ntibyemewe:</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-orange-500">
                <li>Intwaro, ibisasu, cyangwa ibikoresho by'urugamba.</li>
                <li>Ibiyobyabwenge n'ibikoresho byabyo.</li>
                <li>Ibinyabuzima cyangwa ibice byabyo bidafite uruhushya.</li>
              </ul>
            </section>
            <section>
              <h3 className="mb-1 font-black text-slate-900 dark:text-white">03. Ingwate n'ubwishingizi</h3>
              <p>KUGURISHA.COM ni isoko rihuza abagurisha n'abagura. Ntitwishingira ubwiza cyangwa ukuri kw'ibicuruzwa byatanzwe n'umugurisha.</p>
            </section>
            <section>
              <h3 className="mb-1 font-black text-slate-900 dark:text-white">04. Ubwishyu</h3>
              <p>Ubwishyu bw'ibicuruzwa bukorwa hagati y'umugura n'umugurisha. Niba ubwishyu bukorwa binyuze ku buryo bwemewe, amategeko azagaragazwa mbere yo kwemeza.</p>
            </section>
            <section>
              <h3 className="mb-1 font-black text-slate-900 dark:text-white">05. Ihohoterwa n'ibyaha</h3>
              <p>Birabujijwe gukoresha uru rubuga mu: gushyiraho ibicuruzwa bitemewe, guhohotera abandi, kugerageza gusahura sisitemu, cyangwa kohereza spam.</p>
            </section>
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-orange-200 bg-orange-50/50 p-3 transition hover:border-orange-400 dark:border-orange-500/30 dark:bg-orange-500/10">
            <input
              type="checkbox"
              checked={termsChecked}
              onChange={(e) => setTermsChecked(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-orange-500"
            />
            <span className="text-xs font-bold leading-relaxed text-slate-700 dark:text-slate-300">
              Ndasomye kandi nemera <span className="text-orange-600 dark:text-orange-400 underline">Amabwiriza yo gukoresha</span> agenga urubuga rwa KUGURISHA.COM, ndetse n'amategeko y'u Rwanda agenga ubucuruzi.
            </span>
          </label>

          <button
            type="button"
            disabled={!termsChecked}
            onClick={() => setTermsAccepted(true)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 py-3 text-sm font-black text-white shadow-lg transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon.Check className="w-4 h-4" />
            Emeza & Tangira
          </button>
        </div>
      </main>
    )
  }

  /* ──────────────────────────────────────────────────────────────────────────
     WIZARD UI
     ────────────────────────────────────────────────────────────────────────── */
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#e2e8f0] dark:bg-[#0a1017] flex flex-col justify-center transition-colors duration-300 py-12">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-white/60 blur-[120px] dark:bg-white/5" />
        <div className="absolute -bottom-40 right-0 h-[500px] w-[500px] rounded-full bg-slate-400/40 blur-[140px] dark:bg-[#102436]/60" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#82c4e0]/20 blur-[100px] dark:bg-[#82c4e0]/10" />
      </div>

      <nav className="absolute top-0 left-0 right-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="KUGURISHA" className="h-8 w-8 object-contain" />
        </Link>
      </nav>

      <div className="relative z-10 w-full px-4 pt-12 pb-8 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[440px]">
          
          <div className="mb-4 text-center">
            <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">Fungura Konti Nshya</h1>
            <TypingSubtitle />
            
            <div className="mt-4 flex items-center justify-center gap-1.5">
              {STEPS.map((s, i) => (
                <span key={s} className={`h-1 rounded-full transition-all duration-300 ${i === stepIndex ? "w-6 bg-[#FF5D00]" : i < stepIndex ? "w-3 bg-emerald-500" : "w-1.5 bg-slate-300 dark:bg-white/20"}`} />
              ))}
            </div>
            <p className="mt-1.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              Intambwe {stepIndex + 1} kuri {STEPS.length}
            </p>
          </div>

          <form onSubmit={handleRegister} className="relative overflow-hidden rounded-[1.5rem] border border-white/60 bg-white/90 p-5 shadow-2xl shadow-slate-300/50 backdrop-blur-2xl dark:border-white/10 dark:bg-[#132433]/90 sm:p-7">
            
            <div className="min-h-[200px] flex flex-col justify-center">
              
              {stepIndex === 0 && (
                <div className="animate-[fadeIn_0.25s_ease-out]">
                  <label className="mb-2 flex items-center gap-2 text-xs font-black text-slate-900 dark:text-white">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FF5D00]/10 text-[#FF5D00]"><Icon.User className="w-3.5 h-3.5" /></span>
                    Amazina yawe
                  </label>
                  <div className="relative">
                    <span className={`pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center transition-colors ${focused === "name" ? "text-[#FF5D00]" : "text-slate-400"}`}>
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
                <div className="animate-[fadeIn_0.25s_ease-out]">
                  <label className="mb-2 flex items-center gap-2 text-xs font-black text-slate-900 dark:text-white">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FF5D00]/10 text-[#FF5D00]"><Icon.Mail className="w-3.5 h-3.5" /></span>
                    Email
                  </label>
                  <div className="relative">
                    <span className={`pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center transition-colors ${focused === "email" ? "text-[#FF5D00]" : "text-slate-400"}`}>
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
                <div className="animate-[fadeIn_0.25s_ease-out]">
                  <label className="mb-2 flex items-center gap-2 text-xs font-black text-slate-900 dark:text-white">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FF5D00]/10 text-[#FF5D00]"><Icon.Lock className="w-3.5 h-3.5" /></span>
                    Password
                  </label>
                  <div className="relative">
                    <span className={`pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center transition-colors ${focused === "password" ? "text-[#FF5D00]" : "text-slate-400"}`}>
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
                      onClick={() => setShowPassword((p) => !p)}
                      className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-slate-400 transition hover:text-[#FF5D00]"
                    >
                      {showPassword ? <Icon.EyeOff className="w-4 h-4" /> : <Icon.Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {stepIndex === 3 && (
                <div className="animate-[fadeIn_0.25s_ease-out]">
                  <p className="mb-3 text-center text-xs font-black text-slate-900 dark:text-white">Uje gukora iki kuri KUGURISHA?</p>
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
                          className={`group relative flex flex-col items-center rounded-xl border p-3 transition-all duration-300 ${
                            isActive
                              ? "border-[#FF5D00] bg-orange-50/50 shadow-sm dark:border-[#FF5D00] dark:bg-[#FF5D00]/10"
                              : "border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                          }`}
                        >
                          <span className={`flex h-10 w-10 items-center justify-center rounded-full mb-2 transition ${isActive ? "bg-[#FF5D00] text-white shadow-md" : "bg-white text-slate-400 dark:bg-white/10"}`}>
                            <OptionIcon className="w-5 h-5" />
                          </span>
                          <p className={`text-[11px] font-black tracking-wide ${isActive ? "text-[#FF5D00]" : "text-slate-600 dark:text-slate-300"}`}>
                            {option.title}
                          </p>
                          <p className="text-[9px] font-medium text-slate-500 mt-0.5">{option.subtitle}</p>
                          {isActive && (
                            <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF5D00] text-white">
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
              <div className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-xs font-semibold ${
                success
                  ? "border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400"
                  : "border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400"
              }`}>
                <Icon.Alert className="mt-0.5 w-4 h-4 shrink-0" />
                <p className="leading-5">{message}</p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
              {stepIndex > 0 ? (
                <button type="button" onClick={handleBack} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black text-slate-600 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]">
                  <Icon.ArrowLeft className="w-3.5 h-3.5" /> Inyuma
                </button>
              ) : (
                <div />
              )}

              {stepIndex === STEPS.length - 1 ? (
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative flex items-center justify-center gap-2 rounded-full bg-[#FF5D00] px-6 py-2.5 text-xs font-black text-white shadow-lg transition-all duration-300 hover:bg-[#FF7424] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <><span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" /><span>Turimo...</span></>
                  ) : (
                    <><span>Fungura Konti</span><Icon.ArrowRight className="w-3.5 h-3.5" /></>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!stepDoneMap[currentStepKey as keyof typeof stepDoneMap]}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5D00] px-5 py-2.5 text-xs font-black text-white shadow-md transition hover:bg-[#FF7424] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Komeza <Icon.ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </form>

          <div className="mt-6 text-center space-y-3">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Usanzwe ufite konti?{" "}
              <Link to="/login" className="font-black text-[#FF5D00] hover:underline">
                Injira ubu
              </Link>
            </p>
            <Link
              to="/"
              className="group inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <Icon.ArrowLeft className="w-3 h-3 transition-transform group-hover:-translate-x-0.5" />
              Subira ku isoko
            </Link>
          </div>

        </div>
      </div>
    </main>
  )
}

const inputClass =
  "h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-xs font-semibold text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#FF5D00] focus:bg-white focus:ring-4 focus:ring-[#FF5D00]/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-[#FF5D00] dark:focus:bg-[#1a2d3e]"

export default Register