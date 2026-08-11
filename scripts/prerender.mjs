// Build-time static prerender. Runs after `vite build` (client) and
// `vite build --ssr` (server bundle). For every route it server-renders the
// React tree, bakes the route's <title>, meta, canonical, OG/Twitter, and
// JSON-LD into <head>, and writes dist/<route>/index.html.
// Also emits sitemap.xml, robots.txt, and llms.txt.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DIST = join(ROOT, "dist");

const { render, getPageMeta, ALL_ROUTES, SITE_URL } = await import(
  join(ROOT, "dist-server", "entry-server.js")
);

const template = readFileSync(join(DIST, "index.html"), "utf-8");

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function headBlock(meta) {
  const tags = [
    `<link rel="canonical" href="${esc(meta.canonical)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Polished Maids Cleaning Service" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(meta.canonical)}" />`,
    `<meta property="og:image" content="${esc(meta.ogImage)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(meta.ogImage)}" />`,
  ];
  for (const node of meta.jsonLd) {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(node).replace(/</g, "\\u003c")}</script>`,
    );
  }
  return tags.join("\n    ");
}

let count = 0;
for (const route of ALL_ROUTES) {
  const meta = getPageMeta(route);
  const appHtml = render(route);

  const page = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/,
      `<meta name="description" content="${esc(meta.description)}" />`,
    )
    .replace("<!--SEO_HEAD-->", headBlock(meta))
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  const outPath = route === "/" ? join(DIST, "index.html") : join(DIST, route, "index.html");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, page);
  count++;
}

// Sitemap
const today = new Date().toISOString().slice(0, 10);
const priorityFor = (r) => (r === "/" ? "1.0" : ["/privacy", "/terms", "/accessibility"].includes(r) ? "0.3" : "0.8");
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  ALL_ROUTES.map((r) => {
    const loc = `${SITE_URL}${r === "/" ? "/" : `${r}/`}`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priorityFor(r)}</priority>\n  </url>`;
  }).join("\n") +
  `\n</urlset>\n`;
writeFileSync(join(DIST, "sitemap.xml"), sitemap);

// robots.txt
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
writeFileSync(join(DIST, "robots.txt"), robots);

// llms.txt — a compact index for LLMs / AEO
const homeMeta = getPageMeta("/");
const llms = [
  `# Polished Maids Cleaning Service`,
  ``,
  `> ${homeMeta.description}`,
  ``,
  `Site: ${SITE_URL}`,
  `Phone: (330) 242-7203`,
  `Email: polishedmaidsohio@gmail.com`,
  `Service area: Northeast Ohio (Medina, Akron, Cleveland, Canton, and surrounding)`,
  ``,
  `## Pages`,
  ``,
  ...ALL_ROUTES.map((r) => {
    const m = getPageMeta(r);
    return `- [${m.title}](${SITE_URL}${r === "/" ? "/" : `${r}/`}): ${m.description}`;
  }),
  ``,
].join("\n");
writeFileSync(join(DIST, "llms.txt"), llms);

console.log(`✓ Prerendered ${count} routes + sitemap.xml + robots.txt + llms.txt`);
