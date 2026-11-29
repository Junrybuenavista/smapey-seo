"use client"

import Link from "next/link"
import Footer from "@/components/Footer"
import InternalLinks from "@/components/InternalLinks"
import {
  Animate, ArticleHero, AH2, AP, Bullets, DataTable, FAQList, Cite, Caution,
} from "@/components/article/ArticleKit"
import SampleInvoice from "./SampleInvoice"
import { FAQS } from "./faqs"

const INK = "#161616"
const BLUE = "#2f6bff"
const AMBER = "#ff9e2c"
const REGISTER_URL = `${process.env.NEXT_PUBLIC_FRONTEND_URL}/register?product=INVOICE&plan=FREE`

function SpokeLink({ href, title, blurb }: { href: string; title: string; blurb: string }) {
  return (
    <Link href={href} className="block rounded-[16px] border-2 bg-white p-5 transition-transform hover:-translate-y-0.5" style={{ borderColor: INK, boxShadow: `5px 5px 0 ${BLUE}` }}>
      <p className="font-extrabold text-sm mb-1" style={{ color: INK }}>{title} →</p>
      <p className="text-sm leading-relaxed" style={{ color: "#54514c" }}>{blurb}</p>
    </Link>
  )
}

/**
 * The sales invoice pillar, and since 29 Nov 2026 the sample too.
 *
 * The sample used to be its own page. Google filed it as a duplicate of this
 * one twice - first at /invoice/sales-invoice-sample-philippines, then again
 * at the fresh /invoice/sales-invoice-sample URL - and kept showing this page
 * for "sales invoice sample philippines" instead. When a fresh URL gets the
 * same verdict, Google is saying the two pages answer one question, so the
 * sample, its walkthrough and its common mistakes now live here, and both old
 * URLs redirect to this page.
 */
export default function Content() {
  return (
    <main className="bg-white">
      <ArticleHero
        badge="Philippines · The whole picture"
        title={<>Sales invoice, explained for Philippine businesses</>}
        intro="What a sales invoice is, why the words in front of it — cash, charge, credit, billing — change nothing, a filled-in sample with every element the BIR requires, how to fill one up line by line, and how to compute the VAT."
      />

      <article className="max-w-3xl mx-auto px-6 py-16">
        <Animate>
          <AH2>What a sales invoice is</AH2>
          <AP>
            A sales invoice is the document that records a sale. Since 2024 it is also the{" "}
            <strong>primary evidence of that sale for tax purposes</strong> — for goods and for services alike. It
            names the seller and the buyer, describes what was sold, shows the amounts with VAT separated out where it
            applies, and carries a sequential number and a date.
          </AP>
          <AP>
            Two people need it. Your customer needs it to claim input VAT. You need it as the record that the sale
            happened at all.
          </AP>

          <AH2>Cash, charge, credit, billing, service — why none of it changes anything</AH2>
          <AP>
            This is the question that sends most people looking, and the answer is simpler than the search results
            suggest. <strong>The word in front describes the transaction, not a different legal document.</strong>
          </AP>
          <DataTable
            head={["What it is called", "What the name is telling you"]}
            rows={[
              ["Cash invoice", <span className="font-medium text-left block">Paid on the spot</span>],
              ["Charge invoice", <span className="font-medium text-left block">Goods or services delivered now, paid later</span>],
              ["Credit invoice", <span className="font-medium text-left block">The same thing, different house style</span>],
              ["Billing invoice", <span className="font-medium text-left block">Usually issued as work progresses or on a cycle</span>],
              ["Service invoice", <span className="font-medium text-left block">The sale was a service rather than goods</span>],
              ["Sales invoice", <span className="font-medium text-left block">The general term for all of the above</span>],
            ]}
          />
          <AP>
            RR 7-2024 is explicit about this. Changing a document&apos;s heading to Invoice, Cash Invoice, Charge
            Invoice, Credit Invoice, Billing Invoice &ldquo;or any name describing the transaction&rdquo; is treated as
            a <strong>minor change that does not require notifying your Revenue District Office</strong>. If the
            regulation considers the wording minor, so should you. What matters is the contents, not the heading.
          </AP>

          <AH2>Valid invoice, or supplementary document?</AH2>
          <AP>
            That is the distinction worth internalising, because it decides whether your customer can claim input VAT.
            An invoice is valid when it carries the contents RR 7-2024 requires:
          </AP>
          <Bullets items={[
            <>The <strong>VAT-registered</strong> statement, with your <strong>TIN and branch code</strong>.</>,
            <>The <strong>total amount payable</strong>, with <strong>VAT shown separately</strong> from the net.</>,
            <>The <strong>date</strong>, the <strong>quantity</strong> and the <strong>unit cost</strong>.</>,
            <>A <strong>description of the goods</strong> or the <strong>nature of the service</strong>.</>,
            <>For sales of <strong>₱1,000 or more to a VAT-registered buyer</strong>, the buyer&apos;s <strong>name, address and TIN</strong>.</>,
          ]} />
          <AP>
            Miss those and what you have issued is a <strong>supplementary document</strong>, whatever the heading says
            — and a supplementary document cannot support an input VAT claim. A manual or looseleaf official receipt
            issued without a stamped &ldquo;Invoice&rdquo; falls squarely in that category.
          </AP>

          <div id="sample" className="scroll-mt-24">
            <AH2>A sales invoice sample</AH2>
          </div>
          <AP>
            This is a complete VAT sales invoice for a hardware supplier selling to a construction company. Every
            element required by RR 7-2024 is on it. Work through it once and the rest of this page will make sense.
          </AP>

          <SampleInvoice />

          <AP>
            Nothing on that invoice is decorative. Each block is there because a regulation asks for it or because your
            customer&apos;s accountant will:
          </AP>
          <DataTable
            head={["On the invoice", "Why it has to be there"]}
            rows={[
              ["Business name and address", <span className="font-medium text-left block">Identifies who made the sale</span>],
              ["VAT-REGISTERED, TIN and branch code", <span className="font-medium text-left block">Required wording — it tells the buyer this invoice can support an input VAT claim</span>],
              ["Invoice number", <span className="font-medium text-left block">Must run in sequence with no gaps you cannot explain</span>],
              ["Date of transaction", <span className="font-medium text-left block">Fixes the period the sale belongs to</span>],
              ["Buyer name, address, TIN", <span className="font-medium text-left block">Required for sales of ₱1,000 or more to a VAT-registered buyer</span>],
              ["Quantity, description, unit cost", <span className="font-medium text-left block">Required detail — a lump-sum line is not enough</span>],
              ["VAT shown on its own line", <span className="font-medium text-left block">The regulation requires VAT separated from the net, not folded into one figure</span>],
            ]}
          />

          <AH2>How to fill up a sales invoice, line by line</AH2>
          <AP>
            Your own details at the top are normally pre-printed by the accredited printer. What you complete at the
            counter is everything below them.
          </AP>
          <Bullets items={[
            <><strong>Date and invoice number.</strong> The number is usually pre-printed and sequential. Never skip one, and never reuse one — a gap is the first thing an examiner asks about.</>,
            <><strong>Buyer&apos;s details.</strong> Name, address and TIN when the sale is ₱1,000 or more to a VAT-registered buyer. Ask at the counter; chasing it afterwards means re-issuing.</>,
            <><strong>One line per item.</strong> Quantity, a description someone else would recognise, and the unit cost. Multiply out to the amount.</>,
            <><strong>Total the lines.</strong> In the sample, ₱5,700.00 + ₱2,480.00 + ₱4,600.00 gives VATable sales of <strong>₱12,780.00</strong>.</>,
            <><strong>Compute VAT at 12%.</strong> 12% of ₱12,780.00 is <strong>₱1,533.60</strong>, written on its own line.</>,
            <><strong>Add the two.</strong> ₱12,780.00 + ₱1,533.60 = <strong>₱14,313.60</strong> as the amount due.</>,
          ]} />

          <AH2>VAT, and how to compute it</AH2>
          <AP>
            VAT is <strong>12% of the net selling price</strong>, and the regulation wants it visible on its own line
            rather than folded into a single figure. The sample above, worked forwards:
          </AP>
          <DataTable
            head={["Working forwards, from net prices", "Amount"]}
            rows={[
              ["Line items, totalled (VATable sales)", "₱12,780.00"],
              ["VAT at 12%", "₱1,533.60"],
              ["Total amount due", "₱14,313.60"],
            ]}
            note="If your prices are quoted VAT-inclusive, work backwards instead: divide the gross by 1.12 to get the net, and the difference is the VAT."
          />

          <AH2>If you are not VAT-registered</AH2>
          <AP>
            The same document, minus the tax. A non-VAT invoice shows one total with no VAT line, and it must not
            describe you as VAT-registered. The sample above would become a single amount due of ₱12,780.00 with the
            VAT-REGISTERED wording and the VAT row removed.
          </AP>
          <AP>
            Getting that wrong is expensive: a non-VAT taxpayer who issues a VAT invoice becomes liable for the VAT on
            that transaction under Section 106 or 108 of the Tax Code, on top of any percentage tax already owed, plus
            a <strong>50 percent surcharge</strong>. It usually happens by reusing a template from a business that was
            registered differently.
          </AP>

          <AH2>When you have to issue one</AH2>
          <DataTable
            head={["If you are…", "You must issue an invoice"]}
            rows={[
              ["VAT-registered", "For every sale, regardless of amount"],
              ["Not VAT-registered", "For sales of ₱500 or more"],
              ["Either, and the buyer asks", "Always, whatever the amount"],
            ]}
          />

          <AH2>The four mistakes that come up most</AH2>
          <Bullets items={[
            <><strong>VAT folded into the total.</strong> One figure with &ldquo;VAT inclusive&rdquo; beside it does not satisfy a requirement to show the VAT separately.</>,
            <><strong>Gaps in the numbering.</strong> Spoiled invoices get cancelled and retained, not thrown away, so the sequence stays whole.</>,
            <><strong>Buyer&apos;s TIN left blank</strong> on a sale where it was required, which is what forces a re-issue later.</>,
            <><strong>A non-VAT business using VAT wording,</strong> the one on this list with a surcharge attached.</>,
          ]} />
          <AP>
            One more that is not a formatting error: still issuing an <strong>official receipt</strong> as the primary
            document for a service. That changed in 2024 — the invoice covers services now, and the official receipt no
            longer supports your customer&apos;s input VAT claim.
          </AP>

          <AH2>Where to go from here</AH2>
          <AP>
            Two questions come up straight after this one, and each has its own page:
          </AP>
          <div className="grid sm:grid-cols-2 gap-4 my-6">
            <SpokeLink
              href="/invoice/sales-invoice-vs-official-receipt-philippines"
              title="Sales invoice vs official receipt"
              blurb="What the Ease of Paying Taxes Act changed in 2024, what the official receipt is still good for, and the mistake with a surcharge attached."
            />
            <SpokeLink
              href="/invoice/official-receipt-philippines"
              title="Official receipt"
              blurb="What an official receipt is for after RR 7-2024, a correct sample, and the input-tax statement it must carry."
            />
          </div>

          <Caution>
            <strong>This is general information, not tax advice.</strong> The sample is illustrative — the businesses are
            invented and the TINs are placeholders. BIR rules change and how they apply depends on your registration
            type and your Revenue District Office. This page reflects the issuances cited below as of August 2026.
            Confirm with the BIR or your accountant before you commission printed invoices, reconfigure a POS or
            e-invoicing system, or file anything.
          </Caution>

          <Cite>
            Sources: Republic Act No. 11976 (Ease of Paying Taxes Act); BIR Revenue Regulations No. 7-2024, effective
            27 April 2024, including Section 3(B) on the required contents of an invoice and its treatment of document
            renaming as a minor change; Revenue Regulations No. 11-2024 on transitional provisions and the conversion
            of Billing Statements; Revenue Memorandum Circular No. 77-2024. Summarised from published Philippine
            tax-practitioner guidance rather than read from the issuances directly, so treat the regulation numbers as
            the thing to look up.
          </Cite>

          <AH2>Issuing them without the arithmetic</AH2>
          <AP>
            Nothing above is difficult. It is just relentless: the same required fields, the VAT computed and shown
            separately, and a number that increments without gaps, on every document, on the busiest day of the month.
            That is the part worth handing to software.
          </AP>
          <AP>
            Smapey Invoice does that. It does not register your business, secure your Authority to Print, or accredit a
            system with your RDO — those stay yours, and they come first.
          </AP>

          <div className="my-10 rounded-[22px] border-2 p-7 text-center" style={{ borderColor: INK, background: "#fbf7f0", boxShadow: `6px 6px 0 ${AMBER}` }}>
            <h3 className="text-xl font-extrabold mb-2" style={{ color: INK }}>Every invoice, the same every time</h3>
            <p className="text-sm mb-5" style={{ color: "#54514c" }}>Free plan, no credit card. Set your business details once and stop re-typing them.</p>
            <Link href={REGISTER_URL} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm border-2 transition-transform hover:-translate-y-0.5" style={{ background: AMBER, color: INK, borderColor: INK, boxShadow: `4px 4px 0 ${INK}` }}>
              Start free
            </Link>
          </div>

          <AH2>Frequently asked questions</AH2>
          <FAQList faqs={FAQS} />
        </Animate>
      </article>

      <InternalLinks
        cluster="invoice"
        currentPath="/invoice/sales-invoice-philippines"
        limit={6}
      />
      <Footer />
    </main>
  )
}
