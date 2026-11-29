"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import Footer from "@/components/Footer"
import InternalLinks from "@/components/InternalLinks"
import {
  Animate, ArticleHero, AH2, AP, Bullets, FAQList, Cite,
} from "@/components/article/ArticleKit"
import { NAME_GROUPS, NAME_COUNT, PACKAGE_SETS, TAGLINES } from "./names"
import { FAQS } from "./faqs"

const INK = "#161616"
const BLUE = "#2f6bff"
const AMBER = "#ff9e2c"
const CREAM = "#fbf7f0"
const MUTED = "#8a857e"
const display = { fontFamily: "'Hanken Grotesk', system-ui, sans-serif" }
const REGISTER_URL = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/register?product=CATERING&plan=FREE`

const START_PATH = "/catering/how-to-start-a-catering-business-in-the-philippines"
const FOOD_NAMES_PATH = "/restaurant/food-business-name-ideas"
const FOOD_COST_PATH = "/restaurant/how-to-calculate-food-cost"

/** Same bar as the other catering pages, so the cluster reads as one site. */
function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [
    { href: "/catering#features", label: "Features" },
    { href: "/catering#pricing", label: "Pricing" },
    { href: "/catering#faq", label: "FAQ" },
    { href: "/catering/guide", label: "Guide" },
  ]
  return (
    <nav className="sticky top-0 z-40" style={{ background: CREAM, borderBottom: `2px solid ${INK}`, fontFamily: display.fontFamily }}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/catering" className="flex items-center gap-2.5">
          <img src="/logo.png" alt="Smapey" className="w-8 h-8 rounded-lg object-cover" />
          <span className="font-extrabold tracking-tight" style={{ color: INK }}>Smapey Catering</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (<a key={l.label} href={l.href} className="text-sm font-semibold hover:opacity-60 transition-opacity" style={{ color: INK }}>{l.label}</a>))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <a href={`${process.env.NEXT_PUBLIC_FRONTEND_URL}/login`} className="text-sm font-semibold hover:opacity-60 transition-opacity px-2 py-2" style={{ color: INK }}>Sign in</a>
          <a href={REGISTER_URL} className="text-sm font-bold px-5 py-2.5 rounded-full border-2 transition-transform hover:-translate-y-0.5" style={{ ...display, background: AMBER, color: INK, borderColor: INK, boxShadow: `3px 3px 0 ${INK}` }}>Try free</a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden" style={{ color: INK }} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
      </div>
      {open && (
        <div className="md:hidden px-6 py-4 flex flex-col gap-4" style={{ background: CREAM, borderTop: `2px solid ${INK}` }}>
          {links.map((l) => (<a key={l.label} href={l.href} className="text-sm font-semibold" style={{ color: INK }}>{l.label}</a>))}
          <a href={REGISTER_URL} className="text-sm font-bold px-4 py-2.5 rounded-full border-2 text-center" style={{ ...display, background: AMBER, color: INK, borderColor: INK }}>Try free</a>
        </div>
      )}
    </nav>
  )
}

export default function Content() {
  return (
    <main className="bg-white">
      <Navbar />

      <ArticleHero
        badge="Philippines · Names · Packages"
        title={<>Catering business name ideas</>}
        intro={`${NAME_COUNT} name ideas for a Philippine catering business — weddings and debuts, family handaan, party trays and bilao, office packed meals, or the lechon people book you for — with every Filipino word explained, plus package names, taglines, and how to check a name is free before you print anything.`}
      />

      <article className="max-w-3xl mx-auto px-6 py-16">
        <Animate>
          <nav className="rounded-[22px] border-2 p-6 mb-4" style={{ borderColor: INK, background: CREAM }} aria-label="Name groups">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: BLUE }}>Jump to</p>
            <ol className="grid sm:grid-cols-2 gap-y-2 gap-x-6">
              {NAME_GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="text-sm font-semibold hover:opacity-60 transition-opacity" style={{ color: INK }}>
                    {g.title} <span style={{ color: MUTED }}>({g.names.length})</span>
                  </a>
                </li>
              ))}
              <li><a href="#packages" className="text-sm font-semibold hover:opacity-60" style={{ color: INK }}>Package names</a></li>
              <li><a href="#taglines" className="text-sm font-semibold hover:opacity-60" style={{ color: INK }}>Taglines</a></li>
              <li><a href="#check" className="text-sm font-semibold hover:opacity-60" style={{ color: INK }}>Checking a name is free</a></li>
            </ol>
          </nav>

          {NAME_GROUPS.map((g) => (
            <section key={g.id} id={g.id} className="scroll-mt-24">
              <AH2>{g.heading}</AH2>
              <AP>{g.intro}</AP>
              <ul className="grid sm:grid-cols-2 gap-2.5 my-5">
                {g.names.map((n) => (
                  <li key={n.name} className="rounded-[14px] border-2 bg-white px-4 py-3" style={{ borderColor: INK }}>
                    <span className="block font-extrabold" style={{ color: INK }}>{n.name}</span>
                    {n.note && <span className="block text-xs mt-0.5" style={{ color: MUTED }}>{n.note}</span>}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <AH2>Make your own: four formulas</AH2>
          <Bullets items={[
            <><strong>A person + Catering.</strong> Handaan ni Lola Remy, Catering ni Tita Baby. Families book a person they trust with their celebration, and your own name is almost never already registered.</>,
            <><strong>A feast word + Catering.</strong> Handaan, Salu-Salo, Piging or Pistahan. It says Filipino celebration in one word, and it reads well on a menu card.</>,
            <><strong>Your specialty + Catering.</strong> Lechon, Kapampangan, Bilao. If one dish or one province is why people call you, lead with it.</>,
            <><strong>Your town + Catering or Events.</strong> Clients search for a caterer near the venue, and a place name helps them find you and trust that you deliver there.</>,
          ]} />

          <section id="packages" className="scroll-mt-24">
            <AH2>Catering package names</AH2>
            <AP>
              Catering sells by the package, priced per head, so naming the packages comes straight after naming the
              business. Three tiers is enough for a client to choose from. Name them so the step up is obvious.
            </AP>
            <div className="grid gap-3 my-5">
              {PACKAGE_SETS.map((s) => (
                <div key={s.names.join()} className="rounded-[14px] border-2 bg-white px-4 py-3 flex flex-wrap items-center gap-2" style={{ borderColor: INK }}>
                  {s.names.map((n, i) => (
                    <span key={n} className="inline-flex items-center gap-2">
                      {i > 0 && <span style={{ color: AMBER }} aria-hidden>→</span>}
                      <span className="font-extrabold" style={{ color: INK }}>{n}</span>
                    </span>
                  ))}
                  {s.note && <span className="text-xs w-full sm:w-auto sm:ml-auto" style={{ color: MUTED }}>{s.note}</span>}
                </div>
              ))}
            </div>
            <AP>
              Naming a package is the easy half. Pricing it per head so it still pays after the market run and the
              servers is the half that decides whether the event makes money — our{" "}
              <a href={FOOD_COST_PATH} className="font-bold underline" style={{ color: INK }}>guide to calculating food cost</a>{" "}
              works a real recipe through end to end.
            </AP>
          </section>

          <section id="taglines" className="scroll-mt-24">
            <AH2>Taglines for a catering tarpaulin or menu card</AH2>
            <AP>A tagline sits under your name on the backdrop, the tray sticker or the Facebook cover. Keep it short.</AP>
            <ul className="my-5 space-y-2.5">
              {TAGLINES.map((t) => (
                <li key={t.line} className="rounded-[14px] px-4 py-3" style={{ background: CREAM }}>
                  <span className="font-extrabold" style={{ color: INK }}>&ldquo;{t.line}&rdquo;</span>
                  {t.note && <span className="text-xs ml-2" style={{ color: MUTED }}>{t.note}</span>}
                </li>
              ))}
            </ul>
          </section>

          <AH2>How to pick the right one</AH2>
          <Bullets items={[
            <><strong>Name the catering you actually do.</strong> A wedding caterer and a home kitchen selling bilao need different names. Elegant names lose tray orders; cute names lose weddings.</>,
            <><strong>Keep the format in the name.</strong> Catering, Events, Food Services, Trays or Packed Meals tells a client what you are before they read anything else, and it is the word they type when they search.</>,
            <><strong>Say it over the phone.</strong> Most bookings start with a call or a Messenger chat. If you have to spell the name twice, a client will misspell it when they look for your page.</>,
            <><strong>Picture it small.</strong> The name goes on tray stickers, chafing-dish labels and packed-meal boxes as well as the backdrop. A long name stops being readable there first.</>,
            <><strong>Leave room to grow.</strong> If you start with bilao and plan to cater full events later, avoid a name that only fits trays.</>,
            <><strong>Leave out claims you would have to prove.</strong> Halal, organic, best in town — use them only if you can show the certificate or the award.</>,
          ]} />

          <section id="check" className="scroll-mt-24">
            <AH2>Check the name is free before you print anything</AH2>
            <AP>
              Generic names get taken, including some on this page. Before you order a tarpaulin, tray stickers or
              menu cards, check three places:
            </AP>
            <Bullets items={[
              <><strong>The DTI&apos;s Business Name Registration System</strong> at <a href="https://bnrs.dti.gov.ph" target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: INK }}>bnrs.dti.gov.ph</a> has a name availability check. As a sole proprietor you register your business name there; a partnership or corporation registers with the SEC instead.</>,
              <><strong>IPOPHL&apos;s trademark database</strong> at <a href="https://www.ipophil.gov.ph" target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: INK }}>ipophil.gov.ph</a>, for marks already registered or pending. WIPO&apos;s <a href="https://branddb.wipo.int" target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: INK }}>Global Brand Database</a> searches it too.</>,
              <><strong>Facebook and Google Maps</strong>, for caterers near you already using the name. Plenty of caterers run from a Facebook page without registering anything, and this is the check that catches them.</>,
            ]} />
            <Cite>
              Business name registration for a sole proprietor is handled by the Department of Trade and Industry
              through bnrs.dti.gov.ph; trademark searches are through the Intellectual Property Office of the
              Philippines at ipophil.gov.ph. Confirm current requirements with each agency before registering.
            </Cite>
            <AP>
              The name you register is the one that then goes on your barangay clearance, Mayor&apos;s Permit and
              invoices, so settle it first. The rest of opening — permits, packages, pricing and finding your first
              clients — is in our guide to{" "}
              <a href={START_PATH} className="font-bold underline" style={{ color: INK }}>starting a catering business in the Philippines</a>.
              If you are opening a carinderia or food cart instead, see our{" "}
              <a href={FOOD_NAMES_PATH} className="font-bold underline" style={{ color: INK }}>food business name ideas</a>.
            </AP>
          </section>

          <div className="my-10 rounded-[22px] border-2 p-7 text-center" style={{ borderColor: INK, background: CREAM, boxShadow: `6px 6px 0 ${AMBER}` }}>
            <h3 className="text-xl font-extrabold mb-2" style={{ color: INK }}>Got a name? Start taking bookings</h3>
            <p className="text-sm mb-5" style={{ color: "#54514c" }}>
              Smapey Catering Manager keeps your packages with a price per head, sends quotations your client opens on
              their phone, and tracks every event on one calendar with its reservation fee and balance. Free plan, no card.
            </p>
            <Link href={REGISTER_URL} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm border-2 transition-transform hover:-translate-y-0.5" style={{ background: AMBER, color: INK, borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}>
              Set up your catering business free
            </Link>
          </div>

          <AH2>Frequently asked questions</AH2>
          <FAQList faqs={FAQS} />
        </Animate>
      </article>

      <InternalLinks cluster="catering" currentPath="/catering/catering-business-name-ideas" />
      <Footer />
    </main>
  )
}
