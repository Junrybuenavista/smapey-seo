import { MetadataRoute } from "next"
import fs from "fs"
import path from "path"
import { isRetiredSlug } from "@/lib/blog"

// Fallback: regenerate every 24h in case the on-demand webhook ever misses
export const revalidate = 86400

const baseUrl = "https://smapey.com"
const API = process.env.NEXT_PUBLIC_API_URL

// Static routes to exclude from the sitemap (forms, utility pages)
//
// Drafts also live here: a page still carrying <NeedsFigure> markers is noIndex
// and must stay out of the sitemap, since listing a noindex URL just spends
// crawl budget telling Google to ignore it. scripts/check-drafts.mjs keeps this
// set and the markers in sync in both directions.
const EXCLUDED = new Set([
  "/blog/submit",
  // An embed target for the ROI calculator: it is noindex and carries no
  // canonical or h1 by design, because it is meant to render inside another
  // page rather than stand on its own. Listing a noindex URL in the sitemap
  // just spends crawl budget asking Google to ignore it.
  "/boarding-house/roi-calculator/embed",
  // Same arrangement for the food cost calculator embed.
  "/restaurant/food-cost-calculator/embed",
  // And for the puppy weight calculator.
  "/vet-clinic/puppy-weight-calculator/embed",
])

function getRoutes(dir: string, basePath = ""): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  let routes: string[] = []

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)

    if (
      entry.name.startsWith("_") ||
      entry.name.startsWith(".") ||
      entry.name.startsWith("(") ||
      entry.name.startsWith("[") ||
      entry.name === "api"
    ) {
      continue
    }

    if (entry.isDirectory()) {
      routes = routes.concat(getRoutes(fullPath, `${basePath}/${entry.name}`))
    }

    if (entry.isFile() && entry.name === "page.tsx") {
      routes.push(basePath || "")
    }
  }

  return routes
}

async function getPublishedBlogSlugs(): Promise<{ slug: string; publishedAt: string }[]> {
  try {
    const res = await fetch(`${API}/api/blog/posts?limit=1000`, {
      next: { tags: ["blog-posts"] },
    })
    if (!res.ok) return []
    const data = await res.json()
    // Retired posts redirect (next.config.js); a sitemap must only list URLs
    // that answer 200, or Google spends crawls on redirects.
    return (data.posts || [])
      .filter((p: any) => !isRetiredSlug(p.slug))
      .map((p: any) => ({
        slug: p.slug,
        publishedAt: p.publishedAt || p.createdAt,
      }))
  } catch {
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const appDir = path.join(process.cwd(), "app")

  const staticRoutes = getRoutes(appDir).filter(r => !EXCLUDED.has(r))

  const blogPosts = await getPublishedBlogSlugs()

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : route === "/blog" ? 0.9 : 0.8,
  }))

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map(post => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  return [...staticEntries, ...blogEntries]
}
