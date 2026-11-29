import JsonLd from "@/components/JsonLd"
import { buildMetadata, breadcrumbSchema } from "@/lib/seo"
import BlogSubmitContent from "./BlogSubmitContent"

const PATH = "/blog/submit"
const TITLE = "Submit a Blog Post | Smapey Community Blog"
const DESCRIPTION = "Share your small business story, tips, or insights with the Smapey community. Anyone can submit, posts go live after review."

// A form, not an article: it has been out of the sitemap all along, but with
// no noindex Google still crawled it and filed it under "Duplicate without
// user-selected canonical" (Search Console, Nov 2026). Nobody searches for it;
// writers reach it from the blog itself.
export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  noIndex: true,
})

export default function Page() {
  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema(PATH),
        ]}
      />
      <BlogSubmitContent />
    </>
  )
}
