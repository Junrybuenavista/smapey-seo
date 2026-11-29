import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"

const PATH = "/water-refilling/business-plan-for-water-refilling-station-philippines"
const TITLE = "Water Refilling Station Business Plan Philippines (Sample) | Smapey"
const DESCRIPTION = "A sample water refilling station business plan for the Philippines: summary, market, pricing, startup costs, operations, marketing and financials. Free outline."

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
