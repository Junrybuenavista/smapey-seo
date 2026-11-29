import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"

const PATH = "/invoice/sales-invoice-philippines"
const TITLE = "Sales Invoice Philippines: Sample & What BIR Requires | Smapey"
const DESCRIPTION = "A filled-in sales invoice sample, what the BIR requires on it, and how to compute 12% VAT. Cash, charge and billing invoices are all the same document."

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
})

export default function Page() {
  return (
    <>
      <JsonLd
        schema={[
          faqSchema(FAQS),
          breadcrumbSchema(PATH),
        ]}
      />
      <Content />
    </>
  )
}
