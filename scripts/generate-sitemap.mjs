#!/usr/bin/env node
/**
 * generate-sitemap.mjs
 * Run after `next build` to produce public/sitemap.xml
 * Usage: node scripts/generate-sitemap.mjs
 */

import { existsSync } from "fs";
import { writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://anita042.github.io";

async function generateSitemap() {
  const today = new Date().toISOString().split("T")[0];

  /** Static routes */
  const staticRoutes = [
    { url: "/", priority: "1.0", changefreq: "weekly", lastmod: today },
  ];

  const allRoutes = staticRoutes;

  const urlEntries = allRoutes
    .map(
      ({ url, priority, changefreq, lastmod }) => `  <url>
    <loc>${SITE_URL}${url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join("\n");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urlEntries}
</urlset>`;

  // public/ keeps a copy in the repo; out/ is what actually gets deployed.
  const outDir = path.join(root, "out");
  const targets = [path.join(root, "public", "sitemap.xml")];
  if (existsSync(outDir)) targets.push(path.join(outDir, "sitemap.xml"));
  for (const target of targets) {
    await writeFile(target, sitemap, "utf-8");
    console.log(`✅ sitemap.xml generated at ${target}`);
  }
  console.log(`   Routes: ${allRoutes.map((r) => r.url).join(", ")}`);
}

generateSitemap().catch((err) => {
  console.error("Failed to generate sitemap:", err);
  process.exit(1);
});
