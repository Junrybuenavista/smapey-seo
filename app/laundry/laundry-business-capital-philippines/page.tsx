import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"

const PATH = "/laundry/laundry-business-capital-philippines"
const TITLE = "Laundry Business Capital in the Philippines: What You Need | Smapey"
const DESCRIPTION = "How much capital a laundry business needs in the Philippines: startup vs working capital, runway, capital by business model, costs plans miss, and permit fees."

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
