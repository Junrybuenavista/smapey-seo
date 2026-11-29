import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"

const PATH = "/laundry/how-to-start-a-laundry-business-philippines"
const TITLE = "How to Start a Laundry Business in the Philippines (2026) | Smapey"
const DESCRIPTION = "How to start a laundry business in the Philippines: three business models and their costs, capital, permits, sanitation rules, machine sizing, monthly numbers."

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
