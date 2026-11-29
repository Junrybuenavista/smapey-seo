"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import Footer from "@/components/Footer"
import InternalLinks from "@/components/InternalLinks"
import {
  Animate, ArticleHero, AH2, AP, Bullets, FAQList, Cite,
} from "@/components/article/ArticleKit"
import { NAME_GROUPS, NAME_COUNT, TAGLINES, COUNTER_SIGNS } from "./names"
import { FAQS } from "./faqs"

const INK = "#161616"
const BLUE = "#2f6bff"
const AMBER = "#ff9e2c"
const CREAM = "#fbf7f0"
const MUTED = "#8a857e"
const display = { fontFamily: "'Hanken Grotesk', system-ui, sans-serif" }
const REGISTER_URL = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/register?product=STORE&plan=FREE`

const TIPS_PATH = "/blog/sari-sari-store-philippines-tips-for-successful-management"
const FOOD_NAMES_PATH = "/restaurant/food-business-name-ideas"

/** Same bar as the other store pages, so the cluster reads as one site. */
function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [
    { href: "/store#features", label: "Features" },
    { href: "/store#pricing", label: "Pricing" },
    { href: "/store#faq", label: "FAQ" },
    { href: "/store/guide", label: "Guide" },
  ]
  return (
    <nav className="sticky top-0 z-40" style={{ background: CREAM, borderBottom: `2px solid ${INK}`, fontFamily: display.fontFamily }}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/store" className="flex items-center gap-2.5">
          <img src="/logo.png" alt="Smapey" className="w-8 h-8 rounded-lg object-cover" />
          <span className="font-extrabold tracking-tight" style={{ color: INK }}>Smapey Store</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (<a key={l.label} href={l.href} className="text-sm font-semibold hover:opacity-60 transition-opacity" style={{ color: INK }}>{l.label}</a>))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <a href={`${process.env.NEXT_PUBLIC_FRONTEND_URL}/login`} className="text-sm font-semibold hover:opacity-60 transition-opacity px-2 py-2" style={{ color: INK }}>Sign in</a>
          <a href={REGISTER_URL} className="text-sm font-bold px-5 py-2.5 rounded-full border-2 transition-transform hover:-translate-y-0.5" style={{ ...display, background: AMBER, color: INK, borderColor: INK, boxShadow: `3px 3px 0 ${INK}` }}>Get started</a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden" style={{ color: INK }} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
      </div>
      {open && (
        <div className="md:hidden px-6 py-4 flex flex-col gap-4" style={{ background: CREAM, borderTop: `2px solid ${INK}` }}>
          {links.map((l) => (<a key={l.label} href={l.href} className="text-sm font-semibold" style={{ color: INK }}>{l.label}</a>))}
          <a href={REGISTER_URL} className="text-sm font-bold px-4 py-2.5 rounded-full border-2 text-center" style={{ ...display, background: AMBER, color: INK, borderColor: INK }}>Get started</a>
        </div>
      )}
    </nav>
  )
}

function LineList({ lines }: { lines: { line: string; note?: string }[] }) {
  return (
    <ul className="my-5 space-y-2.5">
      {lines.map((t) => (
        <li key={t.line} className="rounded-[14px] px-4 py-3" style={{ background: CREAM }}>
          <span className="font-extrabold" style={{ color: INK }}>&ldquo;{t.line}&rdquo;</span>
          {t.note && <span className="text-xs ml-2" style={{ color: MUTED }}>{t.note}</span>}
        </li>
      ))}
    </ul>
  )
}

export default function Content() {
  return (
    <main className="bg-white">
      <Navbar />

      <ArticleHero
        badge="Philippines · Names · Signs"
        title={<>Sari-sari store name ideas</>}
        intro={`${NAME_COUNT} name ideas for a sari-sari store — after your family, in Filipino and Taglish, funny, lucky, mini mart, after your street, or after the load and ice you sell — with every Filipino word explained, plus lines for your tarpaulin and how to check a name is free.`}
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
              <li><a href="#tarpaulin" className="text-sm font-semibold hover:opacity-60" style={{ color: INK }}>Tarpaulin lines</a></li>
              <li><a href="#signs" className="text-sm font-semibold hover:opacity-60" style={{ color: INK }}>Counter signs</a></li>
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
            <><strong>A title + your name + Store.</strong> Aling, Mang, Ate, Kuya, Lola or Tita in front of your name. It is how the street already talks about you.</>,
            <><strong>Your family + Store.</strong> Magkapatid, Mag-anak, Tatlong Anak, or your children&apos;s initials. A family store sounds like one.</>,
            <><strong>A blessing + your street.</strong> Biyaya sa Kanto, Pagpapala sa Looban. The blessing is popular; the street makes it yours.</>,
            <><strong>What you sell + Store.</strong> Load at Yelo, Bigasan at Sari-Sari. If people come for one thing first, lead with it.</>,
          ]} />

          <section id="tarpaulin" className="scroll-mt-24">
            <AH2>What to put on your sari-sari store tarpaulin</AH2>
            <AP>
              The name goes biggest. Under it, in short words, what people come for — Load, Yelo, Bigas, Softdrinks — then
              how they can pay and when you are open. Anything a passer-by cannot read from across the street can go.
              These lines fit under the name:
            </AP>
            <LineList lines={TAGLINES} />
          </section>

          <section id="signs" className="scroll-mt-24">
            <AH2>Signs for the counter</AH2>
            <AP>
              The small signs taped to the grille are half of a sari-sari&apos;s personality. Every customer has read at
              least one of these:
            </AP>
            <LineList lines={COUNTER_SIGNS} />
          </section>

          <AH2>How to pick the right one</AH2>
          <Bullets items={[
            <><strong>Keep Store, Sari-Sari or Mini Mart in it.</strong> New residents look for a store on Facebook and Google Maps, and that word is what they type.</>,
            <><strong>Say it the way a kid would.</strong> &ldquo;Pabili po kay Aling Puring&rdquo; is how the name will actually be used. If it is awkward to say, it will get a nickname you did not choose.</>,
            <><strong>Keep it short enough for the board.</strong> Most sari-sari signs are a small board or tarpaulin over the window. A long name gets printed small and nobody reads it.</>,
            <><strong>Make a popular name yours.</strong> God&apos;s Grace and Blessed Store are probably already on your city&apos;s list. Add your family name or street.</>,
            <><strong>Leave room to grow.</strong> If you might add rice, water or a mini mart counter later, avoid a name that pins you to one product.</>,
            <><strong>Leave brand names out.</strong> A soft drink&apos;s, a milk&apos;s or an e-wallet&apos;s name belongs to that brand. Don&apos;t put it in the name you register.</>,
          ]} />

          <section id="check" className="scroll-mt-24">
            <AH2>Check the name is free before you print anything</AH2>
            <AP>
              Generic names get taken, including some on this page. Before you order a tarpaulin or paint a board, check
              three places:
            </AP>
            <Bullets items={[
              <><strong>The DTI&apos;s Business Name Registration System</strong> at <a href="https://bnrs.dti.gov.ph" target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: INK }}>bnrs.dti.gov.ph</a> has a name availability check. As a sole proprietor you register your business name there; a partnership or corporation registers with the SEC instead.</>,
              <><strong>IPOPHL&apos;s trademark database</strong> at <a href="https://www.ipophil.gov.ph" target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: INK }}>ipophil.gov.ph</a>, for marks already registered or pending. WIPO&apos;s <a href="https://branddb.wipo.int" target="_blank" rel="noopener noreferrer" className="font-bold underline" style={{ color: INK }}>Global Brand Database</a> searches it too.</>,
              <><strong>Facebook and Google Maps</strong>, for stores near you already using the name. Most sari-sari stores never register at all, and this is the check that catches them.</>,
            ]} />
            <Cite>
              Business name registration for a sole proprietor is handled by the Department of Trade and Industry
              through bnrs.dti.gov.ph; trademark searches are through the Intellectual Property Office of the
              Philippines at ipophil.gov.ph. Confirm current requirements with each agency before registering.
            </Cite>
            <AP>
              The name you register then goes on your barangay clearance and Mayor&apos;s Permit, so settle it first. For
              stocking, pricing and suppliers once you open, see our{" "}
              <a href={TIPS_PATH} className="font-bold underline" style={{ color: INK }}>tips for running a sari-sari store</a>.
              If you are opening a carinderia or food cart instead, see our{" "}
              <a href={FOOD_NAMES_PATH} className="font-bold underline" style={{ color: INK }}>food business name ideas</a>.
            </AP>
          </section>

          <div className="my-10 rounded-[22px] border-2 p-7 text-center" style={{ borderColor: INK, background: CREAM, boxShadow: `6px 6px 0 ${AMBER}` }}>
            <h3 className="text-xl font-extrabold mb-2" style={{ color: INK }}>Got a name? Keep the utang list honest</h3>
            <p className="text-sm mb-5" style={{ color: "#54514c" }}>
              Smapey Store Manager rings up sales with a tap, warns you before a product runs out, and records every
              utang and payment against the customer, so you always know who owes what. Free plan, no credit card.
            </p>
            <Link href={REGISTER_URL} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm border-2 transition-transform hover:-translate-y-0.5" style={{ background: AMBER, color: INK, borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}>
              Set up your store free
            </Link>
          </div>

          <AH2>Frequently asked questions</AH2>
          <FAQList faqs={FAQS} />
        </Animate>
      </article>

      <InternalLinks cluster="store" currentPath="/store/sari-sari-store-name-ideas" />
      <Footer />
    </main>
  )
}
