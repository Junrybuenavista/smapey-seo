import JsonLd from "@/components/JsonLd"
import { buildMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo"
import Content from "./Content"
import { FAQS } from "./faqs"
import { NAME_COUNT } from "./names"

const PATH = "/restaurant/food-business-name-ideas"
const TITLE = `Food Business Name Ideas: ${NAME_COUNT} Catchy and Filipino Names | Smapey`
const DESCRIPTION = `${NAME_COUNT} food business name ideas for the Philippines: carinderia, silog, street food cart, bakery, milk tea and bigasan names, plus taglines and a DTI name check.`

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
