import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaqAccordion, FaqEntry } from "../components/FaqAccordion";
import { WhatsAppIcon } from "../components/Icons";
import { ProductCard } from "../components/ProductCard";
import { SeoHead, SITE_URL } from "../components/SeoHead";
import { useStore } from "../context/StoreContext";
import { buildGenericWaUrl } from "../utils/whatsapp";

const HERO_SLIDES = [
  {
    href: "/products/olivebar-80k-puffs-frozen-peach-lychee-blackcurrant-vape-shop-delhi",
    badge: "NEW · 80K PUFFS · ₹3,500",
    eyebrowPrice: "₹3,500",
    title: "Olivebar 80K Puffs",
    meta: "₹3,500 · Free Delivery",
    image: "/assets/products/olivebar-80k-puffs.webp",
    alt: "Olivebar 80K Puffs in Noida",
  },
  {
    href: "/products/elfbar-trio-40k-puffs-peach-ice-vape-shop-delhi",
    badge: "TRIPLE FLAVOR · ₹2,800",
    eyebrowPrice: "₹2,800",
    title: "Elfbar Trio 40K Puffs",
    meta: "₹2,800 · Peach Ice",
    image: "/assets/products/elfbar-trio-40k-puffs.webp",
    alt: "Elfbar Trio 40K Puffs in Noida",
  },
  {
    href: "/products/crown-bar-40k-puffs-watermelon-lime-vape-shop-delhi",
    badge: "AL FAKHER · ₹2,800",
    eyebrowPrice: "₹2,800",
    title: "Crown Bar 40K Puffs",
    meta: "₹2,800 · Watermelon Lime",
    image: "/assets/products/crown-bar-40k-puffs.webp",
    alt: "Crown Bar 40K Puffs in Noida",
  },
  {
    href: "/products/uwell-g3-pro-pod-system-vape-shop-delhi",
    badge: "FLAGSHIP KIT · ₹5,000",
    eyebrowPrice: "₹5,000",
    title: "Uwell G3 Pro",
    meta: "₹5,000 · Free Delivery",
    image: "/assets/products/uwell-g3-pro.webp",
    alt: "Uwell G3 Pro Pod Kit in Noida",
  },
];

const AREA_OPTIONS = [
  {
    label: "Central Noida / Sec 18",
    area: "Sector 18 / Film City / Sector 15 Noida",
    ctaShort: "Sector 18",
  },
  {
    label: "Sec 50 & Sec 62",
    area: "Sector 50 / Sector 62 / Sector 63 Noida",
    ctaShort: "Sector 62",
  },
  {
    label: "Noida Expressway",
    area: "Sector 137 / Sector 142 / Sector 93 Expressway",
    ctaShort: "Expressway",
  },
  {
    label: "Noida Extension",
    area: "Gaur City / Sector 76 / Noida Extension",
    ctaShort: "Noida Ext",
  },
  {
    label: "Greater Noida",
    area: "Pari Chowk / Knowledge Park / Alpha & Beta",
    ctaShort: "Greater Noida",
  },
];

const CATEGORY_CARDS = [
  {
    slug: "elf-bar",
    badge: "Signature Edit",
    title: "Elf Bar",
    note: "Dual Mesh & Turbo Mode",
    img: "/assets/products/elfbar-raya-d1-double-mango.webp",
  },
  {
    slug: "iget",
    badge: "Best Seller",
    title: "IGET",
    note: "Up to 50,000 Puffs",
    img: "/assets/products/iget-move-b50000-50k-puffs-2-flavours-in-1-device-1.webp",
  },
  {
    slug: "nasty",
    badge: "Rich Profile",
    title: "Nasty",
    note: "8,500+ Rich Puffs",
    img: "/assets/products/nasty-bar-kiwi-passion-fruit-guava-8500-puffs.webp",
  },
  {
    slug: "lost-mary",
    badge: "Precision Craft",
    title: "Lost Mary",
    note: "Ergonomic Airflow Tech",
    img: "/assets/products/elf-bar-raya-d3-pro-30k-peach-mango-watermelon-ice.webp",
  },
  {
    slug: "pod-kits",
    badge: "Hardware Kits",
    title: "Pod Kits",
    note: "Caliburn & Luxe Series",
    img: "/assets/products/uwell-caliburn-a2s-pod-system-1.webp",
  },
  {
    slug: "disposable-vape",
    badge: "All Disposables",
    title: "Disposable Vape",
    note: "Ready Out Of The Box",
    img: "/assets/products/iqos-terea-purple-wave-vape-shop-uttarakhand.webp",
  },
  {
    slug: "nic-salt",
    badge: "Salts & Juices",
    title: "Nic Salt",
    note: "20mg & 50mg Blends",
    img: "/assets/products/nasty-burst-nic-salts-coffee.webp",
  },
  {
    slug: "accessories",
    badge: "Coils & Pods",
    title: "Accessories",
    note: "Official Replacements",
    img: "/assets/products/vaporesso-luxe-x-replacement-pods.webp",
  },
  {
    slug: "rechargeable-vape",
    badge: "Fast Charge",
    title: "Rechargeable Vape",
    note: "Type-C Extended Life",
    img: "/assets/products/elf-bar-moonnight-40k-blueberry-ice.webp",
  },
];

const HOME_FAQS: FaqEntry[] = [
  {
    question: "How can I order vapes in Noida with the 10% discount?",
    answer:
      'Ordering is effortless. Every listed price already reflects our flat 10% store discount. Click "Order on WhatsApp" on any item to open a prefilled chat with our dispatch desk for instant confirmation, UPI details, and same-day rider dispatch.',
  },
  {
    question: "What is the express delivery time across Noida?",
    answer:
      "We provide same-day express delivery across Sector 18, Sector 50, Sector 62, Sector 76, Sector 137, Noida Expressway, Noida Extension, Gaur City, and Greater Noida sectors.",
  },
  {
    question: "Are all products original and QR verifiable?",
    answer:
      "Yes. Every device is 100% authentic and arrives in a factory-sealed box with an official holographic scratch-and-verify security code redeemable directly on manufacturer portals (Elf Bar, IGET, Lost Mary, Uwell).",
  },
  {
    question: "What payment methods do you accept in Noida?",
    answer:
      "We accept instant UPI payments (Google Pay, PhonePe, Paytm) and direct bank transfers coordinated securely over WhatsApp.",
  },
  {
    question: "Is delivery discreet?",
    answer:
      "Yes. All shipments travel in plain, unmarked protective packaging with zero store branding or exterior labels.",
  },
];

export function HomePage() {
  const { products } = useStore();

  const [slideIdx, setSlideIdx] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);

  const [selectedAreaIdx, setSelectedAreaIdx] = useState(0);
  const [hasChosenArea, setHasChosenArea] = useState(false);

  const [gridSearch, setGridSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("all");
  const [priceSort, setPriceSort] = useState("default");
  const [visibleCount, setVisibleCount] = useState(16);

  useEffect(() => {
    if (sliderPaused) return;
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(id);
  }, [sliderPaused]);

  const activeSlide = HERO_SLIDES[slideIdx];
  const activeArea = AREA_OPTIONS[selectedAreaIdx];

  const filteredProducts = useMemo(() => {
    const q = gridSearch.trim().toLowerCase();
    let list = products.filter((p) => {
      if (brandFilter !== "all" && p.brand !== brandFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.flavor || "").toLowerCase().includes(q) ||
        String(p.puffCount || "").includes(q)
      );
    });

    if (priceSort === "low-high") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (priceSort === "high-low") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, gridSearch, brandFilter, priceSort]);

  const shownProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const homeSchemas = useMemo(
    () => [
      {
        "@context": "https://schema.org",
        "@type": "Store",
        name: "Vape Shop Noida",
        alternateName: [
          "Vape Store Noida",
          "Vape Store in Noida",
          "Vape Shop Noida Near Me",
        ],
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/assets/og-vape-shop.webp`,
        telephone: "+91 7340477023",
        email: "vapeshop2464@gmail.com",
        priceRange: "₹500 - ₹25000",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Sector 18 Market & Sector 62 IT Park",
          addressLocality: "Noida",
          addressRegion: "UP",
          postalCode: "201301",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 28.57,
          longitude: 77.326,
        },
        areaServed: [
          "Noida",
          "Sector 18 Noida",
          "Sector 62 Noida",
          "Noida Expressway",
          "Noida Extension",
          "Greater Noida",
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((f) => ({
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
    <>
      <SeoHead
        title="Vape Shop Noida | Vape Store in Noida Near Me – Same-Day Delivery"
        description="Best vape shop Noida & vape store near me. Order 100% authentic Elf Bar, IGET & pod kits at our vape store in Noida with same-day delivery & flat 10% OFF."
        canonicalPath="/"
        schemas={homeSchemas}
      />
      {/* Hero Editorial Showcase */}
      <section className="hero-section" aria-labelledby="heroTitle">
        <div className="container hero-grid">
          <div className="hero-text-col">
            <div className="hero-eyebrow-row">
              <span className="badge-premium">
                SAME-DAY NOIDA EXPRESS DISPATCH
              </span>
              <span className="hero-edition-counter" id="heroEditionCounter">
                0{slideIdx + 1} / 0{HERO_SLIDES.length} &middot;{" "}
                {activeSlide.eyebrowPrice}
              </span>
            </div>
            <h1 id="heroTitle" className="hero-h1">
              Vape Shop <span className="serif-italic">Noida</span> Reserve
            </h1>
            <p className="hero-subhead">
              100% QR-verified disposable vapes, pod systems &amp; nic salts
              delivered discreetly across Noida, Noida Extension &amp; Greater
              Noida. Enjoy automatic <strong>flat 10% OFF</strong>, live
              sealed-box photos before payment, and{" "}
              <strong>free express delivery on ₹3,000+</strong>.
            </p>
            <div className="hero-actions">
              <a href="#featuredCatalogSection" className="btn btn-primary">
                Shop Best Sellers (10% OFF)
              </a>
              <a
                href={buildGenericWaUrl(
                  "Hello Vape Shop Noida, please share live stock and express delivery details."
                )}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} />
                Instant WhatsApp Order
              </a>
            </div>
            <div className="hero-trust-metrics">
              <div className="metric-chip">
                <span className="metric-dot" /> Same-Day Noida Dispatch
              </div>
              <div className="metric-chip">
                <span className="metric-dot" /> Sealed-Box Photo Before Pay
              </div>
              <div className="metric-chip">
                <span className="metric-dot" /> Free Delivery ₹3,000+
              </div>
            </div>
          </div>

          <div className="hero-visual-col">
            <div
              className="hero-card-display hero-slider"
              id="heroSlider"
              tabIndex={0}
              aria-roledescription="carousel"
              aria-label="Featured Collections"
              onMouseEnter={() => setSliderPaused(true)}
              onMouseLeave={() => setSliderPaused(false)}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft")
                  setSlideIdx((i) => Math.max(0, i - 1));
                if (e.key === "ArrowRight")
                  setSlideIdx((i) => Math.min(HERO_SLIDES.length - 1, i + 1));
              }}
            >
              <div className="hero-floating-sticker" id="heroStickerLabel">
                {activeSlide.badge}
              </div>

              <div className="hero-banner-image-wrap hero-slider-viewport">
                <div
                  className="hero-slider-track"
                  id="heroSliderTrack"
                  style={{
                    transform: `translate3d(-${slideIdx * 100}%, 0, 0)`,
                  }}
                >
                  {HERO_SLIDES.map((slide, i) => (
                    <Link
                      key={slide.href}
                      to={slide.href}
                      className={`hero-slide${i === slideIdx ? " is-active" : ""}`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        className="hero-banner-img hero-slide-img hero-slide-studio"
                        loading={i === 0 ? "eager" : "lazy"}
                        fetchPriority={i === 0 ? "high" : "auto"}
                        decoding="async"
                        width={460}
                        height={460}
                      />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="hero-progress-bar" aria-hidden="true">
                <span
                  className="hero-progress-fill"
                  id="heroProgressFill"
                  style={{
                    width: `${((slideIdx + 1) / HERO_SLIDES.length) * 100}%`,
                  }}
                />
              </div>

              <div className="hero-caption-bar">
                <div className="hero-caption-text" id="heroSlideCaption">
                  <strong>{activeSlide.title}</strong> &middot;{" "}
                  {activeSlide.meta}
                </div>
                <div className="hero-slider-controls">
                  <span className="hero-slide-counter" id="heroSlideCounter">
                    0{slideIdx + 1} / 0{HERO_SLIDES.length}
                  </span>
                  <div
                    className="hero-slider-dots"
                    id="heroSliderDots"
                    role="tablist"
                    aria-label="Choose slide"
                  >
                    {HERO_SLIDES.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`hero-dot-btn${
                          i === slideIdx ? " is-active" : ""
                        }`}
                        role="tab"
                        aria-selected={i === slideIdx}
                        aria-label={`Slide ${i + 1}`}
                        onClick={() => setSlideIdx(i)}
                      />
                    ))}
                  </div>
                  <div className="hero-nav-arrows">
                    <button
                      type="button"
                      className="hero-nav-btn"
                      id="heroPrevBtn"
                      aria-label="Previous slide"
                      disabled={slideIdx === 0}
                      onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                    >
                      &larr;
                    </button>
                    <button
                      type="button"
                      className="hero-nav-btn"
                      id="heroNextBtn"
                      aria-label="Next slide"
                      disabled={slideIdx === HERO_SLIDES.length - 1}
                      onClick={() =>
                        setSlideIdx((i) =>
                          Math.min(HERO_SLIDES.length - 1, i + 1)
                        )
                      }
                    >
                      &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Heritage Trust Strip */}
      <section className="trust-badges-section" aria-label="Store Benefits">
        <div className="container">
          <h2 className="visually-hidden">Our Store Benefits</h2>
          <div className="badges-grid">
            <div className="badge-card">
              <div className="badge-icon-line">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <h3>100% Authentic Vapes</h3>
              <p>Direct from official manufacturers with QR scratch verification</p>
            </div>

            <div className="badge-card">
              <div className="badge-icon-line">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </div>
              <h3>Express Noida Delivery</h3>
              <p>
                Rapid same-day delivery across Sector 18, Sector 62, Noida
                Expressway &amp; Greater Noida
              </p>
            </div>

            <div className="badge-card">
              <div className="badge-icon-line">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
              </div>
              <h3>Discreet Packaging</h3>
              <p>100% private, unmarked protective packaging</p>
            </div>

            <div className="badge-card">
              <div className="badge-icon-line">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M14.5 9a2.5 2.5 0 0 0-5 0c0 2 5 2 5 4a2.5 2.5 0 0 1-5 0" />
                  <line x1="12" y1="6" x2="12" y2="18" />
                </svg>
              </div>
              <h3>Flat 10% OFF Savings</h3>
              <p>
                Flat 10% discount automatically applied on all devices &amp;
                salts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Dispatch Desk / Area Checker */}
      <section
        className="area-checker-section"
        aria-label="Check Same-Day Express Delivery Availability"
      >
        <div className="container">
          <div className="area-checker-box">
            <div className="area-checker-copy">
              <span className="area-checker-eyebrow">Live Dispatch Desk</span>
              <h2 className="area-checker-title">
                Check Same-Day Delivery in Your Noida Area
              </h2>
              <p className="area-checker-sub" id="areaCheckerStatus">
                {hasChosenArea ? (
                  <>
                    <strong>
                      Same-Day Rider Dispatch Ready for {activeArea.area}
                    </strong>{" "}
                    &middot; Live QR seal photo shared before payment &middot;
                    Free delivery above ₹3,000.
                  </>
                ) : (
                  <>
                    Orders placed now qualify for same-day discreet delivery.
                    Free shipping on ₹3,000+ &middot; Live QR seal photo shared
                    before payment.
                  </>
                )}
              </p>
            </div>
            <div className="area-checker-controls">
              <div className="area-pills-row" id="areaQuickPills">
                {AREA_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`area-pill-btn${
                      idx === selectedAreaIdx ? " is-selected" : ""
                    }`}
                    onClick={() => {
                      setSelectedAreaIdx(idx);
                      setHasChosenArea(true);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <a
                href={buildGenericWaUrl(
                  `Hello Vape Shop Noida, I want same-day delivery in ${activeArea.area}. Please share live stock.`
                )}
                className="btn btn-whatsapp area-checker-cta"
                id="areaCheckerWaBtn"
                target="_blank"
                rel="noopener noreferrer"
              >
                {hasChosenArea
                  ? `Order in ${activeArea.ctaShort} →`
                  : "Order in Selected Area →"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Noida Catalog */}
      <section
        className="products-section"
        id="featuredCatalogSection"
        aria-labelledby="prodGridTitle"
      >
        <div className="container">
          <div className="section-header">
            <span className="editorial-eyebrow">
              New Arrivals &amp; Best Sellers
            </span>
            <h2 id="prodGridTitle" className="section-h2">
              Featured Noida Catalog (Flat 10% OFF)
            </h2>
            <p className="section-p">
              Tap <strong>+ Add</strong> to build a multi-item bag and unlock{" "}
              <strong>FREE Express Delivery above ₹3,000</strong>, or click{" "}
              <strong>Order</strong> for instant WhatsApp dispatch.
            </p>

            <div className="filter-header-controls">
              <div className="filter-search-wrap">
                <input
                  type="text"
                  id="gridSearchInput"
                  placeholder="Filter by brand, flavor, or puff count..."
                  aria-label="Filter products instantly"
                  value={gridSearch}
                  onChange={(e) => setGridSearch(e.target.value)}
                />
              </div>
              <div className="filter-select-wrap">
                <select
                  id="gridBrandFilter"
                  aria-label="Filter by brand"
                  value={brandFilter}
                  onChange={(e) => setBrandFilter(e.target.value)}
                >
                  <option value="all">All Brands</option>
                  <option value="IQOS">IQOS</option>
                  <option value="Olivebar">Olivebar</option>
                  <option value="Elf Bar">Elf Bar</option>
                  <option value="Crown Bar">Crown Bar</option>
                  <option value="Uwell">Uwell</option>
                  <option value="IGET">IGET</option>
                  <option value="Lost Mary">Lost Mary</option>
                  <option value="Nasty">Nasty</option>
                  <option value="Vaporesso">Vaporesso</option>
                  <option value="Geekvape">Geekvape</option>
                  <option value="VGOD">VGOD</option>
                  <option value="Tokyo Juice">Tokyo Juice</option>
                </select>
                <select
                  id="gridPriceSort"
                  aria-label="Sort by price"
                  value={priceSort}
                  onChange={(e) => setPriceSort(e.target.value)}
                >
                  <option value="default">Default Sorting</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {shownProducts.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "48px 20px",
                border: "1px solid var(--border-color)",
                background: "var(--bg-secondary)",
              }}
            >
              <p style={{ marginBottom: 14, color: "var(--text-secondary)" }}>
                No matching products found in this view.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setGridSearch("");
                  setBrandFilter("all");
                  setPriceSort("default");
                }}
              >
                Reset Catalog Filters
              </button>
            </div>
          ) : (
            <div className="products-grid" id="homepageProductsGrid">
              {shownProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div
            className="shop-all-footer-cta"
            style={{
              display: "flex",
              gap: 16,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {hasMore && (
              <button
                type="button"
                className="btn btn-primary"
                id="loadMoreHomeProductsBtn"
                onClick={() => setVisibleCount((c) => c + 16)}
              >
                Load More Editions
              </button>
            )}
            <Link to="/shop" className="btn btn-secondary">
              View Complete Catalog &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Curated Worlds Band */}
      <section className="worlds-section" aria-label="Curated Worlds">
        <div className="container">
          <div className="section-header">
            <span className="editorial-eyebrow">Worlds</span>
            <h2 className="section-h2">Crafted Around Your Everyday Rhythm</h2>
            <p className="section-p">
              Discover clean flavor architectures engineered for effortless
              portability, refinement, and reliable battery endurance.
            </p>
          </div>
          <div className="worlds-grid">
            <article className="world-card">
              <div>
                <div className="world-index">01 &middot; The All-Day Edit</div>
                <h3 className="world-title">High-Puff Disposables</h3>
                <p className="world-desc">
                  Dual-mesh precision airflow devices from IGET, Elf Bar Raya
                  D2/D3, and Lost Mary—ready out of the box with zero
                  maintenance.
                </p>
              </div>
              <Link to="/collections/disposable-vape" className="world-link">
                Shop Disposables &rarr;
              </Link>
            </article>
            <article className="world-card">
              <div>
                <div className="world-index">02 &middot; Precision Hardware</div>
                <h3 className="world-title">Refillable Pod Systems</h3>
                <p className="world-desc">
                  Sleek anodized alloy devices from Uwell Caliburn and Vaporesso
                  engineered for sustainable draw-activated satisfaction.
                </p>
              </div>
              <Link to="/collections/pod-kits" className="world-link">
                Shop Pod Kits &rarr;
              </Link>
            </article>
            <article className="world-card">
              <div>
                <div className="world-index">03 &middot; Signature Blends</div>
                <h3 className="world-title">Imported Nic Salts</h3>
                <p className="world-desc">
                  Balanced 20mg, 35mg, and 50mg formulations from Nasty Juice,
                  VGOD, and Pod Salt crafted for pure, clean throat comfort.
                </p>
              </div>
              <Link to="/collections/nic-salt" className="world-link">
                Shop Nic Salts &rarr;
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="categories-section" aria-labelledby="catsTitle">
        <div className="container">
          <div className="section-header">
            <span className="editorial-eyebrow">Explore</span>
            <h2 id="catsTitle" className="section-h2">
              Shop by Category in Noida
            </h2>
            <p className="section-p">
              Curated collections of flagship disposables, refillable pod kits,
              and imported nicotine salt formulations delivered discreetly.
            </p>
          </div>
          <div className="categories-scroll-grid">
            {CATEGORY_CARDS.map((cat) => (
              <Link
                key={cat.slug}
                to={`/collections/${cat.slug}`}
                className="modern-category-card"
                aria-label={`Browse ${cat.title} collection`}
              >
                <div className="cat-card-badge">{cat.badge}</div>
                <div className="cat-card-image-wrap">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    loading="lazy"
                    decoding="async"
                    width={200}
                    height={200}
                    className="cat-card-img"
                  />
                </div>
                <div className="cat-card-content">
                  <div className="cat-card-title">{cat.title}</div>
                  <span className="cat-card-note">{cat.note}</span>
                  <span className="cat-card-cta">Explore Collection &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Philosophy & Noida Logistics Banner */}
      <section
        className="seo-longform-section"
        aria-labelledby="seoSectionTitle"
      >
        <div className="container">
          <div className="seo-content-box">
            <div className="seo-header">
              <div className="seo-badge">
                <span className="seo-badge-dot" />
                <span>
                  The Vape Shop Noida Standard &middot; Craft &amp; Dispatch
                </span>
              </div>
              <h2 id="seoSectionTitle" className="seo-h2">
                Quiet Luxury &amp; Express Delivery in Noida, Expressway &amp;
                Greater Noida
              </h2>
              <p className="seo-lead">
                <strong>Vape Shop Noida</strong> stands for unwavering
                authenticity: factory-sealed devices, scannable manufacturer
                scratch-QR codes, transparent flat 10% savings across every
                item, and discreet same-day rider dispatch across{" "}
                <strong>Noida, Noida Extension &amp; Greater Noida</strong>.
              </p>

              <div className="seo-highlights-bar">
                <div className="seo-highlight-item">
                  <span className="seo-highlight-icon">&#9889;</span>
                  <div className="seo-highlight-text">
                    <strong>Same-Day Dispatch</strong>
                    <span>Express across Noida</span>
                  </div>
                </div>
                <div className="seo-highlight-item">
                  <span className="seo-highlight-icon">&#128737;</span>
                  <div className="seo-highlight-text">
                    <strong>100% Authentic</strong>
                    <span>Official QR Verification</span>
                  </div>
                </div>
                <div className="seo-highlight-item">
                  <span className="seo-highlight-icon">&#127991;</span>
                  <div className="seo-highlight-text">
                    <strong>Flat 10% Off</strong>
                    <span>Applied Across Catalog</span>
                  </div>
                </div>
                <div className="seo-highlight-item">
                  <span className="seo-highlight-icon">&#128274;</span>
                  <div className="seo-highlight-text">
                    <strong>18+ Age Verified</strong>
                    <span>Discreet Plain Packaging</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="seo-cards-grid">
              <article className="seo-card">
                <div className="seo-card-header">
                  <div className="seo-card-icon-wrap">&#128205;</div>
                  <div className="seo-card-title-group">
                    <span className="seo-card-label">Hyperlocal Coverage</span>
                    <h3 className="seo-card-h3">
                      Express Noida Micro-Hubs
                    </h3>
                  </div>
                </div>
                <div className="seo-card-body">
                  <p className="seo-p">
                    Looking for a trusted <em>&quot;vape shop Noida&quot;</em>,{" "}
                    <em>&quot;vape store in Noida&quot;</em>,{" "}
                    <em>&quot;vape store Noida&quot;</em>, or a fast{" "}
                    <em>&quot;vape shop near me&quot;</em> /{" "}
                    <em>&quot;vape store near me&quot;</em>? As the top-rated{" "}
                    <strong>vape shop Noida near me</strong>, our dedicated
                    rider corridors deliver sealed orders same day across every
                    Noida sector.
                  </p>

                  <div className="seo-loc-group">
                    <div className="seo-loc-heading">
                      Central &amp; North Noida
                    </div>
                    <div className="seo-tags-wrap">
                      {[
                        "Sector 18",
                        "Sector 15",
                        "Sector 16",
                        "Film City",
                        "Sector 22",
                        "Sector 37",
                        "Sector 50",
                        "Sector 52",
                        "Sector 62",
                        "Sector 63",
                      ].map((t) => (
                        <span className="seo-tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="seo-loc-group">
                    <div className="seo-loc-heading">
                      Noida Expressway Corridors
                    </div>
                    <div className="seo-tags-wrap">
                      {[
                        "Sector 93",
                        "Sector 104",
                        "Sector 110",
                        "Sector 128",
                        "Sector 135",
                        "Sector 137",
                        "Sector 142",
                        "Sector 150",
                      ].map((t) => (
                        <span className="seo-tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="seo-loc-group">
                    <div className="seo-loc-heading">
                      Noida Ext, Greater Noida &amp; Border
                    </div>
                    <div className="seo-tags-wrap">
                      {[
                        "Sector 75",
                        "Sector 76",
                        "Sector 78",
                        "Gaur City",
                        "Noida Extension",
                        "Pari Chowk",
                        "Knowledge Park",
                        "Alpha 1 & 2",
                        "Indirapuram",
                        "Vaishali",
                      ].map((t) => (
                        <span className="seo-tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      paddingTop: 14,
                      borderTop: "1px solid var(--border-dark)",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px 18px",
                    }}
                  >
                    <Link
                      to="/vape-shop-noida"
                      style={{
                        color: "var(--camel)",
                        textDecoration: "underline",
                        fontSize: "0.84rem",
                      }}
                    >
                      Vape Shop Noida Hub &rarr;
                    </Link>
                    <Link
                      to="/vape-shop-greater-noida"
                      style={{
                        color: "var(--camel)",
                        textDecoration: "underline",
                        fontSize: "0.84rem",
                      }}
                    >
                      Vape Shop Greater Noida &rarr;
                    </Link>
                    <Link
                      to="/vape-shop-noida-extension"
                      style={{
                        color: "var(--camel)",
                        textDecoration: "underline",
                        fontSize: "0.84rem",
                      }}
                    >
                      Noida Extension &rarr;
                    </Link>
                    <Link
                      to="/vape-shop-sector-50-noida"
                      style={{
                        color: "var(--camel)",
                        textDecoration: "underline",
                        fontSize: "0.84rem",
                      }}
                    >
                      Sector 50 &amp; 76 &rarr;
                    </Link>
                    <Link
                      to="/vape-shop-indirapuram-vaishali"
                      style={{
                        color: "var(--camel)",
                        textDecoration: "underline",
                        fontSize: "0.84rem",
                      }}
                    >
                      Indirapuram &amp; Vaishali &rarr;
                    </Link>
                    <Link
                      to="/vape-shop-sector-15-noida"
                      style={{
                        color: "var(--camel)",
                        textDecoration: "underline",
                        fontSize: "0.84rem",
                      }}
                    >
                      Sector 15 &amp; Botanical Garden &rarr;
                    </Link>
                  </div>
                </div>
              </article>

              <article className="seo-card">
                <div className="seo-card-header">
                  <div className="seo-card-icon-wrap">&#10003;</div>
                  <div className="seo-card-title-group">
                    <span className="seo-card-label">
                      Absolute Authenticity
                    </span>
                    <h3 className="seo-card-h3">
                      100% Genuine &amp; QR Verifiable
                    </h3>
                  </div>
                </div>
                <div className="seo-card-body">
                  <p className="seo-p">
                    At <strong>Vape Shop Noida</strong>, every unit comes
                    directly through authorized brand channels—eliminating
                    grey-market clones and protecting flavor integrity.{" "}
                    <Link
                      to="/about-us"
                      style={{
                        color: "var(--camel)",
                        textDecoration: "underline",
                      }}
                    >
                      Read our E-E-A-T &amp; quality guarantee &rarr;
                    </Link>
                  </p>
                  <div className="seo-feature-list">
                    <div className="seo-feature-item">
                      <span className="seo-feature-check">&#10003;</span>
                      <div>
                        <strong>Official Holographic Seals</strong>
                        <span>
                          Factory-sealed boxes with tamper-proof brand holograms
                          on every unit.
                        </span>
                      </div>
                    </div>
                    <div className="seo-feature-item">
                      <span className="seo-feature-check">&#10003;</span>
                      <div>
                        <strong>Instant Scratch QR Validation</strong>
                        <span>
                          Verify directly on official brand portals (Elfbar,
                          IGET, Lost Mary) before use.
                        </span>
                      </div>
                    </div>
                    <div className="seo-feature-item">
                      <span className="seo-feature-check">&#10003;</span>
                      <div>
                        <strong>Climate-Controlled Warehousing</strong>
                        <span>
                          Maintained at regulated temperatures to preserve flavor
                          profiles and battery longevity.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              <article className="seo-card">
                <div className="seo-card-header">
                  <div className="seo-card-icon-wrap">&#9733;</div>
                  <div className="seo-card-title-group">
                    <span className="seo-card-label">Global Reserve</span>
                    <h3 className="seo-card-h3">
                      Flagship Houses with 10% Savings
                    </h3>
                  </div>
                </div>
                <div className="seo-card-body">
                  <p className="seo-p">
                    An automatic <strong>10% flat discount</strong> applies
                    across our curated house portfolio:
                  </p>
                  <div className="seo-brand-rows">
                    <div className="seo-brand-row">
                      <div className="seo-brand-badge">IGET Series</div>
                      <div className="seo-brand-info">
                        <strong>
                          IGET Bar 3500, Legend 4000, Move B50000 &amp; Soul
                        </strong>
                        <span>
                          Metal-chassis disposables, dual-flavor toggles, and
                          precision mesh coils.
                        </span>
                      </div>
                    </div>
                    <div className="seo-brand-row">
                      <div className="seo-brand-badge">Elf Bar Collection</div>
                      <div className="seo-brand-info">
                        <strong>
                          Elf Bar Pi9000, Raya D1/D2/D3 Pro &amp; MoonNight 40K
                        </strong>
                        <span>
                          Digital LED displays, adjustable airflow, and fast USB
                          Type-C recharging.
                        </span>
                      </div>
                    </div>
                    <div className="seo-brand-row">
                      <div className="seo-brand-badge">Pod Systems &amp; Salts</div>
                      <div className="seo-brand-info">
                        <strong>
                          Uwell Caliburn, Vaporesso Luxe, Nasty &amp; Pod Salt
                        </strong>
                        <span>
                          Precision refillable kits, spare pods, and
                          international salt formulations.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              <article className="seo-card">
                <div className="seo-card-header">
                  <div className="seo-card-icon-wrap">&#9993;</div>
                  <div className="seo-card-title-group">
                    <span className="seo-card-label">Concierge Order</span>
                    <h3 className="seo-card-h3">
                      Seamless 4-Step WhatsApp Dispatch
                    </h3>
                  </div>
                </div>
                <div className="seo-card-body">
                  <p className="seo-p">
                    No lengthy checkout forms. Connect directly with our Noida
                    desk via WhatsApp:
                  </p>
                  <div className="seo-steps-grid">
                    <div className="seo-step-box">
                      <div className="seo-step-num">Step 01</div>
                      <strong>Select Device</strong>
                      <p>
                        Click Order on WhatsApp to send exact product and flavor
                        details.
                      </p>
                    </div>
                    <div className="seo-step-box">
                      <div className="seo-step-num">Step 02</div>
                      <strong>Live Stock Photo</strong>
                      <p>
                        Our team confirms stock immediately and shares sealed
                        box verification.
                      </p>
                    </div>
                    <div className="seo-step-box">
                      <div className="seo-step-num">Step 03</div>
                      <strong>Flat 10% Off &amp; UPI</strong>
                      <p>
                        Discount applied automatically. Pay easily via GPay,
                        PhonePe, or UPI.
                      </p>
                    </div>
                    <div className="seo-step-box">
                      <div className="seo-step-num">Step 04</div>
                      <strong>Discreet Delivery</strong>
                      <p>
                        Arrives in unmarked protective packaging with 18+ age
                        verification.
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <div className="seo-cta-banner">
              <div className="seo-cta-content">
                <div className="seo-cta-badge">
                  Same-Day Noida Concierge
                </div>
                <h3 className="seo-cta-title">
                  Seeking a Specific Flavor or Model?
                </h3>
                <p className="seo-cta-desc">
                  Connect with our store specialists on WhatsApp for tailored
                  recommendations, live availability checks, and rapid dispatch.
                </p>
              </div>
              <div className="seo-cta-actions">
                <a
                  href={buildGenericWaUrl(
                    "Hello Vape Shop Noida, I would like to inquire about express delivery and available stock."
                  )}
                  className="btn btn-whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp (10% OFF)
                </a>
                <Link to="/shop" className="btn btn-secondary">
                  Explore Full Catalog &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Journal Section */}
      <section
        className="journal-home-section"
        aria-labelledby="journalHomeTitle"
      >
        <div className="container">
          <div className="section-header">
            <span className="editorial-eyebrow">The Journal</span>
            <h2 id="journalHomeTitle" className="section-h2">
              Notes on Hardware, Flavors &amp; Delivery
            </h2>
            <p className="section-p">
              Independent buying guides, scratch-QR authentication checks, and
              care advice for adult vapers in Noida.
            </p>
          </div>
          <div className="blog-grid">
            <article className="blog-card">
              <div className="blog-card-meta">
                <span>Shopping Guide</span>
                <span>July 15, 2026</span>
              </div>
              <h3 className="blog-card-title">
                <Link to="/blogs/best-vape-shop-delhi">
                  Best Vape Shop Noida - Where to Buy Authentic Vapes
                </Link>
              </h3>
              <p className="blog-card-desc">
                Looking for the best vape shop in Noida? Learn where to buy
                authentic Elf Bar, IGET, and pod kit...
              </p>
              <Link to="/blogs/best-vape-shop-delhi" className="blog-card-link">
                Read Article &rarr;
              </Link>
            </article>

            <article className="blog-card">
              <div className="blog-card-meta">
                <span>Vaping Guides</span>
                <span>July 10, 2026</span>
              </div>
              <h3 className="blog-card-title">
                <Link to="/blogs/disposable-vape-guide">
                  Disposable Vape Guide - Everything a Beginner Needs to Know
                </Link>
              </h3>
              <p className="blog-card-desc">
                New to disposable vapes? Read our guide on puff counts,
                rechargeable vapes, and how to choose the ri...
              </p>
              <Link
                to="/blogs/disposable-vape-guide"
                className="blog-card-link"
              >
                Read Article &rarr;
              </Link>
            </article>

            <article className="blog-card">
              <div className="blog-card-meta">
                <span>Reviews</span>
                <span>July 8, 2026</span>
              </div>
              <h3 className="blog-card-title">
                <Link to="/blogs/elf-bar-review">
                  Elf Bar Review - Are the Pi9000 &amp; BC5000 Worth It?
                </Link>
              </h3>
              <p className="blog-card-desc">
                Read our comprehensive Elf Bar review. Learn about the
                performance of the Elf Bar Pi9000 and BC5000,...
              </p>
              <Link to="/blogs/elf-bar-review" className="blog-card-link">
                Read Article &rarr;
              </Link>
            </article>
          </div>
          <div className="text-center" style={{ marginTop: 36 }}>
            <Link to="/blogs" className="btn btn-secondary">
              Read All Guides &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="faq-section" aria-labelledby="faqTitle">
        <div className="container">
          <div className="section-header">
            <span className="editorial-eyebrow">Assistance</span>
            <h2 id="faqTitle" className="section-h2">
              Frequently Asked Questions
            </h2>
            <p className="section-p">
              Everything you need to know about Noida express delivery, 10%
              savings, authenticity checks, and discreet packaging.
            </p>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>
    </>
  );
}
