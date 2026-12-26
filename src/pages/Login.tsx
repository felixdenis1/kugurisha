import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { supabase } from "../services/supabase"

type IconProps = { className?: string }
const Icon = {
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
  User: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
  ),
  X: ({ className = "w-4 h-4" }: IconProps) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
}

const STORAGE_KEY = "kugurisha_saved_login"
type SavedLogin = { email: string; savedAt: string }

function readSavedLogin(): SavedLogin | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as SavedLogin
    if (typeof parsed.email !== "string") return null
    return parsed
  } catch {
    return null
  }
}

function writeSavedLogin(email: string) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ email, savedAt: new Date().toISOString() }))
  } catch (err) {
    console.warn("Could not save login:", err)
  }
}

function clearSavedLogin() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (err) {
    console.warn("Could not clear saved login:", err)
  }
}

function TypingSubtitle({ usingSavedAccount }: { usingSavedAccount: boolean }) {
  const phrases = usingSavedAccount
    ? ["Twabibutse konti yawe. Injiza password gusa."]
    : [
        "Uzuza amakuru yawe kugira ukomeze.",
        "Injira urebe ibicuruzwa bishya kuri KUGURISHA.",
        "Gurisha ibintu byawe ubu, ubone amahirwe menshi.",
        "Ibyo ushaka byose ubibona hano, injira ubu.",
      ]
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [reverse, setReverse] = useState(false)

  useEffect(() => {
    if (phrases.length === 1) {
      setSubIndex(phrases[0].length)
      return
    }
    if (subIndex === phrases[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2500)
      return () => clearTimeout(timeout)
    }
    if (subIndex === 0 && reverse) {
      setReverse(false)
      setIndex((prev) => (prev + 1) % phrases.length)
      return
    }
    const timeout = setTimeout(() => setSubIndex((prev) => prev + (reverse ? -1 : 1)), reverse ? 30 : 60)
    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse, phrases])

  return (
    <p className="mt-1.5 min-h-[22px] text-[13px] font-normal text-slate-500 dark:text-slate-400">
      {phrases[index].substring(0, subIndex)}
      <span className="ml-1 inline-block h-3 w-1 rounded-full bg-[#D96B59] align-middle animate-pulse" />
    </p>
  )
}

function BrandSidebar() {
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
        <p className="text-[13px] font-medium text-white/85">Murakaza neza kuri</p>
        <h2 className="mt-1 text-[24px] font-bold tracking-tight text-white lg:text-[26px]">
          KUGURISHA.COM
        </h2>
        <p className="mt-2 max-w-[25ch] text-[12px] leading-relaxed text-white/80">
          Gura, kodesha, cyangwa ugurishe ibicuruzwa byawe mu buryo bwihuse kandi bwizewe.
        </p>
      </div>

      <div className="relative z-10 hidden items-center justify-between text-[11px] text-white/80 lg:flex">
        <Link to="/" className="inline-flex items-center gap-1.5 hover:text-white">
          <Icon.ArrowLeft className="w-3.5 h-3.5" />
          Subira ku isoko
        </Link>
        <span>Isoko ryawe</span>
      </div>
    </aside>
  )
}

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [emailFocused, setEmailFocused] = useState(false)
  const [passwordFocused, setPasswordFocused] = useState(false)
  const [savedLogin, setSavedLogin] = useState<SavedLogin | null>(null)
  const [usingSavedAccount, setUsingSavedAccount] = useState(false)

  useEffect(() => {
    const saved = readSavedLogin()
    if (saved) {
      setSavedLogin(saved)
      setEmail(saved.email)
      setUsingSavedAccount(true)
    }
  }, [])

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage("")
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (error) {
        setMessage(error.message)
        return
      }
      const user = data.user
      if (!user) {
        setMessage("Ntibyashobotse kubona amakuru ya konti.")
        return
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("id, role, is_active")
        .eq("id", user.id)
        .maybeSingle()

      if (profileError) {
        setMessage(`Ntitwashoboye kubona profile yawe. ${profileError.message}`)
        return
      }
      if (!profile) {
        setMessage(`Profile y'uyu mukoresha ntiyabonetse. User ID: ${user.id}`)
        return
      }
      if (profile.is_active === false) {
        await supabase.auth.signOut()
        setMessage("Iyi konti yahagaritswe. Hamagara admin.")
        return
      }
      if (rememberMe) writeSavedLogin(email.trim())
      else clearSavedLogin()
      if (profile.role === "admin") {
        window.location.href = "/admin"
        return
      }
      window.location.href = "/"
    } catch (error) {
      console.error("LOGIN UNEXPECTED ERROR:", error)
      setMessage(error instanceof Error ? error.message : "Habaye ikibazo mu gihe cyo kwinjira.")
    } finally {
      setLoading(false)
    }
  }

  function handleForgetSaved() {
    clearSavedLogin()
    setSavedLogin(null)
    setUsingSavedAccount(false)
    setEmail("")
    setPassword("")
  }

  const isEmailValid = email.includes("@") && email.includes(".")
  const isPasswordValid = password.length >= 6
  const canSubmit = isEmailValid && isPasswordValid && !loading

  return (
    <main className="min-h-screen bg-[#CE6250] transition-colors duration-300 lg:grid lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] lg:bg-[#F4F5F7] dark:lg:bg-[#11151C]">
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

      {/* Desktop Left Sidebar / Mobile Top Brand Header */}
      <BrandSidebar />

      {/* Centered Sheet / Form Panel */}
      <section className="relative -mt-7 flex min-h-[calc(100vh-240px)] flex-col items-center justify-between rounded-t-[28px] bg-white px-6 pb-8 pt-8 shadow-lg transition-colors dark:bg-[#151A22] lg:mt-0 lg:min-h-screen lg:justify-center lg:rounded-none lg:bg-[#F4F5F7] lg:px-10 lg:py-12 lg:shadow-none dark:lg:bg-[#11151C]">
        {/* Form Card */}
        <div className="w-full max-w-[410px] lg:kug-form-card-wrap lg:rounded-[28px]">
          <div className="kug-form-card-inner lg:rounded-[26.5px] lg:p-9">
            <div className="mb-6 text-center">
              <h1 className="text-[24px] font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Injira
              </h1>
              <TypingSubtitle usingSavedAccount={usingSavedAccount} />
            </div>

            {savedLogin && usingSavedAccount && (
              <div className="mb-4 flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white/80 p-2.5 dark:border-slate-800 dark:bg-[#11151C]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D96B59] text-white">
                  <Icon.User className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">Konti yabitswe</p>
                  <p className="truncate text-[12px] font-medium text-slate-900 dark:text-slate-100">{savedLogin.email}</p>
                </div>
                <button
                  type="button"
                  aria-label="Kuraho konti yabitswe"
                  onClick={handleForgetSaved}
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
                >
                  <Icon.X className="w-3 h-3" />
                </button>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              {/* Email */}
              <div>
                <label htmlFor="email" className="mb-1.5 block text-[12px] font-medium text-slate-700 dark:text-slate-300">
                  Email
                </label>
                <div className="relative">
                  <span
                    className={`pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center transition-colors ${
                      emailFocused ? "text-[#D96B59]" : "text-slate-400"
                    }`}
                  >
                    <Icon.Mail className="w-4 h-4" />
                  </span>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                    required
                    placeholder="Email yawe"
                    className="h-11 w-full rounded-xl border border-slate-200/90 bg-white/90 pl-10 pr-3 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-[#D96B59] dark:border-slate-700/80 dark:bg-[#11151C] dark:text-slate-100 dark:focus:border-[#E58373]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="password" className="text-[12px] font-medium text-slate-700 dark:text-slate-300">
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-[11px] font-medium text-[#C95A47] hover:underline dark:text-[#E58373]">
                    Wibagiwe?
                  </Link>
                </div>
                <div className="relative">
                  <span
                    className={`pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center transition-colors ${
                      passwordFocused ? "text-[#D96B59]" : "text-slate-400"
                    }`}
                  >
                    <Icon.Lock className="w-4 h-4" />
                  </span>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    required
                    placeholder="Password yawe"
                    className="h-11 w-full rounded-xl border border-slate-200/90 bg-white/90 pl-10 pr-10 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus:border-[#D96B59] dark:border-slate-700/80 dark:bg-[#11151C] dark:text-slate-100 dark:focus:border-[#E58373]"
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

              {/* Remember me */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="flex cursor-pointer items-center gap-2 select-none">
                  <span className="relative inline-flex items-center">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="peer sr-only"
                    />
                    <span className="flex h-4 w-4 items-center justify-center rounded border border-slate-300 bg-white transition peer-checked:border-[#D96B59] peer-checked:bg-[#D96B59] dark:border-slate-700 dark:bg-[#11151C]">
                      <Icon.Check className={`w-2.5 h-2.5 text-white transition ${rememberMe ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
                    </span>
                  </span>
                  <span className="text-[12px] font-medium text-slate-600 dark:text-slate-400">
                    Nibuke kuri iyi device
                  </span>
                </label>
              </div>

              {/* Error */}
              {message && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/85 p-2.5 text-[12px] font-medium text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
                  <Icon.Alert className="mt-0.5 w-4 h-4 shrink-0" />
                  <p className="leading-4">{message}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={!canSubmit}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#D96B59] text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(201,90,71,0.55)] transition-all hover:bg-[#C35846] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    <span>Turinjira...</span>
                  </>
                ) : (
                  <>
                    <span>Injira</span>
                    <Icon.ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                Ntabwo konti ufite?{" "}
                <Link to="/register" className="font-semibold text-[#C95A47] hover:underline dark:text-[#E58373]">
                  Fungura konti ubu
                </Link>
              </p>
            </div>

            <p className="mt-7 text-center text-[11px] leading-relaxed text-slate-400">
              Kwinjira byemeza ko wemeye{" "}
              <Link to="/terms" className="underline hover:text-slate-600 dark:hover:text-slate-300">
                Amategeko n'Amabwiriza
              </Link>{" "}
              na{" "}
              <Link to="/privacy" className="underline hover:text-slate-600 dark:hover:text-slate-300">
                Politiki y'Ibanga
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Login