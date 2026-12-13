import { useEffect, useMemo, useState } from "react"
import { Link, useLocation } from "react-router-dom"

/* ─────────────────────────────────────────────────────────
   DATA
   ───────────────────────────────────────────────────────── */
type FooterLink = {
  label: string
  to: string
  icon: string // SVG path (24x24 stroke)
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
      {
        label: "Ibyiciro",
        to: "/categories",
        icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
      },
      {
        label: "Ibicuruzwa",
        to: "/#listings",
        icon: "M3 7h18M3 12h18M3 17h18",
      },
      {
        label: "Ibyo dukora",
        to: "/about",
        icon: "M12 2a10 10 0 100 20 10 10 0 000-20zM12 8v4l3 2",
      },
      {
        label: "Uko rukora",
        to: "/how-it-works",
        icon: "M9 6l6 6-6 6",
      },
    ],
  },
  {
    id: "konti",
    title: "Konti",
    links: [
      {
        label: "Injira",
        to: "/login",
        icon: "M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3",
      },
      {
        label: "Iyandikishe",
        to: "/register",
        icon: "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M22 21v-2a4 4 0 00-3-3.87M9 11a4 4 0 100-8 4 4 0 000 8zM19 8v6M22 11h-6",
      },
      {
        label: "Gurisha",
        to: "/create-listing",
        icon: "M12 5v14M5 12h14",
      },
      {
        label: "AI Search",
        to: "/ai-search",
        icon: "M12 2l2.4 6.9H22l-6 4.4 2.3 7-6.3-4.6L5.7 20l2.3-7-6-4.4h7.6L12 2z",
      },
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
    name: "X (Twitter)",
    url: "https://x.com/eafricandev_",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px] fill-black transition-transform duration-300 group-hover:scale-110 dark:fill-white motion-reduce:group-hover:scale-100"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/east-african-developers-foundation-78505944a/",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 motion-reduce:group-hover:scale-100"
      >
        <path
          fill="#0A66C2"
          d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
        />
      </svg>
    ),
  },
  {
    name: "Threads",
    url: "https://www.threads.com/@eafricandevelopers",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5 fill-black text-black transition-transform duration-300 group-hover:scale-110 dark:fill-white dark:text-white motion-reduce:group-hover:scale-100"
      >
        <path d="M12.186 24h-.007C5.495 24 0 18.625 0 11.95 0 5.276 5.495 0 12.179 0h.014c6.677 0 12.08 5.397 12.08 12.057 0 6.634-5.325 12-11.979 12h-.008zm-.014-22C6.586 2 2 6.586 2 12.05 2 17.514 6.586 22 12.172 22h.007c5.514 0 9.98-4.448 9.98-9.943 0-5.514-4.466-9.957-9.979-9.957zm1.758 14.502c-1.127.525-2.527.756-3.877.756-3.69 0-6.195-2.227-6.195-5.992 0-3.64 2.455-5.972 6.075-5.972 3.013 0 5.068 1.764 5.068 4.786 0 2.924-1.579 4.887-3.957 4.965-1.173.039-2.078-.309-2.709-1.025-.568-.642-.876-1.578-.898-2.735-.045-2.14 1.341-3.666 3.196-3.666 1.139 0 1.944.475 2.274 1.363.178.477.262 1.05.262 1.737 0 .809-.136 1.547-.394 2.152-.303.708-.85 1.144-1.616 1.144-.805 0-1.396-.451-1.531-1.218-.112-.633-.146-1.398-.106-2.247.05-1.02.261-1.892.62-2.551.411-.767 1.137-1.196 2.072-1.196 1.418 0 2.378 1.054 2.378 2.96 0 1.332-.249 2.484-.71 3.238-.403.659-.971 1.025-1.67 1.025z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/eafricandevelopers/",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 motion-reduce:group-hover:scale-100"
      >
        <defs>
          <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#fdf497" />
            <stop offset="5%" stopColor="#fdf497" />
            <stop offset="45%" stopColor="#fd5949" />
            <stop offset="60%" stopColor="#d6249f" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-grad)" />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="1.9" />
        <circle cx="17.3" cy="6.7" r="1.25" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    url: "https://web.facebook.com/profile.php?id=61558875206604",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 motion-reduce:group-hover:scale-100"
      >
        <path
          fill="#1877F2"
          d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
        />
        <path
          fill="#fff"
          d="M16.671 15.543l.532-3.47h-3.328v-2.25c0-.949.465-1.874 1.956-1.874h1.513V4.996s-1.374-.235-2.686-.235c-2.741 0-4.533 1.662-4.533 4.669v2.643H7.078v3.47h3.047v8.385a12.1 12.1 0 003.75 0v-8.385h2.796z"
        />
      </svg>
    ),
  },
]

const legalLinks = [
  { label: "Ubufasha", to: "/help" },
  { label: "Ubuzima bwite", to: "/privacy" },
  { label: "Amabwiriza", to: "/terms" },
  { label: "Cookies", to: "/cookies" },
]

const CURRENT_YEAR = new Date().getFullYear()
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/* ─────────────────────────────────────────────────────────
   SMALL BUILDING BLOCKS
   ───────────────────────────────────────────────────────── */
function StrokeIcon({
  d,
  className = "h-3.5 w-3.5",
}: {
  d: string
  className?: string
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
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
      className="group inline-flex h-8 w-8 items-center justify-center transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {social.icon}
    </a>
  )
}

function NewsletterCapture() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle")
  const [shake, setShake] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error")
      setShake(true)
      setTimeout(() => setShake(false), 380)
      return
    }
    setStatus("success")
    setEmail("")
    setTimeout(() => setStatus("idle"), 2400)
  }

  return (
    <form
      onSubmit={submit}
      className={`mt-5 ${shake ? "animate-[footer-shake_0.35s_ease-in-out]" : ""}`}
      noValidate
    >
      <label
        htmlFor="footer-email"
        className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[var(--text-muted)]"
      >
        Menya ibicuruzwa bishya
      </label>

      <div className="relative mt-2 flex items-center">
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
          aria-describedby="footer-email-msg"
          className="kg-input h-11 w-full rounded-full border pl-4 pr-14 text-sm placeholder:text-[var(--input-placeholder)]"
        />
        <button
          type="submit"
          aria-label="Iyandikishe ku bata"
          className="absolute right-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5D00] via-[#FF7A29] to-[#427c94] text-white shadow-[0_6px_18px_-8px_rgba(255,93,0,0.6)] transition-all duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] motion-reduce:hover:scale-100"
        >
          {status === "success" ? (
            <StrokeIcon d="M20 6L9 17l-5-5" className="h-4 w-4" />
          ) : (
            <StrokeIcon d="M5 12h14M13 5l7 7-7 7" className="h-4 w-4" />
          )}
        </button>
      </div>

      <p
        id="footer-email-msg"
        role="status"
        aria-live="polite"
        className={`mt-2 min-h-[1rem] text-[11px] font-semibold transition-opacity ${
          status === "idle" ? "opacity-0" : "opacity-100"
        } ${status === "error" ? "text-[var(--danger-text)]" : "text-[var(--success-text)]"}`}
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

function LanguageToggle() {
  const [lang, setLang] = useState<"rw" | "en">("rw")
  return (
    <div
      role="group"
      aria-label="Guhindura ururimi"
      className="relative inline-flex items-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-soft-bg)] p-0.5 text-[11px] font-extrabold uppercase tracking-wider backdrop-blur-sm"
    >
      {(["rw", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`relative z-10 rounded-full px-3 py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] ${
            lang === l
              ? "text-[var(--primary)]"
              : "text-[var(--text-muted)] hover:text-[var(--text)]"
          }`}
        >
          {l}
        </button>
      ))}
      <span
        aria-hidden="true"
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-[var(--surface)] shadow-sm transition-transform duration-300 motion-reduce:transition-none"
        style={{
          transform: `translateX(${lang === "rw" ? "0%" : "100%"})`,
        }}
      />
    </div>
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

  const dash = 2 * Math.PI * 18 // r=18

  return (
    <button
      type="button"
      aria-label="Subira hejuru"
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-strong-bg)] text-[var(--primary)] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-12 w-12 -rotate-90"
        viewBox="0 0 48 48"
        fill="none"
      >
        <circle
          cx="24"
          cy="24"
          r="18"
          stroke="var(--glass-border)"
          strokeWidth="2"
        />
        <circle
          cx="24"
          cy="24"
          r="18"
          stroke="url(#btt-grad)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={dash}
          strokeDashoffset={dash * (1 - progress)}
        />
        <defs>
          <linearGradient id="btt-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF5D00" />
            <stop offset="55%" stopColor="#FF7A29" />
            <stop offset="100%" stopColor="#569ab5" />
          </linearGradient>
        </defs>
      </svg>
      <StrokeIcon d="M12 19V5M5 12l7-7 7 7" className="relative h-4 w-4" />
    </button>
  )
}

/* ─────────────────────────────────────────────────────────
   MAIN FOOTER
   ───────────────────────────────────────────────────────── */
export default function HomeFooter() {
  const { pathname } = useLocation()

  const reducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }, [])

  return (
    <>
      <footer
        aria-labelledby="footer-heading"
        className="relative isolate overflow-hidden border-t border-[var(--glass-border)] bg-[var(--surface)] text-[var(--text)]"
      >
        {/* ── Ambient background layers ───────────────── */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Dot grid — very subtle, slowly drifts on desktop */}
          <div
            className="absolute inset-0 opacity-[0.04] motion-safe:animate-[footer-drift_60s_linear_infinite]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
          {/* Glow blobs */}
          <div className="absolute -left-40 -top-32 h-[420px] w-[420px] rounded-full bg-[var(--glow-color)] opacity-50 blur-[130px]" />
          <div className="absolute left-1/3 -bottom-40 h-[380px] w-[380px] rounded-full bg-[#FF5D00]/10 blur-[130px]" />
          <div className="absolute -right-32 -top-10 h-[360px] w-[360px] rounded-full bg-[#569ab5]/15 blur-[120px]" />
          {/* Top hairline */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--primary)]/40 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pt-12 pb-8 sm:px-8 lg:pt-14">
          <h2 id="footer-heading" className="sr-only">
            Umugereka w'urubuga
          </h2>

          {/* ── Main grid ─────────────────────────────── */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-12">
            {/* Brand column */}
            <div className="relative">
              <Link
                to="/"
                className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
              >
                <span className="relative inline-flex">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[var(--primary)]/25 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100 motion-safe:animate-[footer-breathe_4.5s_ease-in-out_infinite]"
                  />
                  <img
                    src="/favicon.svg"
                    alt=""
                    className="relative h-9 w-9 object-contain transition-transform duration-300 group-hover:rotate-[-7deg] group-hover:scale-105 motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100"
                  />
                </span>
                <span className="font-display text-xl font-extrabold tracking-[-0.055em]">
                  KUGURISHA
                  <span className="relative ml-px inline-block bg-[linear-gradient(110deg,#FF5D00,#FF7A29,#427c94,#569ab5)] bg-[size:200%_100%] bg-clip-text text-transparent [animation:footer-shimmer_6s_ease-in-out_infinite] motion-reduce:animate-none">
                    .COM
                  </span>
                </span>
              </Link>

              <p className="mt-3 max-w-xs text-sm leading-6 text-[var(--text-secondary)]">
                Isoko rihuza abaguzi n'abagurisha mu Rwanda. Gura icyo ukeneye,
                ugurishe icyo ufite.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass-soft-bg)] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--text-muted)] backdrop-blur-sm">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-[var(--success-text)] opacity-70 motion-reduce:hidden" />
                    <span className="relative flex h-1.5 w-1.5 rounded-full bg-[var(--success-text)]" />
                  </span>
                  Sistemu irakora
                </span>
                <LanguageToggle />
              </div>

              <NewsletterCapture />
            </div>

            {/* Link columns */}
            {footerGroups.map((group) => (
              <nav
                key={group.id}
                aria-labelledby={`footer-${group.id}`}
                className="relative"
              >
                <h3
                  id={`footer-${group.id}`}
                  className="font-display text-sm font-bold text-[var(--text)]"
                >
                  {group.title}
                </h3>

                <ul className="mt-4 space-y-1">
                  {group.links.map((link) => {
                    const isListingsAnchor =
                      link.to === "/#listings" && pathname === "/"

                    const handleClick = isListingsAnchor
                      ? (e: React.MouseEvent<HTMLAnchorElement>) => {
                          e.preventDefault()
                          document
                            .getElementById("listings")
                            ?.scrollIntoView({
                              behavior: reducedMotion ? "auto" : "smooth",
                            })
                        }
                      : undefined

                    return (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          onClick={handleClick}
                          className="group/link relative -mx-2 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                        >
                          <span className="text-[var(--text-muted)]/70 transition-colors duration-200 group-hover/link:text-[var(--primary)]">
                            <StrokeIcon d={link.icon} />
                          </span>
                          <span className="relative">
                            {link.label}
                            <span
                              aria-hidden="true"
                              className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-[#FF5D00] via-[#FF7A29] to-[#569ab5] transition-all duration-300 group-hover/link:w-full motion-reduce:transition-none"
                            />
                          </span>
                          <span
                            aria-hidden="true"
                            className="ml-auto inline-block translate-x-1 rotate-0 text-[var(--primary)] opacity-0 transition-all duration-200 group-hover/link:translate-x-0 group-hover/link:rotate-45 group-hover/link:opacity-100 motion-reduce:transition-none"
                          >
                            →
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </nav>
            ))}
          </div>

          {/* ── Socials + credit row ──────────────────── */}
          <div className="mt-10 flex flex-col gap-6 border-t border-[var(--glass-border)] pt-6 text-xs text-[var(--text-muted)] md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
              <p className="order-2 md:order-1">© {CURRENT_YEAR} KUGURISHA.COM</p>

              <ul
                role="list"
                aria-label="Aho wadusanga ku mbuga nkoranyambaga"
                className="order-1 flex items-center gap-3 md:order-2"
              >
                {socialLinks.map((s) => (
                  <li key={s.name}>
                    <SocialIcon social={s} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {legalLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="relative text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                >
                  {l.label}
                </Link>
              ))}

              <span className="hidden h-3 w-px bg-[var(--glass-border)] md:inline-block" aria-hidden="true" />

              <p className="flex items-center gap-2">
                Yakozwe na{" "}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] bg-[var(--glass-soft-bg)] px-2.5 py-1 font-semibold text-[var(--text-secondary)] backdrop-blur-sm">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#569ab5]"
                  />
                  EafricanDevelopers Foundation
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