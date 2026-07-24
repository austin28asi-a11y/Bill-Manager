/**
 * Generates sitemap.xml and robots.txt from product data.
 * Run before building: `bun run scripts/generate-seo.ts`
 */
import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";
import { products } from "../src/data/products";

const BASE_URL = "https://trendrop.ai";

function generateSitemap(): string {
  const today = new Date().toISOString().split("T")[0];

  const urls: string[] = [];

  // Homepage
  urls.push(`  <url>
    <loc>${BASE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`);

  // Products listing page
  urls.push(`  <url>
    <loc>${BASE_URL}/products</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>`);

  // Individual product pages
  for (const product of products) {
    urls.push(`  <url>
    <loc>${BASE_URL}/products/${product.slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;
}

function generateRobots(): string {
  return `User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`;
}

// Write files to public/
const scriptDir = import.meta.dir!;
const publicDir = join(scriptDir, "..", "public");
mkdirSync(publicDir, { recursive: true });

writeFileSync(join(publicDir, "sitemap.xml"), generateSitemap());
console.log("✅ Generated public/sitemap.xml");

writeFileSync(join(publicDir, "robots.txt"), generateRobots());
console.log("✅ Generated public/robots.txt");
