import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-server");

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
const merchantPolicy = JSON.parse(
  fs.readFileSync(path.join(rootDir, "src/data/merchantPolicy.json"), "utf8")
);

const ssrEntry = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);
const renderSsr = ssrEntry.render;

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

function replaceMetaTag(html, attrName, attrVal, content) {
  const re = new RegExp(`<meta\\b[^>]*\\b${attrName}="${attrVal}"[^>]*>`, "i");
  return html.replace(
    re,
    () => `<meta ${attrName}="${attrVal}" content="${content}" />`
  );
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
  const ssrMarkup = renderSsr(cleanRoute, products).replace(
    /<link\s+rel="preload"[^>]*\/>/g,
    ""
  );

  let html = baseHtml
    .replace(`<div id="root"></div>`, () => `<div id="root">${ssrMarkup}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${safeTitle}</title>`)
    .replace(
      /<link\b[^>]*\brel="canonical"[^>]*>/i,
      () => `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
    );

  html = replaceMetaTag(html, "name", "description", safeDesc);
  html = replaceMetaTag(html, "property", "og:type", escapeAttr(ogType));
  html = replaceMetaTag(html, "property", "og:title", safeTitle);
  html = replaceMetaTag(html, "property", "og:description", safeDesc);
  html = replaceMetaTag(html, "property", "og:url", escapeAttr(canonicalUrl));
  html = replaceMetaTag(html, "property", "og:image", safeOgImage);
  html = replaceMetaTag(html, "property", "og:image:alt", safeTitle);
  html = replaceMetaTag(html, "name", "twitter:title", safeTitle);
  html = replaceMetaTag(html, "name", "twitter:description", safeDesc);
  html = replaceMetaTag(html, "name", "twitter:image", safeOgImage);
  html = replaceMetaTag(html, "name", "twitter:image:alt", safeTitle);

  if (extraSchema) {
    const schemaScript = `<script type="application/ld+json" data-seo-schema="dynamic">${JSON.stringify(
      extraSchema
    )}</script>`;
    html = html.replace("</head>", () => `  ${schemaScript}\n  </head>`);
  }

  if (cleanRoute === "/") {
    fs.writeFileSync(path.join(distDir, "index.html"), html, "utf8");
  } else {
    const outFile = path.join(distDir, `${cleanRoute.slice(1)}.html`);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html, "utf8");
  }
}

let count = 0;

// 0. Homepage (/)
renderRouteHtml({
  routePath: "/",
  title: "Vape Shop Noida & Vape Shop Greater Noida | Vape Store Near Me",
  description:
    "Best vape shop Noida, vape shop Greater Noida & vape store near me. Order 100% authentic Elf Bar, IGET & pod kits with same-day delivery & flat 10% OFF.",
});
count++;

// 1. Shop & Collections
for (const [key, meta] of Object.entries(collectionsMeta)) {
  const routePath = key === "shop" ? "/shop" : `/collections/${key}`;
  const desc = stripTags(meta.descHtml) || `${meta.h1} at Vape Shop Noida.`;
  const title = meta.h1.toLowerCase().includes("vape shop noida")
    ? meta.h1
    : `${meta.h1} | Vape Shop Noida`;
  renderRouteHtml({
    routePath,
    title,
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
        priceCurrency: merchantPolicy.currency,
        price: p.price,
        availability:
          p.stockStatus === "Out of Stock"
            ? "https://schema.org/OutOfStock"
            : "https://schema.org/InStock",
        seller: { "@type": "Organization", name: "Vape Shop Noida" },
        hasMerchantReturnPolicy: merchantPolicy.hasMerchantReturnPolicy,
        shippingDetails: {
          "@type": "OfferShippingDetails",
          shippingRate: {
            "@type": "MonetaryAmount",
            value:
              p.price >= merchantPolicy.freeShippingThreshold
                ? 0
                : merchantPolicy.standardShippingFee,
            currency: merchantPolicy.currency,
          },
          shippingDestination: {
            "@type": "DefinedRegion",
            addressCountry: merchantPolicy.country,
          },
          deliveryTime: merchantPolicy.deliveryTime,
        },
      },
    },
  });
  count++;
}

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered ${count} full SSR SEO HTML routes into dist/`);
