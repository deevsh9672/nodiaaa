import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { WhatsAppIcon } from "../components/Icons";
import { SeoHead, SITE_URL } from "../components/SeoHead";
import blogsRaw from "../data/blogs.json";
import infoPagesRaw from "../data/infoPages.json";
import { BlogArticle, InfoPageData } from "../types";
import { buildGenericWaUrl, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "../utils/whatsapp";

const infoPages = infoPagesRaw as Record<string, InfoPageData>;
const blogs = blogsRaw as BlogArticle[];

export function InfoPage({ pageKey }: { pageKey: string }) {
  const isSitemap = pageKey === "sitemap";
  const page = infoPages[pageKey];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pageKey]);

  if (isSitemap) {
    return (
      <div className="container info-page-wrapper">
        <SeoHead
          title="HTML Sitemap | Vape Shop Noida"
          description="Browse all Vape Shop Noida collections, disposable vapes, pod kits, nicotine salts, journal guides, and support pages."
          canonicalPath="/sitemap"
          breadcrumbs={[
            { name: "Home", path: "/" },
            { name: "HTML Sitemap", path: "/sitemap" },
          ]}
        />
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span className="current">HTML Sitemap</span>
        </nav>

        <div className="info-content-container">
          <header className="info-page-header">
            <span className="editorial-eyebrow">Directory</span>
            <h1 className="info-h1">Vape Shop Noida Sitemap</h1>
          </header>

          <div className="sitemap-grid">
            <div className="sitemap-col">
              <h2>Collections &amp; Shop</h2>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/shop">Shop All Products</Link>
                </li>
                <li>
                  <Link to="/collections/disposable-vape">
                    Disposable Vapes
                  </Link>
                </li>
                <li>
                  <Link to="/collections/pod-kits">Refillable Pod Kits</Link>
                </li>
                <li>
                  <Link to="/collections/nic-salt">Nicotine Salts</Link>
                </li>
                <li>
                  <Link to="/collections/accessories">Coils &amp; Pods</Link>
                </li>
                <li>
                  <Link to="/collections/iget">IGET Bar &amp; Legend</Link>
                </li>
                <li>
                  <Link to="/collections/elf-bar">Elf Bar Noida</Link>
                </li>
                <li>
                  <Link to="/collections/lost-mary">Lost Mary Noida</Link>
                </li>
                <li>
                  <Link to="/collections/nasty">Nasty Fix Series</Link>
                </li>
                <li>
                  <Link to="/collections/rechargeable-vape">
                    Rechargeable Disposables
                  </Link>
                </li>
              </ul>
            </div>

            <div className="sitemap-col">
              <h2>Company &amp; Help</h2>
              <ul>
                <li>
                  <Link to="/about-us">Our Story</Link>
                </li>
                <li>
                  <Link to="/contact">Contact Us</Link>
                </li>
                <li>
                  <Link to="/shipping-policy">Shipping &amp; Delivery</Link>
                </li>
                <li>
                  <Link to="/refund-policy">Replacement &amp; Refunds</Link>
                </li>
                <li>
                  <Link to="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/terms-and-conditions">Terms of Service</Link>
                </li>
                <li>
                  <Link to="/disclaimer">Health Disclaimer</Link>
                </li>
                <li>
                  <Link to="/faqs">Help &amp; FAQs</Link>
                </li>
                <li>
                  <Link to="/track-order">Track Order</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="sitemap-col" style={{ marginTop: 24 }}>
            <h2>Local Noida &amp; Greater Noida Hubs</h2>
            <ul>
              <li>
                <Link to="/vape-shop-noida">Vape Shop Noida &amp; Near Me</Link>
              </li>
              <li>
                <Link to="/vape-shop-greater-noida">
                  Vape Shop Greater Noida
                </Link>
              </li>
              <li>
                <Link to="/vape-shop-noida-extension">
                  Vape Shop Noida Extension &amp; Gaur City
                </Link>
              </li>
              <li>
                <Link to="/vape-shop-sector-18-noida">
                  Vape Shop Sector 18 Noida
                </Link>
              </li>
              <li>
                <Link to="/vape-shop-sector-62-noida">
                  Vape Shop Sector 62 Noida &amp; Indirapuram
                </Link>
              </li>
              <li>
                <Link to="/vape-shop-noida-expressway">
                  Vape Shop Noida Expressway (Sec 137 &amp; 142)
                </Link>
              </li>
              <li>
                <Link to="/vape-shop-sector-50-noida">
                  Vape Shop Sector 50 &amp; Sector 76 Noida
                </Link>
              </li>
              <li>
                <Link to="/vape-shop-indirapuram-vaishali">
                  Vape Shop Indirapuram &amp; Vaishali
                </Link>
              </li>
              <li>
                <Link to="/vape-shop-sector-15-noida">
                  Vape Shop Sector 15, 16 &amp; Botanical Garden
                </Link>
              </li>
            </ul>
          </div>

          <div className="sitemap-col" style={{ marginTop: 24 }}>
            <h2>The Journal &amp; Guides</h2>
            <ul>
              {blogs.map((b) => (
                <li key={b.slug}>
                  <Link to={`/blogs/${b.slug}`}>{b.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  const cleanHtml = (page?.bodyHtml || "")
    .replace(/https?:\/\/(www\.)?thevapeshopdelhi\.com/g, "")
    .replace(/91\d{10}/g, WHATSAPP_NUMBER)
    .replace(/\+91\s*\d{5}\s*\d{5}/g, WHATSAPP_DISPLAY);
  const infoDesc =
    cleanHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 158) ||
    `${page?.title || pageKey} at Vape Shop Noida.`;

  return (
    <div className="container info-page-wrapper">
      <SeoHead
        title={`${page?.title || pageKey} | Vape Shop Noida`}
        description={infoDesc}
        canonicalPath={`/${pageKey}`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: page?.title || pageKey, path: `/${pageKey}` },
        ]}
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: page?.title || pageKey,
            description: infoDesc,
            url: `${SITE_URL}/${pageKey}`,
          },
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span className="current">{page?.title || pageKey}</span>
      </nav>

      <div className="info-content-container">
        <header className="info-page-header">
          <span className="editorial-eyebrow">Vape Shop Noida Concierge</span>
          <h1 className="info-h1">{page?.title || pageKey}</h1>
        </header>

        <div
          className="info-body-content"
          dangerouslySetInnerHTML={{ __html: cleanHtml }}
        />

        <div
          style={{
            marginTop: 40,
            padding: 28,
            background: "var(--bg-cream)",
            border: "1px solid var(--border-color)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <div className="editorial-eyebrow" style={{ marginBottom: 4 }}>
              Need Immediate Assistance?
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
              Message our Noida dispatch desk for live stock photos, order
              tracking, or flavor recommendations.
            </p>
          </div>
          <a
            href={buildGenericWaUrl(
              `Hello Vape Shop Noida, I have a question regarding ${
                page?.title || pageKey
              }.`
            )}
            className="btn btn-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={15} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
