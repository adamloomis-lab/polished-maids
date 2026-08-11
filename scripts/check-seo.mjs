// Postbuild guardrail: verifies each prerendered page's STATIC HTML
// carries the essentials (title, meta description, canonical, OG, JSON-LD).
// Fails the build if anything is missing, so a broken SEO baseline can never ship.

import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, "..", "dist");

const { ALL_ROUTES, getPageMeta } = await import(
  join(__dirname, "..", "dist-server", "entry-server.js")
);

const CHECKS = [
  { name: "title tag", re: /<title>[^<]{10,}<\/title>/i },
  { name: "meta description", re: /<meta\s+name="description"\s+content="[^"]{40,}"/i },
  { name: "canonical", re: /<link\s+rel="canonical"\s+href="[^"]+"/i },
  { name: "og:title", re: /<meta\s+property="og:title"/i },
  { name: "og:description", re: /<meta\s+property="og:description"/i },
  { name: "og:image", re: /<meta\s+property="og:image"/i },
  { name: "twitter:card", re: /<meta\s+name="twitter:card"/i },
  { name: "JSON-LD", re: /<script\s+type="application\/ld\+json">/i },
];

let failures = 0;
for (const route of ALL_ROUTES) {
  const p = route === "/" ? join(DIST, "index.html") : join(DIST, route, "index.html");
  if (!existsSync(p)) {
    console.error(`✗ ${route}: file missing (${p})`);
    failures++;
    continue;
  }
  const html = readFileSync(p, "utf-8");
  const missing = CHECKS.filter((c) => !c.re.test(html)).map((c) => c.name);
  if (missing.length) {
    console.error(`✗ ${route}: missing ${missing.join(", ")}`);
    failures++;
  } else {
    // Ensure route-specific data actually landed (guard against unreplaced template).
    const meta = getPageMeta(route);
    const escTitle = meta.title
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
    if (!html.includes(escTitle)) {
      console.error(`✗ ${route}: <title> does not contain expected "${meta.title}"`);
      failures++;
    }
  }
}

if (failures) {
  console.error(`\ncheck-seo: ${failures} route(s) failed the SEO baseline.`);
  process.exit(1);
}
console.log(`✓ check-seo: all ${ALL_ROUTES.length} routes carry the SEO baseline`);
