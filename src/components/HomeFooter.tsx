import { useEffect, useMemo, useState } from "react"
import { Link, useLocation } from "react-router-dom"

/* ─────────────────────────────────────────────────────────
   DATA
   ───────────────────────────────────────────────────────── */
type FooterLink = {
  label: string
  to: string
  icon: string
}

type FooterGroup = {
  id: string
  title: string
  links: FooterLink[]
}

const footerGroups: FooterGroup[] = [
  {
    id: "urubuga",
    title: "Urubuga",
    links: [
      { label: "Ibyiciro", to: "/categories", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
      { label: "Ibicuruzwa", to: "/#listings", icon: "M3 7h18M3 12h18M3 17h18" },
      { label: "Ibyo dukora", to: "/about", icon: "M12 2a10 10 0 100 20 10 10 0 000-20zM12 8v4l3 2" },
      { label: "Uko rukora", to: "/how-it-works", icon: "M9 6l6 6-6 6" },
    ],
  },
  {
    id: "konti",
    title: "Konti",
    links: [
      { label: "Injira", to: "/login", icon: "M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3" },
      { label: "Iyandikishe", to: "/register", icon: "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M22 21v-2a4 4 0 00-3-3.87M9 11a4 4 0 100-8 4 4 0 000 8zM19 8v6M22 11h-6" },
      { label: "Gurisha", to: "/create-listing", icon: "M12 5v14M5 12h14" },
      { label: "AI Search", to: "/ai-search", icon: "M12 2l2.4 6.9H22l-6 4.4 2.3 7-6.3-4.6L5.7 20l2.3-7-6-4.4h7.6L12 2z" },
    ],
  },
  {
    id: "ubufasha",
    title: "Ubufasha & Amategeko",
    links: [
      { label: "Ubufasha", to: "/help", icon: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01" },
      { label: "Ubuzima bwite", to: "/privacy", icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
      { label: "Amabwiriza", to: "/terms", icon: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" },
      { label: "Cookies", to: "/cookies", icon: "M12 2a10 10 0 1010 10 4 4 0 01-5-5 4 4 0 01-5-5" },
    ],
  },
]

type SocialLink = {
  name: string
  url: string
  icon: React.ReactNode
}

const socialLinks: SocialLink[] = [
  {
    name: "Facebook",
    url: "https://web.facebook.com/profile.php?id=61558875206604",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-[#1877F2]">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/eafricandevelopers/",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]">
        <defs>
          <linearGradient id="kugIgGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="50%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#8134AF" />
          </linearGradient>
        </defs>
        <path
          fill="url(#kugIgGrad)"
          d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"
        />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    url: "https://x.com/eafricandev_",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-zinc-950 dark:fill-white">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/east-african-developers-foundation-78505944a/",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-[#0A66C2]">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "Threads",
    url: "https://www.threads.com/@eafricandevelopers",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-zinc-900 dark:fill-white">
        <path d="M12.186 24h-.007C5.495 24 0 18.625 0 11.95 0 5.276 5.495 0 12.179 0h.014c6.677 0 12.08 5.397 12.08 12.057 0 6.634-5.325 12-11.979 12h-.008zm-.014-22C6.586 2 2 6.586 2 12.05 2 17.514 6.586 22 12.172 22h.007c5.514 0 9.98-4.448 9.98-9.943 0-5.514-4.466-9.957-9.979-9.957zm1.758 14.502c-1.127.525-2.527.756-3.877.756-3.69 0-6.195-2.227-6.195-5.992 0-3.64 2.455-5.972 6.075-5.972 3.013 0 5.068 1.764 5.068 4.786 0 2.924-1.579 4.887-3.957 4.965-1.173.039-2.078-.309-2.709-1.025-.568-.642-.876-1.578-.898-2.735-.045-2.14 1.341-3.666 3.196-3.666 1.139 0 1.944.475 2.274 1.363.178.477.262 1.05.262 1.737 0 .809-.136 1.547-.394 2.152-.303.708-.85 1.144-1.616 1.144-.805 0-1.396-.451-1.531-1.218-.112-.633-.146-1.398-.106-2.247.05-1.02.261-1.892.62-2.551.411-.767 1.137-1.196 2.072-1.196 1.418 0 2.378 1.054 2.378 2.96 0 1.332-.249 2.484-.71 3.238-.403.659-.971 1.025-1.67 1.025z" />
      </svg>
    ),
  },
]

const CURRENT_YEAR = new Date().getFullYear()
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function StrokeIcon({ d, className = "h-3.5 w-3.5" }: { d: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={d} />
    </svg>
  )
}

function SocialIcon({ social }: { social: SocialLink }) {
  return (
    <a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={social.name}
      title={social.name}
      className="inline-flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110 active:scale-95"
    >
      {social.icon}
    </a>
  )
}

function NewsletterCapture() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error")
      return
    }
    setStatus("success")
    setEmail("")
    setTimeout(() => setStatus("idle"), 2400)
  }

  return (
    <form onSubmit={submit} className="mt-3.5" noValidate>
      <label
        htmlFor="footer-email"
        className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400"
      >
        Menya ibicuruzwa bishya
      </label>

      <div className="relative mt-1.5 flex items-center">
        <input
          id="footer-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status === "error") setStatus("idle")
          }}
          placeholder="imeyili@urugero.rw"
          aria-invalid={status === "error"}
          className="h-9 w-full rounded-full border border-white/85 bg-white/85 pl-3.5 pr-10 text-[13px] text-zinc-900 shadow-xs placeholder:text-zinc-400 outline-none backdrop-blur-md transition-colors focus:border-[#F55036] dark:border-white/10 dark:bg-[#141821] dark:text-white dark:focus:border-[#F55036]"
        />
        <button
          type="submit"
          aria-label="Iyandikishe ku bata"
          className="absolute right-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F55036] text-white transition-all hover:bg-[#E03E25] active:scale-95"
        >
          {status === "success" ? (
            <StrokeIcon d="M20 6L9 17l-5-5" className="h-3.5 w-3.5" />
          ) : (
            <StrokeIcon d="M5 12h14M13 5l7 7-7 7" className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={`mt-1 min-h-[0.9rem] text-[11px] font-medium transition-opacity ${
          status === "idle" ? "opacity-0" : "opacity-100"
        } ${status === "error" ? "text-red-500" : "text-emerald-600 dark:text-emerald-400"}`}
      >
        {status === "error"
          ? "Nyamuneka andika imeyili yemewe."
          : status === "success"
            ? "Murakoze! Tuzakumenyesha ibishya."
            : " "}
      </p>
    </form>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h = document.documentElement
        const scrolled = h.scrollTop
        const max = h.scrollHeight - h.clientHeight
        const p = max > 0 ? Math.min(1, scrolled / max) : 0
        setProgress(p)
        setVisible(scrolled > 480)
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const dash = 2 * Math.PI * 18

  return (
    <button
      type="button"
      aria-label="Subira hejuru"
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/85 bg-white/90 text-zinc-700 shadow-md backdrop-blur-md transition-all duration-300 hover:text-[#F55036] dark:border-white/10 dark:bg-[#16181D]/90 dark:text-zinc-200 dark:hover:text-[#F55036] ${
        visible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg aria-hidden="true" className="absolute inset-0 h-11 w-11 -rotate-90" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" opacity="0.12" />
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="#F55036"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray={dash}
          strokeDashoffset={dash * (1 - progress)}
        />
      </svg>
      <StrokeIcon d="M12 19V5M5 12l7-7 7 7" className="relative h-3.5 w-3.5" />
    </button>
  )
}

export default function HomeFooter() {
  const { pathname } = useLocation()

  const reducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }, [])

  return (
    <>
      <footer className="relative isolate w-full overflow-hidden border-t border-white/80 bg-gradient-to-b from-[#ECEEF1] via-[#E4E7EB] to-[#DFE3E8] text-zinc-900 dark:border-white/10 dark:from-[#10141C] dark:via-[#0C0F15] dark:to-[#090C11] dark:text-zinc-100">
        <div className="pointer-events-none absolute -left-24 top-0 h-60 w-60 rounded-full bg-[#F55036]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-60 w-60 rounded-full bg-sky-400/12 blur-3xl dark:bg-sky-500/10" />

        <div className="relative w-full border-t border-white/90 bg-gradient-to-b from-white/96 to-white/85 px-4 py-6 shadow-[inset_0_1.5px_0_#ffffff] backdrop-blur-xl dark:border-white/10 dark:from-[#181D27]/95 dark:to-[#12161F]/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8">
              {/* Brand Column */}
              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <Link to="/" className="inline-flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white bg-white shadow-xs dark:border-white/10 dark:bg-[#1E2432]">
                      <img src="/favicon.svg" alt="" className="h-5 w-5 object-contain" />
                    </div>
                    <span className="text-[16px] font-bold tracking-tight">
                      KUGURISHA<span className="text-[#F55036]">.COM</span>
                    </span>
                  </Link>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    Kigali Live
                  </span>
                </div>

                <p className="mt-2 max-w-xs text-[12.5px] leading-snug text-zinc-600 dark:text-zinc-400">
                  Isoko rihuza abaguzi n&apos;abagurisha mu Rwanda. Gura icyo ukeneye, ugurishe icyo ufite.
                </p>

                <NewsletterCapture />
              </div>

              {/* Links Columns */}
              {footerGroups.map((group) => (
                <nav key={group.id} className="relative">
                  <h3 className="relative inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-zinc-900 dark:text-white">
                    {group.title}
                    <span className="mt-1 block h-[2px] w-7 rounded-full bg-[#F55036]/70" />
                  </h3>
                  <ul className="mt-2.5 space-y-1">
                    {group.links.map((link) => {
                      const isListingsAnchor = link.to === "/#listings" && pathname === "/"
                      const handleClick = isListingsAnchor
                        ? (e: React.MouseEvent<HTMLAnchorElement>) => {
                            e.preventDefault()
                            document
                              .getElementById("listings")
                              ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" })
                          }
                        : undefined

                      return (
                        <li key={link.to}>
                          <Link
                            to={link.to}
                            onClick={handleClick}
                            className="inline-flex items-center gap-2 py-0.5 text-[12.5px] font-medium text-zinc-600 transition-colors hover:text-[#F55036] dark:text-zinc-400 dark:hover:text-white"
                          >
                            <span className="text-zinc-500 dark:text-zinc-400">
                              <StrokeIcon d={link.icon} />
                            </span>
                            {link.label}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
              ))}
            </div>

            {/* Bottom Row */}
            <div className="mt-6 flex flex-col gap-3 border-t border-zinc-200/80 pt-4 text-[12px] text-zinc-600 dark:border-white/10 dark:text-zinc-400 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-5">
                <p className="font-medium">© {CURRENT_YEAR} KUGURISHA.COM</p>
                <ul className="flex items-center gap-3.5">
                  {socialLinks.map((s) => (
                    <li key={s.name}>
                      <SocialIcon social={s} />
                    </li>
                  ))}
                </ul>
              </div>

              <p className="flex items-center gap-2">
                Yakozwe na{" "}
                <span className="rounded-full border border-zinc-200/80 bg-white/90 px-3 py-0.5 font-semibold text-zinc-800 dark:border-white/10 dark:bg-white/10 dark:text-zinc-200">
                  EafricanDevelopers
                </span>
              </p>
            </div>
          </div>
        </div>
      </footer>

      <BackToTop />
    </>
  )
}
