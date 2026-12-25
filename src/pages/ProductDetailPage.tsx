import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaqAccordion } from "../components/FaqAccordion";
import { WhatsAppIcon } from "../components/Icons";
import { ProductCard } from "../components/ProductCard";
import { SeoHead, SITE_URL } from "../components/SeoHead";
import { useStore } from "../context/StoreContext";
import merchantPolicy from "../data/merchantPolicy.json";
import {
  buildProductWaUrl,
  FREE_DELIVERY_THRESHOLD,
  getProductImageSrc,
} from "../utils/whatsapp";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, addToBag, openBag, showToast } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug),
    [products, slug]
  );

  const [selectedFlavor, setSelectedFlavor] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (product) {
      setSelectedFlavor(product.flavors?.[0] || product.flavor || "Standard");
      setQuantity(1);
    }
  }, [product, slug]);

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (p) =>
          p.id !== product.id &&
          (p.category === product.category || p.brand === product.brand)
      )
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="container" style={{ padding: "80px 32px", textAlign: "center" }}>
        <h1 className="info-h1" style={{ marginBottom: 14 }}>
          {products.length === 0 ? "Loading Edition..." : "Product Not Found"}
        </h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
          {products.length === 0
            ? "Fetching catalog details..."
            : "This item may have been moved or renamed."}
        </p>
        <Link to="/shop" className="btn btn-primary">
          Browse Complete Catalog
        </Link>
      </div>
    );
  }

  const totalAmount = product.price * quantity;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - totalAmount);
  const categoryLabel = product.category.replace(/-/g, " ");
  const discountPct = product.discountPercentage || product.discountPercent || 10;
  const productUrl = `${SITE_URL}/products/${product.slug}`;
  const productImageAbs = `${SITE_URL}${getProductImageSrc(product.image)}`;

  const productSchemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      image: [productImageAbs],
      description: product.description,
      sku: product.id,
      brand: { "@type": "Brand", name: product.brand },
      offers: {
        "@type": "Offer",
        url: productUrl,
        priceCurrency: merchantPolicy.currency,
        price: product.price,
        availability:
          product.stockStatus === "Out of Stock"
            ? "https://schema.org/OutOfStock"
            : "https://schema.org/InStock",
        seller: { "@type": "Organization", name: "Vape Shop Noida" },
        hasMerchantReturnPolicy: merchantPolicy.hasMerchantReturnPolicy,
        shippingDetails: {
          "@type": "OfferShippingDetails",
          shippingRate: {
            "@type": "MonetaryAmount",
            value:
              product.price >= merchantPolicy.freeShippingThreshold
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
  ];
  if (product.faqs && product.faqs.length > 0) {
    productSchemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: product.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  return (
    <div className="container product-page-wrapper">
      <SeoHead
        title={`${product.name} | Buy in Noida (10% OFF) | Vape Shop Noida`}
        description={(product.description || "").slice(0, 158)}
        canonicalPath={`/products/${product.slug}`}
        ogType="product"
        ogImage={getProductImageSrc(product.image)}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: categoryLabel, path: `/collections/${product.category}` },
          { name: product.name, path: `/products/${product.slug}` },
        ]}
        schemas={productSchemas}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <Link to={`/collections/${product.category}`}>{categoryLabel}</Link>
        <span>/</span>
        <span className="current">{product.name}</span>
      </nav>

      <div className="product-detail-grid">
        {/* Left Sticky Studio Image */}
        <div className="product-visual-col">
          <div className="product-image-box">
            <img
              src={getProductImageSrc(product.image)}
              alt={product.name}
              width={440}
              height={440}
              className="product-detail-img"
            />
          </div>
          <div className="trust-micro-badges">
            <div className="micro-badge">Express Noida Dispatch</div>
            <div className="micro-badge">100% QR Verified</div>
            <div className="micro-badge">Flat 10% OFF</div>
          </div>
        </div>

        {/* Right Info & Controls */}
        <div className="product-info-col">
          <span className="info-brand-label">{product.brand}</span>
          <h1 className="info-product-name">{product.name}</h1>

          <div className="info-meta-row">
            <div className="info-price-wrap">
              <span className="info-price">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="info-original-price">
                  ₹{product.originalPrice}
                </span>
              )}
              <span className="discount-badge-tag">{discountPct}% OFF</span>
            </div>
            <span className="info-stock-badge">{product.stockStatus}</span>
          </div>

          <p className="info-short-description">{product.description}</p>

          {(product.flavors?.length ?? 0) > 0 && (
            <div className="info-selectors-wrap">
              <div className="selector-title">Select Flavor</div>
              <div className="flavor-chips-grid">
                {product.flavors.map((flav) => (
                  <button
                    key={flav}
                    type="button"
                    className={`flavor-chip${
                      selectedFlavor === flav ? " active" : ""
                    }`}
                    onClick={() => setSelectedFlavor(flav)}
                  >
                    {flav}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="info-selectors-wrap">
            <div className="selector-title">Quantity</div>
            <div className="prod-qty-row">
              <div className="qty-stepper">
                <button
                  type="button"
                  className="qty-step-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="qty-step-val">{quantity}</span>
                <button
                  type="button"
                  className="qty-step-btn"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <span className="prod-delivery-note">
                {remainingForFree === 0 ? (
                  <span className="free-delivery-unlocked">
                    FREE Express Delivery unlocked!
                  </span>
                ) : (
                  `Add ₹${remainingForFree} more for FREE Express Delivery`
                )}
              </span>
            </div>
          </div>

          <div className="info-checkout-card">
            <p className="checkout-hint">
              Live sealed-box &amp; QR verification photo shared on WhatsApp
              before dispatch.
            </p>
            <div className="prod-cta-stack">
              <button
                type="button"
                className="btn btn-primary full-width"
                onClick={() => {
                  addToBag(product, selectedFlavor, quantity);
                  openBag();
                }}
              >
                + Add to Order Bag
              </button>
              <a
                href={buildProductWaUrl(product, selectedFlavor, quantity)}
                className="btn btn-whatsapp full-width"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} />
                Order on WhatsApp ({discountPct}% OFF)
              </a>
            </div>
          </div>

          <div className="product-share-box">
            <span className="share-title">Share Edition</span>
            <div className="share-buttons">
              <button
                type="button"
                className="share-btn"
                title="Copy product link"
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  showToast("Product link copied to clipboard");
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
              </button>
              <a
                href={buildProductWaUrl(product, selectedFlavor, 1)}
                className="share-btn"
                target="_blank"
                rel="noopener noreferrer"
                title="Share via WhatsApp"
              >
                <WhatsAppIcon size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Features & Technical Specifications */}
      <section className="product-specs-section">
        <h2 className="specs-section-title">Hardware Details &amp; Highlights</h2>
        <div className="tab-panel" style={{ marginBottom: 40 }}>
          <h3>Key Features</h3>
          <ul className="features-list">
            {(product.features || []).map((feat, i) => (
              <li key={i}>{feat}</li>
            ))}
          </ul>
        </div>

        <div className="tab-panel">
          <h3>Technical Specifications</h3>
          <table className="specs-table">
            <tbody>
              {Object.entries(product.specifications || {}).map(([k, v]) => (
                <tr key={k}>
                  <td>{k}</td>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {product.faqs && product.faqs.length > 0 && (
        <section className="product-faq-section">
          <h2 className="specs-section-title">
            Product Frequently Asked Questions
          </h2>
          <FaqAccordion items={product.faqs} />
        </section>
      )}

      {related.length > 0 && (
        <section className="related-products-section">
          <div className="section-header">
            <span className="editorial-eyebrow">Curated Pairings</span>
            <h2 className="section-h2">Complementary Editions</h2>
          </div>
          <div className="products-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
