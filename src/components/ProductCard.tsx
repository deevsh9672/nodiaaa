import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { Product } from "../types";
import {
  buildProductWaUrl,
  getProductImageSrc,
  getSavings,
} from "../utils/whatsapp";
import { EyeIcon, WhatsAppIcon } from "./Icons";

export function ProductCard({ product }: { product: Product }) {
  const { addToBag, openQuickView, settings } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const inStock = product.stockStatus !== "Out of Stock";
  const savings = getSavings(product);

  const handleAdd = () => {
    addToBag(product, product.flavor, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div
      className="product-card"
      data-brand={product.brand}
      data-price={product.price}
      data-puff={product.puffCount ?? "none"}
      data-stock={product.stockStatus}
    >
      <div className="card-top">
        <span
          className={`badge-stock ${
            inStock ? "in-stock-badge" : "out-stock-badge"
          }`}
        >
          {product.stockStatus || "In Stock"}
        </span>
        {product.price >= settings.freeDeliveryThreshold && (
          <span className="badge-free-ship">Free Delivery</span>
        )}
        <Link
          to={`/products/${product.slug}`}
          className="card-image-wrap"
          aria-label={`View ${product.name}`}
        >
          <img
            src={getProductImageSrc(product.image)}
            alt={product.name}
            loading="lazy"
            decoding="async"
            width={300}
            height={300}
            className="card-product-img"
          />
        </Link>
      </div>

      <div className="card-brand">{product.brand}</div>
      <div className="card-title">
        <Link to={`/products/${product.slug}`}>{product.name}</Link>
      </div>

      <div className="card-price-row">
        <span className="card-price">₹{product.price}</span>
        {product.originalPrice > product.price && (
          <span className="card-old-price">₹{product.originalPrice}</span>
        )}
        <span className="card-offer-tag">Save ₹{savings}</span>
      </div>

      <div className="card-action-row">
        <button
          type="button"
          className={`btn-card-action btn-add-bag${justAdded ? " is-added" : ""}`}
          onClick={handleAdd}
          aria-label={`Add ${product.name} to order bag`}
        >
          <span>{justAdded ? "✓ Added" : "+ Add"}</span>
        </button>

        <a
          href={buildProductWaUrl(
            product,
            product.flavor,
            1,
            settings.whatsappNumber
          )}
          className="btn-card-action btn-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Order ${product.name} on WhatsApp`}
        >
          <WhatsAppIcon size={13} />
          <span>Order</span>
        </a>

        <button
          type="button"
          className="btn-card-action btn-quickview"
          onClick={() => openQuickView(product)}
          aria-label={`Quick view ${product.name}`}
        >
          <EyeIcon size={16} />
        </button>
      </div>
    </div>
  );
}
