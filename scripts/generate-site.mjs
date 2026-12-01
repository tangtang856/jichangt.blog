import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { SITE, renderPage, canonicalUrl } from "./lib/layout.mjs";
import { buildCorePages } from "./lib/pages-core.mjs";
import { buildRankingsAndBrandPages } from "./lib/pages-rankings-brands.mjs";
import { buildContentAndTrustPages } from "./lib/pages-content-trust.mjs";

const ROOT = process.cwd();
const dbPath = path.join(ROOT, "data", "airports.json");
const db = JSON.parse(fs.readFileSync(dbPath, "utf8"));

const allPages = [
  ...buildCorePages(db),
  ...buildRankingsAndBrandPages(db),
  ...buildContentAndTrustPages(db)
];

// Write all HTML files
for (const p of allPages) {
  const outPath = path.join(ROOT, p.filePath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const html = renderPage(p);
  fs.writeFileSync(outPath, html, "utf8");
}

// Write js/site-data.js (for Compare Tool + Client-Side Search under both file:// and HTTPS)
const searchPages = allPages
  .filter((p) => p.filePath !== "404.html")
  .map((p) => ({
    path: p.filePath,
    title: p.title.replace(/\s*\|\s*jichangt\.blog$/, ""),
    keywords: p.keywords || "",
    category: p.breadcrumbs?.[1]?.label || "核心频道",
    summary: p.description
  }));

const siteDataJs = `window.SITE_DATA = ${JSON.stringify(
  {
    lastUpdated: db.metadata.lastUpdated,
    airports: db.airports,
    pages: searchPages
  },
  null,
  2
)};\n`;
fs.writeFileSync(path.join(ROOT, "js", "site-data.js"), siteDataJs, "utf8");

// Generate robots.txt
const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${SITE.baseUrl}/sitemap-index.xml\n`;
fs.writeFileSync(path.join(ROOT, "robots.txt"), robotsTxt, "utf8");

// Generate sitemap.xml & sitemap-index.xml (exclude 404, noindex, duplicates)
const indexablePages = allPages.filter(
  (p) => p.filePath !== "404.html" && !(p.robots || "").includes("noindex")
);

const seenCanon = new Set();
const urlEntries = [];
for (const p of indexablePages) {
  const url = canonicalUrl(p.filePath);
  if (seenCanon.has(url)) continue;
  seenCanon.add(url);
  const absFile = path.join(ROOT, p.filePath);
  const mtime = fs.statSync(absFile).mtime.toISOString().split("T")[0];
  const priority =
    p.filePath === "index.html"
      ? "1.0"
      : p.filePath.startsWith("recommend/") || p.filePath.startsWith("ranking/")
      ? "0.9"
      : p.filePath.startsWith("review/") || p.filePath.startsWith("blog/") || p.filePath.startsWith("guides/")
      ? "0.8"
      : "0.6";
  urlEntries.push(`  <url>
    <loc>${url}</loc>
    <lastmod>${mtime}</lastmod>
    <priority>${priority}</priority>
  </url>`);
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");

const todayIso = new Date().toISOString().split("T")[0];
const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE.baseUrl}/sitemap.xml</loc>
    <lastmod>${todayIso}</lastmod>
  </sitemap>
</sitemapindex>
`;
fs.writeFileSync(path.join(ROOT, "sitemap-index.xml"), sitemapIndexXml, "utf8");

// Ensure IndexNow key file exists (or preserve existing key in indexnow.config.json)
const indexNowConfigPath = path.join(ROOT, "indexnow.config.json");
let indexNowConfig;
if (fs.existsSync(indexNowConfigPath)) {
  indexNowConfig = JSON.parse(fs.readFileSync(indexNowConfigPath, "utf8"));
} else {
  const key = crypto.randomBytes(16).toString("hex");
  indexNowConfig = {
    host: SITE.domain,
    key,
    keyLocation: `${SITE.baseUrl}/${key}.txt`,
    endpoint: "https://api.indexnow.org/indexnow"
  };
  fs.writeFileSync(indexNowConfigPath, JSON.stringify(indexNowConfig, null, 2) + "\n", "utf8");
}
const keyFilePath = path.join(ROOT, `${indexNowConfig.key}.txt`);
if (!fs.existsSync(keyFilePath)) {
  fs.writeFileSync(keyFilePath, indexNowConfig.key, "utf8");
}

console.log(`Generated ${allPages.length} HTML pages, js/site-data.js, robots.txt, sitemap.xml, sitemap-index.xml, and IndexNow key file (${indexNowConfig.key}.txt).`);
