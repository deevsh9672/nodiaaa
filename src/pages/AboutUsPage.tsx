import React, { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { FaqAccordion, FaqEntry } from "../components/FaqAccordion";
import { WhatsAppIcon } from "../components/Icons";
import { SeoHead, SITE_URL } from "../components/SeoHead";
import { buildGenericWaUrl, WHATSAPP_DISPLAY } from "../utils/whatsapp";

const CORRIDOR_HUBS: Record<string, string> = {
  "Sector 18": "/vape-shop-sector-18-noida",
  "Sector 62": "/vape-shop-sector-62-noida",
  "Sector 50": "/vape-shop-sector-50-noida",
  "Sector 137": "/vape-shop-noida-expressway",
  "Sector 76": "/vape-shop-sector-50-noida",
  "Greater Noida": "/vape-shop-greater-noida",
  "Noida Expressway": "/vape-shop-noida-expressway",
  Indirapuram: "/vape-shop-indirapuram-vaishali",
  Vaishali: "/vape-shop-indirapuram-vaishali",
};

const DELIVERY_CORRIDORS = Object.keys(CORRIDOR_HUBS);

const ABOUT_FAQS: FaqEntry[] = [
  {
    question: "How does Vape Shop Noidaa guarantee 100% authentic products?",
    answer:
      "Every device and bottle of NIC Salts in our inventory is factory-sealed and sourced through official channels with a holographic scratch QR security seal that you can verify directly on manufacturer portals before use.",
  },
  {
    question: "Which areas does your Direct Fast Delivery Network cover?",
    answer:
      "Our dedicated in-house riders provide same-day express delivery across Sector 18, Sector 62, Sector 50, Sector 137, Sector 76, Greater Noida, Noida Expressway, Indirapuram, and Vaishali.",
  },
  {
    question: "Why do you store vapes under temperature-controlled settings?",
    answer:
      "Regulated temperature storage prevents organic e-liquid oil breakdown and protects lithium battery health, ensuring fresh flavor delivery and reliable device performance.",
  },
];

export function AboutUsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const aboutSchemas = useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About Vape Shop Noidaa",
        url: `${SITE_URL}/about-us`,
        description:
          "Vape Shop Noidaa is the leading purveyor of high-end disposable electronic cigarettes, refillable pod hardware kits, NIC Salts and imported e-liquids in the Noida area.",
        mainEntity: {
          "@type": "Store",
          "@id": `${SITE_URL}/#organization`,
          name: "Vape Shop Noidaa",
          alternateName: [
            "Vape Shop Noida",
            "Vape Store Noida",
            "Vape Store in Noida",
          ],
          telephone: "+91 7340477023",
          areaServed: DELIVERY_CORRIDORS,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: ABOUT_FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
    []
  );

  return (
    <div className="info-page-wrapper">
      <SeoHead
        title="About Vape Shop Noidaa | Vape Store in Noida – Same-Day Delivery"
        description="Vape Shop Noidaa is a trusted vape store in Noida offering 100% QR-verified disposables, pod kits & NIC Salts with same-day delivery across Noida & Greater Noida."
        canonicalPath="/about-us"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about-us" },
        ]}
        schemas={aboutSchemas}
      />

      {/* Editorial Hero Header */}
      <section
        style={{
          background:
            "linear-gradient(100deg, var(--bg-cream) 0%, var(--bg-secondary) 100%)",
          borderBottom: "1px solid var(--border-color)",
          paddingBottom: 56,
        }}
      >
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span className="current">About Us</span>
          </nav>

          <div style={{ maxWidth: 880, paddingTop: 12 }}>
            <span className="editorial-eyebrow">
              Vape Shop Noidaa &middot; Noida Reserve
            </span>
            <h1 className="info-h1" style={{ marginBottom: 18 }}>
              About Vape Shop Noidaa &mdash; Noida&apos;s Trusted Vape Store
            </h1>
            <p
              style={{
                fontSize: "1.06rem",
                lineHeight: 1.78,
                color: "var(--text-secondary)",
                marginBottom: 28,
              }}
            >
              <strong>Vape Shop Noidaa</strong> is the leading purveyor of
              high-end{" "}
              <Link
                to="/collections/disposable-vape"
                style={{
                  color: "var(--camel-dark)",
                  textDecoration: "underline",
                }}
              >
                disposable electronic cigarettes
              </Link>
              ,{" "}
              <Link
                to="/collections/pod-kits"
                style={{
                  color: "var(--camel-dark)",
                  textDecoration: "underline",
                }}
              >
                refillable pod hardware kits
              </Link>
              ,{" "}
              <Link
                to="/collections/nic-salt"
                style={{
                  color: "var(--camel-dark)",
                  textDecoration: "underline",
                }}
              >
                NIC Salts
              </Link>{" "}
              and imported e-liquids in the Noida area. Founded by a dedicated
              team of local vaping specialists, we aim to bridge the gap between
              discerning adult consumers and global authentic manufacturers.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link to="/shop" className="btn btn-primary">
                Explore Full Catalog (10% OFF)
              </Link>
              <a
                href={buildGenericWaUrl(
                  "Hello Vape Shop Noidaa, I would like to know more about live stock and same-day delivery."
                )}
                className="btn btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} />
                WhatsApp Concierge ({WHATSAPP_DISPLAY})
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column E-E-A-T Highlights Strip */}
      <section className="trust-badges-section" aria-label="Store Guarantees">
        <div className="container">
          <div className="badges-grid">
            <div className="badge-card">
              <div className="badge-icon-line">&#10003;</div>
              <h3>Scratch QR Verified</h3>
              <p>Verify authenticity directly on official manufacturer portals</p>
            </div>
            <div className="badge-card">
              <div className="badge-icon-line">&#10052;</div>
              <h3>Climate-Controlled Stock</h3>
              <p>Prevents organic oil breakdown and lithium battery decay</p>
            </div>
            <div className="badge-card">
              <div className="badge-icon-line">&#9889;</div>
              <h3>In-House Rider Fleet</h3>
              <p>Same-day delivery without slow third-party couriers</p>
            </div>
            <div className="badge-card">
              <div className="badge-icon-line">&#128274;</div>
              <h3>18+ Adult Verified</h3>
              <p>Unmarked discreet packaging with doorstep ID verification</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="container" style={{ paddingTop: 64 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 28,
            marginBottom: 56,
          }}
        >
          {/* Section: E-E-A-T and Our Quality Guarantee */}
          <article
            style={{
              backgroundColor: "var(--bg-primary)",
              border: "1px solid var(--border-color)",
              padding: "36px 32px",
            }}
          >
            <span className="editorial-eyebrow">Authenticity Standard</span>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.95rem",
                marginBottom: 16,
              }}
            >
              E-E-A-T and Our Quality Guarantee
            </h2>
            <p
              style={{
                fontSize: "0.98rem",
                lineHeight: 1.8,
                color: "var(--text-secondary)",
                marginBottom: 22,
              }}
            >
              We take vaping seriously. Every device sitting in our inventory is
              stored under temperature-controlled settings to prevent organic
              oil breakdown and lithium battery decay. We never distribute
              copycats, clones, or grey-market unverified hardware. You can
              check every item via scratch QR security seals directly on
              official developer websites.
            </p>
            <ul className="features-list" style={{ gridTemplateColumns: "1fr" }}>
              <li>100% factory-sealed holographic packaging</li>
              <li>Temperature-regulated warehousing for peak flavor</li>
              <li>Live sealed-box &amp; QR verification photo before dispatch</li>
            </ul>
          </article>

          {/* Section: Direct Fast Delivery Network */}
          <article
            style={{
              backgroundColor: "var(--bg-dark)",
              color: "var(--text-on-dark)",
              border: "1px solid var(--border-dark)",
              padding: "36px 32px",
            }}
          >
            <span
              className="editorial-eyebrow"
              style={{ color: "var(--camel)" }}
            >
              Same-Day Express Logistics
            </span>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.95rem",
                color: "#ffffff",
                marginBottom: 12,
              }}
            >
              Direct Fast Delivery Network
            </h2>
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "0.78rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--camel)",
                marginBottom: 14,
              }}
            >
              We offer same-day delivery.
            </p>
            <p
              style={{
                fontSize: "0.96rem",
                lineHeight: 1.78,
                color: "#d6d3cb",
                marginBottom: 22,
              }}
            >
              Instead of relying on slow, state-crossing third-party couriers,
              we run a dedicated in-house rider logistics system. Our delivery
              boys are fully acquainted with the major tech corridors, including
              Sector 18, Sector 62, Sector 50, Sector 137, Sector 76, Greater
              Noida, Noida Expressway, Indirapuram, and Vaishali, allowing us to
              arrive at your door with rapid express delivery.
            </p>

            <div className="seo-loc-heading">Covered Noida Tech Corridors</div>
            <div className="seo-tags-wrap">
              {DELIVERY_CORRIDORS.map((loc) => (
                <Link
                  key={loc}
                  to={CORRIDOR_HUBS[loc]}
                  className="seo-tag"
                  style={{ transition: "var(--transition)" }}
                >
                  {loc}
                </Link>
              ))}
            </div>
          </article>
        </div>

        {/* FAQ Section for Rich Snippet Eligibility */}
        <section style={{ paddingBottom: 48 }}>
          <div className="section-header">
            <span className="editorial-eyebrow">About Vape Shop Noidaa</span>
            <h2 className="section-h2">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={ABOUT_FAQS} defaultOpenIndex={0} />
        </section>

        {/* Bottom Concierge CTA Banner */}
        <div
          className="seo-cta-banner"
          style={{ border: "1px solid var(--border-color)" }}
        >
          <div className="seo-cta-content">
            <div className="seo-cta-badge">Direct Noida Rider Dispatch</div>
            <h3 className="seo-cta-title">
              Ready to Order with Same-Day Delivery?
            </h3>
            <p className="seo-cta-desc">
              Browse our full catalog of authentic disposable vapes, pod
              systems, and NIC Salts with automatic flat 10% OFF and free
              delivery above ₹3,000.
            </p>
          </div>
          <div className="seo-cta-actions">
            <a
              href={buildGenericWaUrl(
                "Hello Vape Shop Noidaa, I want to place a same-day express order."
              )}
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={16} />
              Order on WhatsApp
            </a>
            <Link to="/shop" className="btn btn-secondary">
              Browse Catalog &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
