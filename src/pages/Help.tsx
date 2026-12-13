import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { supabase } from "../services/supabase"

type SocialChannel = {
  name: string
  handle: string
  url: string
  note: string
}

const socialChannels: SocialChannel[] = [
  {
    name: "X (Twitter)",
    handle: "@eafricandev_",
    url: "https://x.com/eafricandev_",
    note: "Ubutumwa bugufi n'amakuru yihuse.",
  },
  {
    name: "LinkedIn",
    handle: "East African Developers Foundation",
    url: "https://www.linkedin.com/in/east-african-developers-foundation-78505944a/",
    note: "Imikoranire, ibisobanuro n'ubufatanye.",
  },
  {
    name: "Threads",
    handle: "@eafricandevelopers",
    url: "https://www.threads.com/@eafricandevelopers",
    note: "Ibiganiro n'ubufasha ku rubuga.",
  },
  {
    name: "Instagram",
    handle: "@eafricandevelopers",
    url: "https://www.instagram.com/eafricandevelopers/",
    note: "Ubutumwa bwihuse (DM) n'ibishya.",
  },
  {
    name: "Facebook",
    handle: "KUGURISHA.COM / EAfricaDev",
    url: "https://web.facebook.com/profile.php?id=61558875206604",
    note: "Kwandikira itsinda ry'ubufasha.",
  },
]

const carePoints = [
  {
    title: "Genzura ikintu cyangwa inzu mbere yo kwishyura",
    detail:
      "Reba amafoto, imimerere (gishya, cyakoreshejwe, cyasanwe), igiciro n'aho biherereye. Ku nzu zo gukodesha, genzura ibyumba, ubwiherero n'amasezerano mbere yo gutanga amafaranga.",
  },
  {
    title: "Baza ibibazo bisobanutse",
    detail:
      "Koresha ubutumwa bwo kuri rubuga cyangwa nimero yashyizweho n'ugurisha kugira ngo wemeze ko ibivugwa bihura n'ibyo ugiye kubona.",
  },
  {
    title: "Hura mu mutekano",
    detail:
      "Igihe mugiye guhererekanya ibicuruzwa cyangwa gusura inzu, hitamo ahantu hizewe kandi uzirikane amabwiriza y'ubutekano.",
  },
  {
    title: "Menya politiki y'ubuzima bwite na cookies ahabugenewe",
    detail:
      "Ushaka kumenya uko amakuru abikwa cyangwa uko cookies zicungwa? Reba paji y'Ubuzima bwite n'iya Cookies aho gusubiramo ibyanditseyo.",
  },
]

export default function Help() {
  const navigate = useNavigate()

  const [userId, setUserId] = useState<string | null>(null)
  const [subject, setSubject] = useState("")
  const [messageText, setMessageText] = useState("")
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState<{
    type: "success" | "error"
    text: string
  } | null>(null)

  useEffect(() => {
    void loadSessionUser()
  }, [])

  async function loadSessionUser() {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) {
        setUserId(user.id)
      }
    } catch (err) {
      console.error(err)
    }
  }

  async function handleSendSupportMessage(e: React.FormEvent) {
    e.preventDefault()
    setNotice(null)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        navigate("/login")
        return
      }

      if (!messageText.trim()) {
        setNotice({
          type: "error",
          text: "Nyamuneka andika ubutumwa mbere yo kohereza.",
        })
        return
      }

      setSending(true)

      const formattedBody = subject.trim()
        ? `[Ubufasha - ${subject.trim()}] ${messageText.trim()}`
        : `[Ubufasha] ${messageText.trim()}`

      const { data: existingConv, error: convLookupError } = await supabase
        .from("conversations")
        .select("id")
        .eq("buyer_id", user.id)
        .maybeSingle()

      if (convLookupError) throw convLookupError

      let conversationId = existingConv?.id

      if (!conversationId) {
        const { data: createdConv, error: convCreateError } = await supabase
          .from("conversations")
          .insert({
            buyer_id: user.id,
          })
          .select("id")
          .single()

        if (convCreateError) throw convCreateError
        conversationId = createdConv.id
      }

      const { error: msgError } = await supabase.from("messages").insert({
        conversation_id: conversationId,
        sender_id: user.id,
        body: formattedBody,
      })

      if (msgError) throw msgError

      setSubject("")
      setMessageText("")
      setNotice({
        type: "success",
        text: "Ubutumwa bwawe bwoherejwe neza. Turagusubiza vuba.",
      })
      navigate(`/messages/${conversationId}`)
    } catch (err) {
      console.error(err)
      setNotice({
        type: "error",
        text: "Ntibyakunze kohereza ubutumwa. Ongera ugerageze.",
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f7faff] text-slate-950 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#FAE1CE] bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FAE1CE]/70 blur-3xl dark:bg-[#C45A1F]/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#3B708B]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-[#C45A1F] hover:text-[#C45A1F] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-[#C45A1F] dark:hover:text-[#E8956B]"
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

          <div className="mt-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FAE1CE] bg-[#FDF1E9] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#A84A15] dark:border-[#C45A1F]/30 dark:bg-[#C45A1F]/10 dark:text-[#E8956B]">
              <span className="h-2 w-2 rounded-full bg-[#C45A1F] dark:bg-[#E8956B]" />
              UBUFASHA — KUGURISHA.COM
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-[-0.045em] sm:text-5xl">
              Uko wakoresha urubuga neza, ugatanga raporo, kandi ukavugana natwe.
            </h1>

            <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-400">
              Iyi paji igufasha kumenya uko utanga raporo ku bicuruzwa bifite
              ikibazo, ibyo ukwiriye kwitaho, n'uburyo watwandikira. Ku byerekeye
              amakuru bwite na cookies, reba{" "}
              <Link
                to="/privacy"
                className="font-bold text-[#C45A1F] underline decoration-[#C45A1F]/40 underline-offset-4 dark:text-[#E8956B]"
              >
                Ubuzima bwite
              </Link>{" "}
              na{" "}
              <Link
                to="/cookies"
                className="font-bold text-[#C45A1F] underline decoration-[#C45A1F]/40 underline-offset-4 dark:text-[#E8956B]"
              >
                Cookies
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {/* Reporting Guide + Encouragement */}
        <section
          aria-labelledby="report-guide-heading"
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#C45A1F] dark:text-[#E8956B]">
            Raporo ku bicuruzwa
          </p>
          <h2
            id="report-guide-heading"
            className="mt-2 text-2xl font-black tracking-tight sm:text-3xl"
          >
            Uko utanga raporo ku gicuruzwa gifite ikibazo
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
            Turagushishikariza gutanga raporo igihe cyose ubonye igicuruzwa
            cyangwa inzu ifite ikibazo: ibinyoma, ibiciro bitari byo, amafoto
            atandukanye n'ukuri, ibicuruzwa byangiritse bikagirwa bishya,
            uburiganya, cyangwa ibitemewe n'amategeko. Raporo yawe irinda
            abandi bakoresha urubuga.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Fungura itangazo (Listing)",
                desc: "Jya ku gicuruzwa cyangwa inzu ufiteho impungenge kugira ngo urebe amakuru yose yaho.",
              },
              {
                step: "02",
                title: "Kanda kuri 'Report'",
                desc: "Ku gasozi ko hejuru kuri paji y'igicuruzwa, kanda buto ya Report kugira ngo ifishi ifunguke.",
              },
              {
                step: "03",
                title: "Andika impamvu yumvikana hanyuma ohereze",
                desc: "Sobanura neza ikibazo cyagaragaye (urugero: ibinyoma, uburiganya, cyangwa ikibazo cy'ubuziranenge) ubundi ukande Ohereza.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-[#f7faff] p-5 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <span className="text-xs font-black tracking-widest text-[#C45A1F] dark:text-[#E8956B]">
                  INTAMBWE {item.step}
                </span>
                <h3 className="mt-2 text-base font-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Legal Warning on Joke / False Reports */}
        <section
          aria-labelledby="legal-warning-heading"
          className="rounded-3xl border border-rose-500/30 bg-rose-500/[0.06] p-6 sm:p-8 dark:border-rose-500/25 dark:bg-rose-500/[0.08]"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-sm">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-rose-700 dark:text-rose-400">
                Umuburo ukomeye — Amategeko
              </p>
              <h2
                id="legal-warning-heading"
                className="mt-1 text-xl font-black text-rose-950 dark:text-rose-200"
              >
                Raporo z'urwenya, z'ububeshyi cyangwa zo guharabika zishyikirizwa inzego z'amategeko
              </h2>
              <p className="mt-2.5 text-sm leading-7 text-rose-900/90 dark:text-rose-100/80">
                Uburyo bwo gutanga raporo bwagenewe gukemura ibibazo nyabyo
                by'uburiganya, ibicuruzwa bifite ikibazo, cyangwa kurenga ku
                mabwiriza. Umuntu wese uzatanga raporo y'urwenya, y'uburyarya,
                cyangwa igamije gusebanya no guhohotera undi, amakuru ajyanye
                n'iyo raporo ashobora guhagarika konti ye kandi{" "}
                <strong className="font-black">
                  agashyikirizwa inzego zibishinzwe z'amategeko mu Rwanda
                </strong>{" "}
                hakurikijwe amategeko abigenga.
              </p>
            </div>
          </div>
        </section>

        {/* Things Users Can Care On */}
        <section
          aria-labelledby="care-heading"
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#3B708B] dark:text-[#7BB2C7]">
            Ibyo ukwiriye kwitaho
          </p>
          <h2
            id="care-heading"
            className="mt-2 text-2xl font-black tracking-tight sm:text-3xl"
          >
            Ibyo ukwiye kwitaho igihe ugura, ugurisha cyangwa ukodesha
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {carePoints.map((pt) => (
              <div
                key={pt.title}
                className="rounded-2xl border border-slate-200 bg-[#f7faff] p-5 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {pt.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Messaging Across Platforms + Direct Message Logic from ListingDetails */}
        <section
          aria-labelledby="message-us-heading"
          className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#C45A1F] dark:text-[#E8956B]">
              Imbuga nkoranyambaga & Itumanaho
            </p>
            <h2
              id="message-us-heading"
              className="mt-2 text-2xl font-black tracking-tight sm:text-3xl"
            >
              Uko watwandikira ku mbuga zitandukanye
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
              Ushobora kutwandikira unyuze kuri konti zacu zemewe z'imbuga
              nkoranyambaga cyangwa kuri imeyili z'ubufasha:
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {socialChannels.map((ch) => (
                <a
                  key={ch.name}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-slate-200 bg-[#f7faff] p-4 transition hover:border-[#C45A1F] dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-[#E8956B]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-black text-slate-900 group-hover:text-[#C45A1F] dark:text-white dark:group-hover:text-[#E8956B]">
                      {ch.name}
                    </span>
                    <span className="text-xs font-bold text-[#C45A1F] dark:text-[#E8956B]">
                      →
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#3B708B] dark:text-[#7BB2C7]">
                    {ch.handle}
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600 dark:text-slate-400">
                    {ch.note}
                  </p>
                </a>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span>
                Amakuru bwite / Cookies:{" "}
                <a
                  href="mailto:privacy@kugurisha.com"
                  className="font-bold text-[#C45A1F] underline dark:text-[#E8956B]"
                >
                  privacy@kugurisha.com
                </a>
              </span>
              <span>
                Amategeko:{" "}
                <a
                  href="mailto:legal@kugurisha.com"
                  className="font-bold text-[#C45A1F] underline dark:text-[#E8956B]"
                >
                  legal@kugurisha.com
                </a>
              </span>
            </div>
          </div>

          {/* Direct Message Form using ListingDetails auth + conversation/notice logic */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#3B708B] dark:text-[#7BB2C7]">
              Ubutumwa buziguye
            </p>
            <h3 className="mt-2 text-xl font-black">
              Twandikire ubutumwa kuri uru rubuga
            </h3>
            <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400">
              {userId
                ? "Ubutumwa bwawe buhita bujyana n'ikiganiro cyawe mu Butumwa."
                : "Niba utarinjira muri konti, urahita woherezwa kuri paji yo kwinjira."}
            </p>

            {notice && (
              <div
                className={`mt-4 flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-xs font-bold ${
                  notice.type === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-300"
                }`}
              >
                <span>{notice.text}</span>
                <button
                  type="button"
                  onClick={() => setNotice(null)}
                  className="rounded-full px-2 py-0.5 text-[10px] font-extrabold opacity-80 hover:opacity-100"
                >
                  Funga
                </button>
              </div>
            )}

            <form onSubmit={handleSendSupportMessage} className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="help-subject"
                  className="block text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Umutwe w'ubutumwa (si ngombwa)
                </label>
                <input
                  id="help-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Urugero: Ikibazo cy'itangazo cyangwa konti"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none focus:border-[#FF5D00] dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="help-message"
                  className="block text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Ubutumwa bwawe
                </label>
                <textarea
                  id="help-message"
                  rows={4}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Andika uko twagufasha..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-900 outline-none focus:border-[#FF5D00] dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="inline-flex h-10 w-full items-center justify-center rounded-full bg-[#FF5D00] px-5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#e05200] disabled:opacity-50"
              >
                {sending ? "Kohereza..." : "Ohereza ubutumwa"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  )
}