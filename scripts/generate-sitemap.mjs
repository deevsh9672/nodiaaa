import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const SITE_URL = "https://vapeshopnoidaa.in";
const LAST_MOD = new Date().toISOString().split("T")[0];

const products = JSON.parse(
  fs.readFileSync(path.join(rootDir, "public/assets/products.json"), "utf8")
);
const blogs = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/blogs.json"), "utf8")
);
const locationsSeo = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/locationsSeo.json"), "utf8")
);

const staticRoutes = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/shop", changefreq: "daily", priority: "0.95" },
  ...locationsSeo.map((l) => ({
    path: `/${l.slug}`,
    changefreq: "weekly",
    priority: "0.95",
  })),
  { path: "/collections/disposable-vape", changefreq: "weekly", priority: "0.90" },
  { path: "/collections/pod-kits", changefreq: "weekly", priority: "0.90" },
  { path: "/collections/nic-salt", changefreq: "weekly", priority: "0.90" },
  { path: "/collections/accessories", changefreq: "weekly", priority: "0.85" },
  { path: "/collections/iget", changefreq: "weekly", priority: "0.90" },
  { path: "/collections/elf-bar", changefreq: "weekly", priority: "0.90" },
  { path: "/collections/lost-mary", changefreq: "weekly", priority: "0.85" },
  { path: "/collections/nasty", changefreq: "weekly", priority: "0.85" },
  { path: "/collections/rechargeable-vape", changefreq: "weekly", priority: "0.85" },
  { path: "/blogs", changefreq: "weekly", priority: "0.85" },
  { path: "/about-us", changefreq: "weekly", priority: "0.80" },
  { path: "/contact", changefreq: "monthly", priority: "0.60" },
  { path: "/shipping-policy", changefreq: "monthly", priority: "0.50" },
  { path: "/refund-policy", changefreq: "monthly", priority: "0.50" },
  { path: "/privacy-policy", changefreq: "monthly", priority: "0.40" },
  { path: "/terms-and-conditions", changefreq: "monthly", priority: "0.40" },
  { path: "/disclaimer", changefreq: "monthly", priority: "0.40" },
  { path: "/faqs", changefreq: "monthly", priority: "0.65" },
  { path: "/track-order", changefreq: "monthly", priority: "0.50" },
  { path: "/sitemap", changefreq: "weekly", priority: "0.50" },
];

const urls = [
  ...staticRoutes,
  ...blogs.map((b) => ({
    path: `/blogs/${b.slug}`,
    changefreq: "monthly",
    priority: "0.80",
  })),
  ...products.map((p) => ({
    path: `/products/${p.slug}`,
    changefreq: "weekly",
    priority: "0.85",
  })),
];

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${u.path}`)}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(rootDir, "public/sitemap.xml"), xml, "utf8");
console.log(`Generated public/sitemap.xml with ${urls.length} URLs`);
