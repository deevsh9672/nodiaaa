import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const SITE_URL = "https://vapeshopnoidaa.in";
const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/og-vape-shop.webp`;

const baseHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
const products = JSON.parse(
  fs.readFileSync(path.join(rootDir, "public/assets/products.json"), "utf8")
);
const blogs = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/blogs.json"), "utf8")
);
const collectionsMeta = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/collectionsMeta.json"), "utf8")
);
const infoPages = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/infoPages.json"), "utf8")
);
const locationsSeo = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/locationsSeo.json"), "utf8")
);

function escapeAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function stripTags(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function renderRouteHtml({
  routePath,
  title,
  description,
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  extraSchema = null,
}) {
  const cleanRoute = routePath.startsWith("/") ? routePath : `/${routePath}`;
  const canonicalUrl = `${SITE_URL}${cleanRoute}`;
  const safeTitle = escapeAttr(title);
  const safeDesc = escapeAttr(description.slice(0, 160));
  const safeOgImage = escapeAttr(ogImage);

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:type" content="${escapeAttr(ogType)}" />`
    )
    .replace(
      /<meta[\s\S]*?property="og:title"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta[\s\S]*?property="og:description"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${safeOgImage}" />`
    )
    .replace(
      /<meta[\s\S]*?property="og:image:alt"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/,
      `<meta property="og:image:alt" content="${safeTitle}" />`
    )
    .replace(
      /<meta[\s\S]*?name="twitter:title"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta[\s\S]*?name="twitter:description"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${safeOgImage}" />`
    )
    .replace(
      /<meta[\s\S]*?name="twitter:image:alt"[\s\S]*?content="[^"]*"[\s\S]*?\/?>/,
      `<meta name="twitter:image:alt" content="${safeTitle}" />`
    );

  if (extraSchema) {
    const schemaScript = `<script type="application/ld+json">${JSON.stringify(
      extraSchema
    )}</script>`;
    html = html.replace("</head>", `  ${schemaScript}\n  </head>`);
  }

  const outDir = path.join(distDir, cleanRoute.slice(1));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
}

let count = 0;

// 1. Shop & Collections
for (const [key, meta] of Object.entries(collectionsMeta)) {
  const routePath = key === "shop" ? "/shop" : `/collections/${key}`;
  const desc = stripTags(meta.descHtml) || `${meta.h1} at Vape Shop Noidaa.`;
  renderRouteHtml({
    routePath,
    title: `${meta.h1} | Vape Shop Noida`,
    description: desc,
    extraSchema: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: meta.h1,
      description: desc.slice(0, 160),
      url: `${SITE_URL}${routePath}`,
    },
  });
  count++;
}

// 2. Local SEO Location Pages
for (const loc of locationsSeo) {
  renderRouteHtml({
    routePath: `/${loc.slug}`,
    title: loc.title,
    description: loc.metaDescription,
    extraSchema: {
      "@context": "https://schema.org",
      "@type": "Store",
      name: `Vape Shop Noidaa — ${loc.shortName}`,
      url: `${SITE_URL}/${loc.slug}`,
      telephone: "+91 7340477023",
      geo: { "@type": "GeoCoordinates", latitude: loc.lat, longitude: loc.lng },
      areaServed: loc.sectors,
    },
  });
  count++;
}

// 3. About Us & Info Pages & Blogs Index
renderRouteHtml({
  routePath: "/about-us",
  title: "About Vape Shop Noidaa | Vape Store in Noida – Same-Day Delivery",
  description:
    "Vape Shop Noidaa is a trusted vape store in Noida offering 100% QR-verified disposables, pod kits & NIC Salts with same-day delivery across Noida & Greater Noida.",
});
count++;

renderRouteHtml({
  routePath: "/blogs",
  title: "The Journal & Vaping Guides | Vape Shop Noida",
  description:
    "Read buying guides, scratch-QR authenticity checks, Elf Bar and IGET reviews, and Noida delivery information at Vape Shop Noida.",
});
count++;

renderRouteHtml({
  routePath: "/sitemap",
  title: "HTML Sitemap | Vape Shop Noida",
  description:
    "Browse all Vape Shop Noida collections, local Noida hubs, disposable vapes, pod kits, nicotine salts, journal guides, and support pages.",
});
count++;

for (const [key, page] of Object.entries(infoPages)) {
  if (key === "about-us") continue;
  renderRouteHtml({
    routePath: `/${key}`,
    title: `${page.title} | Vape Shop Noida`,
    description: stripTags(page.bodyHtml) || `${page.title} at Vape Shop Noida.`,
  });
  count++;
}

// 4. Blog Posts
for (const b of blogs) {
  const desc = stripTags(b.bodyHtml) || b.title;
  renderRouteHtml({
    routePath: `/blogs/${b.slug}`,
    title: `${b.title} | Vape Shop Noida`,
    description: desc,
    ogType: "article",
    extraSchema: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: b.title,
      author: { "@type": "Person", name: b.author },
      mainEntityOfPage: `${SITE_URL}/blogs/${b.slug}`,
    },
  });
  count++;
}

// 5. All 226 Products
for (const p of products) {
  const imgUrl = p.image
    ? `${SITE_URL}/assets/products/${p.image}`
    : DEFAULT_OG_IMAGE;
  renderRouteHtml({
    routePath: `/products/${p.slug}`,
    title: `${p.name} | Buy in Noida (10% OFF) | Vape Shop Noida`,
    description: p.description || p.name,
    ogType: "product",
    ogImage: imgUrl,
    extraSchema: {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      image: [imgUrl],
      description: p.description,
      sku: p.id,
      brand: { "@type": "Brand", name: p.brand },
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}/products/${p.slug}`,
        priceCurrency: "INR",
        price: p.price,
        availability:
          p.stockStatus === "Out of Stock"
            ? "https://schema.org/OutOfStock"
            : "https://schema.org/InStock",
      },
    },
  });
  count++;
}

console.log(`Pre-rendered ${count} static SEO HTML routes into dist/`);
