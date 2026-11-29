#!/usr/bin/env node
/**
 * Keeps page titles and meta descriptions short enough that Google shows them
 * whole.
 *
 * Nothing else enforces this. buildMetadata() passes through whatever it is
 * given, so long titles and descriptions have shipped three times now: the
 * eight biggest earners in October (653dced), then every page built since,
 * including the name-ideas pages that became the site's top earners. By late
 * November 130 of the 239 sitemap pages were over one limit or the other.
 *
 * The limits:
 *
 *   title        60 characters, not counting a trailing brand suffix such as
 *                " | Smapey" or " | Smapey Carwash". Google drops that suffix
 *                on its own when space runs short (checked on live results for
 *                the food, car wash and pickleball pages, 29 Nov 2026), so
 *                only the words before it have to fit.
 *   description  160 characters. Past that Google cuts it off, and it often
 *                swaps in text from the page instead.
 *
 * Lengths are measured on the built HTML, after decoding entities, because
 * that is what Google reads: a title assembled from a template literal, or one
 * holding &amp;, only has a real length once it is rendered.
 *
 * Pages that were already over the limit when this script arrived are listed
 * in check-meta.baseline.json. They are allowed to stay as they are, but not
 * to get longer, and any page not on the list must pass. As pages are fixed or
 * folded into their hubs, run with --update-baseline to shrink the list.
 *
 * Blog posts never fail the check: their titles and descriptions live in the
 * blog CMS, so the fix is made there, not here. They are rendered on demand
 * today, so they are usually absent from the build output anyway; if they are
 * ever prerendered, they are listed as notes.
 *
 * Usage:
 *   npm run build && node scripts/check-meta.mjs
 *   node scripts/check-meta.mjs --update-baseline
 *
 * Exit code 1 on any error, so it can gate a deploy.
 */

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const BUILT = path.join(ROOT, ".next/server/app")
const BASELINE_FILE = path.join(ROOT, "scripts/check-meta.baseline.json")
const UPDATE = process.argv.includes("--update-baseline")

const TITLE_MAX = 60
const DESC_MAX = 160

/** Next's own error pages, which are never indexed. */
const SKIP = new Set(["/_not-found", "/404", "/500"])

if (!fs.existsSync(BUILT)) {
  console.error("No build output at .next/server/app. Run `npm run build` first.")
  process.exit(1)
}

function htmlFiles(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...htmlFiles(full))
    else if (entry.name.endsWith(".html")) out.push(full)
  }
  return out
}

function routeFor(file) {
  const rel = path.relative(BUILT, file).replace(/\\/g, "/").replace(/\.html$/, "")
  return rel === "index" ? "/" : `/${rel}`
}

function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
}

/** The part of the title Google has to show: everything before the brand. */
function titleCore(title) {
  return title.replace(/\s*[|\-–]\s*Smapey(\s+[\w&]+)?\s*$/, "")
}

function readMeta(html) {
  const head = html.slice(0, html.indexOf("</head>") + 7 || undefined)
  const title = head.match(/<title[^>]*>([\s\S]*?)<\/title>/)
  const desc = head.match(/<meta name="description" content="([^"]*)"/)
  const robots = head.match(/<meta name="robots" content="([^"]*)"/)
  return {
    title: title ? decode(title[1]).trim() : null,
    description: desc ? decode(desc[1]).trim() : null,
    noindex: robots ? /noindex/i.test(robots[1]) : false,
  }
}

const baseline = fs.existsSync(BASELINE_FILE)
  ? JSON.parse(fs.readFileSync(BASELINE_FILE, "utf8")).pages
  : {}

const errors = []
const blogNotes = []
const fixed = []
const offenders = {}
let checked = 0

for (const file of htmlFiles(BUILT).sort()) {
  const route = routeFor(file)
  if (SKIP.has(route)) continue

  const meta = readMeta(fs.readFileSync(file, "utf8"))
  if (meta.noindex) continue
  checked++

  const isBlogPost = route.startsWith("/blog/") && route !== "/blog/submit"

  if (!meta.title || !meta.description) {
    const missing = [!meta.title && "title", !meta.description && "description"].filter(Boolean).join(" and ")
    if (isBlogPost) blogNotes.push(`${route}: no ${missing}`)
    else errors.push(`${route}: no ${missing}`)
    continue
  }

  const titleLen = titleCore(meta.title).length
  const descLen = meta.description.length
  const over = titleLen > TITLE_MAX || descLen > DESC_MAX

  if (isBlogPost) {
    if (over) blogNotes.push(`${route}: title ${titleLen}, description ${descLen} (edit in the blog admin)`)
    continue
  }

  const known = baseline[route]
  if (!over) {
    if (known) fixed.push(route)
    continue
  }

  offenders[route] = { title: titleLen, description: descLen }

  if (UPDATE) continue

  if (!known) {
    const parts = []
    if (titleLen > TITLE_MAX) parts.push(`title is ${titleLen} characters before the brand (max ${TITLE_MAX}): "${meta.title}"`)
    if (descLen > DESC_MAX) parts.push(`description is ${descLen} characters (max ${DESC_MAX})`)
    errors.push(`${route}: ${parts.join("; ")}`)
  } else if (titleLen > known.title || descLen > known.description) {
    errors.push(
      `${route}: got longer (title ${known.title} -> ${titleLen}, description ${known.description} -> ${descLen}). ` +
        `It is on the baseline because it was already over; it may shrink but not grow.`
    )
  }
}

if (UPDATE) {
  const sorted = Object.fromEntries(Object.entries(offenders).sort(([a], [b]) => a.localeCompare(b)))
  fs.writeFileSync(
    BASELINE_FILE,
    JSON.stringify(
      {
        note:
          "Pages already over the title/description limits. They may not get longer; remove them by fixing them. Regenerate with: node scripts/check-meta.mjs --update-baseline",
        pages: sorted,
      },
      null,
      2
    ) + "\n"
  )
  console.log(`Baseline written: ${Object.keys(sorted).length} pages over the limits.`)
  process.exit(0)
}

console.log(`Checked ${checked} indexable pages.`)
if (blogNotes.length) {
  console.log(`\n${blogNotes.length} blog post(s) over the limits (not a failure, fix in the CMS):`)
  for (const n of blogNotes) console.log(`  - ${n}`)
}
if (fixed.length) {
  console.log(`\n${fixed.length} baseline page(s) now pass. Run with --update-baseline to drop them from the list:`)
  for (const r of fixed) console.log(`  - ${r}`)
}
console.log(`\n${Object.keys(offenders).filter((r) => baseline[r]).length} baseline page(s) still over the limits.`)

if (errors.length) {
  console.error(`\n${errors.length} error(s):`)
  for (const e of errors) console.error(`  ✗ ${e}`)
  process.exit(1)
}
console.log("\nOK")
