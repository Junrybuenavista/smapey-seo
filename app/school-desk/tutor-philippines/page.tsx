import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"

const PATH = "/school-desk/tutor-philippines"
const TITLE = "Tutor in the Philippines: How to Start a Tutoring Business | Smapey"
const DESCRIPTION = "How to become a tutor in the Philippines: find students, set your rates, run sessions and get paid, plus free software to track students, tuition and schedules."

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
