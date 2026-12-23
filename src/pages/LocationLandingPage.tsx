import React, { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { FaqAccordion } from "../components/FaqAccordion";
import { WhatsAppIcon } from "../components/Icons";
import { ProductCard } from "../components/ProductCard";
import { SeoHead, SITE_URL } from "../components/SeoHead";
import { useStore } from "../context/StoreContext";
import locationsSeoRaw from "../data/locationsSeo.json";
import { buildGenericWaUrl, WHATSAPP_DISPLAY } from "../utils/whatsapp";

export interface LocationSeoEntry {
  slug: string;
  shortName: string;
  eyebrow: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  lat: number;
  lng: number;
  sectors: string[];
  landmarks: string;
  eta: string;
  localCopy: string;
  faqs: { question: string; answer: string }[];
}

const locationsSeo = locationsSeoRaw as LocationSeoEntry[];

export function LocationLandingPage({ slug }: { slug: string }) {
  const { products } = useStore();
  const loc =
    locationsSeo.find((l) => l.slug === slug) || locationsSeo[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  const featured = useMemo(() => products.slice(0, 8), [products]);
  const otherHubs = useMemo(
    () => locationsSeo.filter((l) => l.slug !== loc.slug),
    [loc.slug]
  );

  const schemas = useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Store",
        name: `Vape Shop Noidaa — ${loc.shortName}`,
        alternateName: [
          `Vape Shop ${loc.shortName}`,
          `Vape Store ${loc.shortName}`,
          "Vape Shop Noida Near Me",
        ],
        url: `${SITE_URL}/${loc.slug}`,
        image: `${SITE_URL}/assets/og-vape-shop.webp`,
        description: loc.metaDescription,
        telephone: "+91 7340477023",
        email: "vapeshop2464@gmail.com",
        priceRange: "₹500 - ₹25000",
        address: {
          "@type": "PostalAddress",
          streetAddress: loc.landmarks,
          addressLocality: loc.shortName,
          addressRegion: "UP",
          postalCode: "201301",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: loc.lat,
          longitude: loc.lng,
        },
        areaServed: loc.sectors,
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: loc.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
    [loc]
  );

  return (
    <div className="info-page-wrapper">
      <SeoHead
        title={loc.title}
        description={loc.metaDescription}
        canonicalPath={`/${loc.slug}`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: loc.shortName, path: `/${loc.slug}` },
        ]}
        schemas={schemas}
      />

      {/* Local Hero Header */}
      <section
        style={{
          background:
            "linear-gradient(100deg, var(--bg-cream) 0%, var(--bg-secondary) 100%)",
          borderBottom: "1px solid var(--border-color)",
          paddingBottom: 52,
        }}
      >
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/shop">Shop</Link>
            <span>/</span>
            <span className="current">{loc.shortName}</span>
          </nav>

          <div style={{ maxWidth: 900, paddingTop: 10 }}>
            <span className="editorial-eyebrow">{loc.eyebrow}</span>
            <h1 className="info-h1" style={{ marginBottom: 18 }}>
              {loc.h1}
            </h1>
            <p
              style={{
                fontSize: "1.04rem",
                lineHeight: 1.78,
                color: "var(--text-secondary)",
                marginBottom: 26,
              }}
            >
              {loc.intro}
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a
                href={buildGenericWaUrl(
                  `Hello Vape Shop Noidaa, I want same-day delivery in ${loc.shortName}. Please share live stock.`
                )}
                className="btn btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} />
                Order in {loc.shortName} ({WHATSAPP_DISPLAY})
              </a>
              <Link to="/shop" className="btn btn-primary">
                Browse All 226+ Products &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Local Logistics & Authenticity Cards */}
      <div className="container" style={{ paddingTop: 52 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
            gap: 24,
            marginBottom: 56,
          }}
        >
          <article
            style={{
              backgroundColor: "var(--bg-dark)",
              color: "var(--text-on-dark)",
              padding: "32px 28px",
              border: "1px solid var(--border-dark)",
            }}
          >
            <span
              className="editorial-eyebrow"
              style={{ color: "var(--camel)" }}
            >
              Local Rider Dispatch
            </span>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.8rem",
                color: "#ffffff",
                marginBottom: 10,
              }}
            >
              {loc.eta}
            </h2>
            <p
              style={{
                fontSize: "0.94rem",
                lineHeight: 1.75,
                color: "#d6d3cb",
                marginBottom: 18,
              }}
            >
              {loc.localCopy}
            </p>
            <p style={{ fontSize: "0.86rem", color: "var(--text-sand)" }}>
              <strong style={{ color: "var(--camel)" }}>Key Landmarks:</strong>{" "}
              {loc.landmarks}
            </p>
          </article>

          <article
            style={{
              backgroundColor: "var(--bg-primary)",
              padding: "32px 28px",
              border: "1px solid var(--border-color)",
            }}
          >
            <span className="editorial-eyebrow">Covered Sectors &amp; Hubs</span>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.8rem",
                marginBottom: 14,
              }}
            >
              Same-Day Delivery Across {loc.shortName}
            </h2>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginBottom: 20,
              }}
            >
              {loc.sectors.map((sec) => (
                <Link
                  key={sec}
                  to={`/shop?location=${encodeURIComponent(sec)}`}
                  style={{
                    fontSize: "0.8rem",
                    padding: "5px 11px",
                    border: "1px solid var(--border-color)",
                    backgroundColor: "var(--bg-secondary)",
                    color: "var(--text-primary)",
                  }}
                >
                  {sec}
                </Link>
              ))}
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link to="/collections/disposable-vape" className="world-link">
                Disposables &rarr;
              </Link>
              <Link to="/collections/pod-kits" className="world-link">
                Pod Kits &rarr;
              </Link>
              <Link to="/collections/nic-salt" className="world-link">
                NIC Salts &rarr;
              </Link>
              <Link to="/about-us" className="world-link">
                E-E-A-T &amp; Quality &rarr;
              </Link>
            </div>
          </article>
        </div>

        {/* Popular In-Stock Products */}
        {featured.length > 0 && (
          <section style={{ marginBottom: 60 }}>
            <div className="section-header">
              <span className="editorial-eyebrow">
                In Stock for {loc.shortName}
              </span>
              <h2 className="section-h2">
                Best Sellers Ready for Same-Day Dispatch
              </h2>
            </div>
            <div className="products-grid">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Local FAQs */}
        <section style={{ marginBottom: 56 }}>
          <div className="section-header">
            <span className="editorial-eyebrow">{loc.shortName} FAQs</span>
            <h2 className="section-h2">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion items={loc.faqs} defaultOpenIndex={0} />
        </section>

        {/* Cross-Link Other Noida Hubs */}
        <section
          style={{
            backgroundColor: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            padding: "28px 26px",
          }}
        >
          <div className="editorial-eyebrow" style={{ marginBottom: 10 }}>
            Nearby Noida &amp; Greater Noida Hubs
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {otherHubs.map((hub) => (
              <Link
                key={hub.slug}
                to={`/${hub.slug}`}
                className="btn btn-secondary"
                style={{ padding: "10px 16px", fontSize: "0.7rem" }}
              >
                {hub.shortName} &rarr;
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
