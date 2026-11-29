import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"
import { NAME_COUNT } from "./names"

const PATH = "/catering/catering-business-name-ideas"
const TITLE = `Catering Business Name Ideas: ${NAME_COUNT} Catchy and Filipino Names | Smapey`
const DESCRIPTION = `${NAME_COUNT} catering business name ideas for the Philippines: elegant, Filipino, party, bilao and packed meal names, plus package names, taglines and a DTI check.`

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
