import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"
import { NAME_COUNT } from "./names"

const PATH = "/store/sari-sari-store-name-ideas"
const TITLE = `Sari-Sari Store Name Ideas: ${NAME_COUNT} Funny and Unique Names | Smapey`
const DESCRIPTION = `${NAME_COUNT} sari-sari store name ideas: family, Filipino, funny, lucky, mini mart and barangay names, plus tarpaulin lines, counter signs and a DTI check.`

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
})

export default function Page() {
  return (
    <>
      <JsonLd schema={[faqSchema(FAQS), breadcrumbSchema(PATH)]} />
      <Content />
    </>
  )
}
