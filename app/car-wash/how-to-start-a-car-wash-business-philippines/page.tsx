import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"

const PATH = "/car-wash/how-to-start-a-car-wash-business-philippines"
const TITLE = "How to Start a Car Wash Business in the Philippines (2026) | Smapey"
const DESCRIPTION = "How to start a car wash in the Philippines: capital to rent or build, permits including the DENR discharge permit, equipment, water use, crew pay and pricing."

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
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
