import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { FaqAccordion } from "../components/FaqAccordion";
import { ProductCard } from "../components/ProductCard";
import { SeoHead, SITE_URL } from "../components/SeoHead";
import { useStore } from "../context/StoreContext";
import collectionsMetaRaw from "../data/collectionsMeta.json";
import { CollectionMeta } from "../types";
import { matchesCollection } from "../utils/whatsapp";

const collectionsMeta = collectionsMetaRaw as Record<string, CollectionMeta>;

const ALL_BRANDS = [
  "Crown Bar",
  "Elf Bar",
  "IGET",
  "IQOS",
  "JUUL",
  "Nasty",
  "Olivebar",
  "Pod Salt",
  "Uwell",
  "Vaporesso",
];

const PUFF_TIERS = [
  { id: "40k+", label: "40,000 – 80,000 Puffs" },
  { id: "15k-35k", label: "15,000 – 35,000 Puffs" },
  { id: "under-15k", label: "Under 15,000 Puffs" },
  { id: "refillable", label: "Refillable / Nic Salts" },
];

export function ShopPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products } = useStore();

  const activeCollection = slug || "shop";
  const meta = collectionsMeta[activeCollection] || collectionsMeta.shop;

  const queryParam = searchParams.get("q") || "";
  const locationParam = searchParams.get("location") || "";

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(25000);
  const [selectedPuffs, setSelectedPuffs] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(24);

  useEffect(() => {
    setVisibleCount(24);
    setSelectedBrands([]);
    setSelectedPuffs([]);
    setMaxPrice(25000);
    setInStockOnly(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeCollection]);

  const baseProducts = useMemo(() => {
    return products.filter((p) => matchesCollection(p, activeCollection));
  }, [products, activeCollection]);

  const filteredProducts = useMemo(() => {
    const q = queryParam.trim().toLowerCase();
    let list = baseProducts.filter((p) => {
      if (q) {
        const hit =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          (p.flavor || "").toLowerCase().includes(q) ||
          (p.description || "").toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (inStockOnly && p.stockStatus === "Out of Stock") return false;
      if (selectedPuffs.length > 0) {
        const puff = p.puffCount || 0;
        const matchesAny = selectedPuffs.some((tier) => {
          if (tier === "40k+") return puff >= 40000;
          if (tier === "15k-35k") return puff >= 15000 && puff < 40000;
          if (tier === "under-15k") return puff > 0 && puff < 15000;
          if (tier === "refillable") return !p.puffCount;
          return false;
        });
        if (!matchesAny) return false;
      }
      return true;
    });

    if (sortBy === "low-high") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      list = [...list].reverse();
    }
    return list;
  }, [
    baseProducts,
    queryParam,
    selectedBrands,
    maxPrice,
    inStockOnly,
    selectedPuffs,
    sortBy,
  ]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const togglePuff = (tier: string) => {
    setSelectedPuffs((prev) =>
      prev.includes(tier) ? prev.filter((t) => t !== tier) : [...prev, tier]
    );
  };

  const clearAll = () => {
    setSelectedBrands([]);
    setMaxPrice(25000);
    setSelectedPuffs([]);
    setInStockOnly(false);
    setSortBy("featured");
    if (queryParam) {
      searchParams.delete("q");
      setSearchParams(searchParams);
    }
  };

  const shownProducts = filteredProducts.slice(0, visibleCount);
  const collectionLabel =
    activeCollection === "shop"
      ? "Shop All Products"
      : activeCollection.replace(/-/g, " ");
  const canonicalPath =
    activeCollection === "shop" ? "/shop" : `/collections/${activeCollection}`;
  const plainDesc =
    meta.descHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 158) ||
    `Shop authentic ${collectionLabel} in Noida with flat 10% OFF and same-day express delivery.`;

  const collectionSchemas = useMemo(() => {
    const list: Record<string, unknown>[] = [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: meta.h1,
        description: plainDesc,
        url: `${SITE_URL}${canonicalPath}`,
      },
    ];
    if (meta.faqCards && meta.faqCards.length > 0) {
      list.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: meta.faqCards.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
    }
    return list;
  }, [meta.h1, meta.faqCards, plainDesc, canonicalPath]);

  const pageTitle = meta.h1.toLowerCase().includes("vape shop noida")
    ? meta.h1
    : `${meta.h1} | Vape Shop Noida`;

  return (
    <div className="container" style={{ paddingBottom: 72 }}>
      <SeoHead
        title={pageTitle}
        description={plainDesc}
        canonicalPath={canonicalPath}
        robots={queryParam || locationParam ? "noindex, follow" : "index, follow"}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Collections", path: "/shop" },
          ...(activeCollection !== "shop"
            ? [{ name: collectionLabel, path: canonicalPath }]
            : []),
        ]}
        schemas={collectionSchemas}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Collections</Link>
        <span>/</span>
        <span className="current">{collectionLabel}</span>
      </nav>

      <section className="category-intro-section">
        <span className="editorial-eyebrow">
          {locationParam
            ? `Same-Day Express Delivery · ${locationParam}`
            : "Curated Collection"}
        </span>
        <h1 className="category-h1">
          {locationParam
            ? `${meta.h1} — ${locationParam}`
            : meta.h1}
        </h1>
        <div
          className="category-seo-description"
          dangerouslySetInnerHTML={{ __html: meta.descHtml }}
        />
        {queryParam && (
          <div
            style={{
              marginTop: 14,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "var(--bg-cream)",
              border: "1px solid var(--camel)",
              padding: "6px 14px",
              fontSize: "0.84rem",
            }}
          >
            <span>
              Search filter: <strong>&ldquo;{queryParam}&rdquo;</strong>
            </span>
            <button
              type="button"
              onClick={clearAll}
              style={{
                cursor: "pointer",
                color: "var(--camel-dark)",
                fontWeight: 700,
              }}
            >
              &times; Clear
            </button>
          </div>
        )}
      </section>

      <button
        type="button"
        className="mobile-filter-toggle-btn"
        onClick={() => setMobileFilterOpen((o) => !o)}
      >
        {mobileFilterOpen ? "Hide Filters" : "Filter Catalog"}
      </button>

      <div className="category-layout-grid">
        <aside
          className={`filter-sidebar${mobileFilterOpen ? " open" : ""}`}
          aria-label="Catalog Filters"
        >
          <div className="sidebar-box">
            <div className="sidebar-header">
              <h2>Filters</h2>
              <button
                type="button"
                className="clear-filters-btn"
                onClick={clearAll}
              >
                Clear All
              </button>
            </div>

            <div className="filter-group">
              <div className="filter-group-title">Brands</div>
              <div className="filter-options-list">
                {ALL_BRANDS.map((brand) => (
                  <label className="custom-checkbox" key={brand}>
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-group-title">Max Price</div>
              <div className="price-slider-wrap">
                <input
                  type="range"
                  min={500}
                  max={25000}
                  step={500}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  aria-label="Maximum Price"
                />
                <div className="price-val-row">
                  <span>Min: ₹500</span>
                  <span className="price-max-badge">Up to ₹{maxPrice}</span>
                </div>
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-group-title">Puff Capacity</div>
              <div className="filter-options-list">
                {PUFF_TIERS.map((tier) => (
                  <label className="custom-checkbox" key={tier.id}>
                    <input
                      type="checkbox"
                      checked={selectedPuffs.includes(tier.id)}
                      onChange={() => togglePuff(tier.id)}
                    />
                    <span>{tier.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-group-title">Availability</div>
              <div className="filter-options-list">
                <label className="custom-checkbox">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                  />
                  <span>In Stock Only</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        <div>
          <div className="grid-sort-bar">
            <div className="results-count">
              <span>{filteredProducts.length}</span> Products Curated
            </div>
            <select
              className="grid-sort-select"
              aria-label="Sort collection"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured Sorting</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>

          {shownProducts.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "56px 24px",
                border: "1px solid var(--border-color)",
                background: "var(--bg-secondary)",
              }}
            >
              <p style={{ marginBottom: 16, color: "var(--text-secondary)" }}>
                No products matched your selected filters.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={clearAll}
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {shownProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {visibleCount < filteredProducts.length && (
            <div className="text-center" style={{ marginTop: 40 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setVisibleCount((c) => c + 24)}
              >
                Load More Products ({filteredProducts.length - visibleCount}{" "}
                remaining)
              </button>
            </div>
          )}
        </div>
      </div>

      {meta.faqCards && meta.faqCards.length > 0 && (
        <section className="category-faq-section">
          <div className="section-header">
            <span className="editorial-eyebrow">Collection Guidance</span>
            <h2 className="section-h2">Frequently Asked Questions</h2>
          </div>
          <FaqAccordion
            items={meta.faqCards.map((f) => ({
              question: f.q,
              answer: f.a,
            }))}
          />
        </section>
      )}
    </div>
  );
}
