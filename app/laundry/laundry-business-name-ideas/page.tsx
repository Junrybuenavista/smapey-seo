import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"
import { NAME_COUNT } from "./names"

const PATH = "/laundry/laundry-business-name-ideas"
const TITLE = `Laundry Business Name Ideas: ${NAME_COUNT} Catchy and Filipino Names | Smapey`
const DESCRIPTION = `${NAME_COUNT} laundry shop name ideas: catchy, unique, Filipino and Taglish, self-service, dry cleaning and pickup names, plus taglines and a DTI name check.`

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
