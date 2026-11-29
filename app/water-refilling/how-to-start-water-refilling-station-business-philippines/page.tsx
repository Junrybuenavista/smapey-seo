import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"

const PATH = "/water-refilling/how-to-start-water-refilling-station-business-philippines"
const TITLE = "How to Start a Water Refilling Station in the Philippines | Smapey"
const DESCRIPTION = "How to start a water refilling station in the Philippines, step by step: capital, DOH and LGU permits, equipment, location, pricing and software to run it."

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
