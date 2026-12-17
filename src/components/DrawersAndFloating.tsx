import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import {
  buildBagWaUrl,
  buildGenericWaUrl,
  buildProductWaUrl,
  getProductImageSrc,
  getSavings,
} from "../utils/whatsapp";
import { BagIcon, HomeIcon, WhatsAppIcon } from "./Icons";

export function DrawersAndFloating() {
  const {
    products,
    bag,
    bagCount,
    bagSubtotal,
    addToBag,
    updateBagQuantity,
    removeFromBag,
    isBagOpen,
    openBag,
    closeBag,
    quickViewProduct,
    closeQuickView,
    openMobileMenu,
    toastMessage,
    settings,
    recordOrder,
  } = useStore();

  const [qvFlavor, setQvFlavor] = useState("");
  const [qvQty, setQvQty] = useState(1);

  const [customerName, setCustomerName] = useState("");
  const [customerArea, setCustomerArea] = useState("Sector 18 / Film City / Sector 15");
  const [customerAddress, setCustomerAddress] = useState("");

  useEffect(() => {
    if (quickViewProduct) {
      setQvFlavor(quickViewProduct.flavors?.[0] || quickViewProduct.flavor || "Standard");
      setQvQty(1);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeBag();
        closeQuickView();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const freeThreshold = settings.freeDeliveryThreshold;
  const deliveryFee =
    bagSubtotal === 0 || bagSubtotal >= freeThreshold
      ? 0
      : settings.expressDeliveryFee;
  const remainingForFree = Math.max(0, freeThreshold - bagSubtotal);
  const meterPercent = Math.min(
    100,
    Math.round((bagSubtotal / Math.max(1, freeThreshold)) * 100)
  );

  const upsells = products
    .filter(
      (p) =>
        p.price <= 3000 &&
        !bag.some((item) => item.product.id === p.id)
    )
    .slice(0, 3);

  return (
    <>
      {/* Quick View Drawer */}
      <div
        className={`quickview-drawer${quickViewProduct ? " open" : ""}`}
        id="quickViewDrawer"
        aria-hidden={!quickViewProduct}
        role="dialog"
        aria-label="Product Quick View"
      >
        <div className="drawer-header">
          <div className="drawer-title">Quick View</div>
          <button
            type="button"
            className="close-drawer"
            id="closeQuickView"
            aria-label="Close panel"
            onClick={closeQuickView}
          >
            &times;
          </button>
        </div>

        <div className="drawer-content" id="quickViewContent">
          {quickViewProduct && (
            <div>
              <div
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  padding: 20,
                  marginBottom: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  aspectRatio: "1 / 1",
                }}
              >
                <img
                  src={getProductImageSrc(quickViewProduct.image)}
                  alt={quickViewProduct.name}
                  style={{
                    maxHeight: 260,
                    width: "auto",
                    objectFit: "contain",
                    mixBlendMode: "multiply",
                  }}
                />
              </div>

              <span className="info-brand-label">{quickViewProduct.brand}</span>
              <h3
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.65rem",
                  marginBottom: 10,
                }}
              >
                {quickViewProduct.name}
              </h3>

              <div
                className="card-price-row"
                style={{ marginBottom: 14 }}
              >
                <span className="card-price" style={{ fontSize: "1.35rem" }}>
                  ₹{quickViewProduct.price}
                </span>
                {quickViewProduct.originalPrice > quickViewProduct.price && (
                  <span className="card-old-price">
                    ₹{quickViewProduct.originalPrice}
                  </span>
                )}
                <span className="card-offer-tag">
                  Save ₹{getSavings(quickViewProduct)}
                </span>
              </div>

              <p
                style={{
                  fontSize: "0.88rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.65,
                  marginBottom: 18,
                }}
              >
                {quickViewProduct.description}
              </p>

              {(quickViewProduct.flavors?.length ?? 0) > 0 && (
                <div style={{ marginBottom: 18 }}>
                  <div className="selector-title">Select Flavor</div>
                  <div className="flavor-chips-grid">
                    {quickViewProduct.flavors.map((flav) => (
                      <button
                        type="button"
                        key={flav}
                        className={`flavor-chip${
                          qvFlavor === flav ? " active" : ""
                        }`}
                        onClick={() => setQvFlavor(flav)}
                      >
                        {flav}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="prod-qty-row" style={{ marginBottom: 18 }}>
                <div className="qty-stepper">
                  <button
                    type="button"
                    className="qty-step-btn"
                    onClick={() => setQvQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="qty-step-val">{qvQty}</span>
                  <button
                    type="button"
                    className="qty-step-btn"
                    onClick={() => setQvQty((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <span className="prod-delivery-note">
                  {quickViewProduct.price * qvQty >= freeThreshold ? (
                    <span className="free-delivery-unlocked">
                      FREE Express Delivery unlocked!
                    </span>
                  ) : (
                    `Add ₹${
                      freeThreshold - quickViewProduct.price * qvQty
                    } more for FREE delivery`
                  )}
                </span>
              </div>

              <div className="prod-cta-stack">
                <button
                  type="button"
                  className="btn btn-primary full-width"
                  onClick={() => {
                    addToBag(quickViewProduct, qvFlavor, qvQty);
                    openBag();
                  }}
                >
                  + Add to Order Bag
                </button>
                <a
                  href={buildProductWaUrl(
                    quickViewProduct,
                    qvFlavor,
                    qvQty,
                    settings.whatsappNumber
                  )}
                  className="btn btn-whatsapp full-width"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={15} />
                  Order on WhatsApp (10% OFF)
                </a>
                <Link
                  to={`/products/${quickViewProduct.slug}`}
                  className="btn btn-secondary full-width"
                  onClick={closeQuickView}
                >
                  View Full Details &rarr;
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <div
        className={`drawer-overlay${quickViewProduct ? " open" : ""}`}
        id="drawerOverlay"
        onClick={closeQuickView}
      />

      {/* Order Bag Drawer */}
      <div
        className={`quickview-drawer order-bag-drawer${isBagOpen ? " open" : ""}`}
        id="orderBagDrawer"
        aria-hidden={!isBagOpen}
        role="dialog"
        aria-label="Your Order Bag"
      >
        <div className="drawer-header">
          <div>
            <div className="drawer-title">
              Your Order Bag (<span id="bagDrawerTitleCount">{bagCount}</span>)
            </div>
            <div className="drawer-subtitle">
              Free Express Delivery ₹{freeThreshold}+ &middot; Noida
            </div>
          </div>
          <button
            type="button"
            className="close-drawer"
            id="closeBagDrawer"
            aria-label="Close bag panel"
            onClick={closeBag}
          >
            &times;
          </button>
        </div>

        <div className="drawer-content" id="orderBagContent">
          <div className="bag-delivery-meter">
            <div className="bag-meter-text">
              {bagSubtotal >= freeThreshold ? (
                <strong className="free-delivery-unlocked">
                  ✓ FREE Same-Day Express Delivery Unlocked!
                </strong>
              ) : (
                <>
                  Add <strong>₹{remainingForFree}</strong> more to unlock{" "}
                  <strong>FREE Express Delivery</strong> across Noida
                </>
              )}
            </div>
            <div className="bag-meter-bar">
              <span
                className={`bag-meter-fill${
                  bagSubtotal >= freeThreshold ? " is-unlocked" : ""
                }`}
                style={{ width: `${meterPercent}%` }}
              />
            </div>
          </div>

          {bag.length === 0 ? (
            <div className="bag-empty-box">
              <div className="bag-empty-title">Your Order Bag is Empty</div>
              <p className="bag-empty-sub">
                Add disposable vapes, pod kits, or nic salts to unlock flat 10%
                savings and instant WhatsApp checkout.
              </p>
              <Link
                to="/shop"
                className="btn btn-primary"
                style={{ marginTop: 14 }}
                onClick={closeBag}
              >
                Explore Catalog
              </Link>
            </div>
          ) : (
            <>
              <div className="bag-section-label">Selected Editions</div>
              <div className="bag-items-list">
                {bag.map((item) => (
                  <div
                    className="bag-item-row"
                    key={`${item.product.id}-${item.flavor}`}
                  >
                    <img
                      src={getProductImageSrc(item.product.image)}
                      alt={item.product.name}
                      width={56}
                      height={56}
                      className="bag-item-thumb"
                    />
                    <div className="bag-item-details">
                      <div className="bag-item-title">{item.product.name}</div>
                      <div className="bag-item-flavor">Flavor: {item.flavor}</div>
                      <div className="bag-item-bottom">
                        <div className="bag-qty-controls">
                          <button
                            type="button"
                            className="bag-qty-btn"
                            onClick={() =>
                              updateBagQuantity(
                                item.product.id,
                                item.flavor,
                                item.quantity - 1
                              )
                            }
                          >
                            −
                          </button>
                          <span className="bag-qty-num">{item.quantity}</span>
                          <button
                            type="button"
                            className="bag-qty-btn"
                            onClick={() =>
                              updateBagQuantity(
                                item.product.id,
                                item.flavor,
                                item.quantity + 1
                              )
                            }
                          >
                            +
                          </button>
                        </div>
                        <span className="bag-item-price">
                          ₹{item.product.price * item.quantity}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="bag-item-remove"
                      aria-label={`Remove ${item.product.name}`}
                      onClick={() =>
                        removeFromBag(item.product.id, item.flavor)
                      }
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {upsells.length > 0 && (
            <div className="bag-upsell-wrap">
              <div className="bag-section-label">Pair With Your Order</div>
              <div className="bag-upsell-list">
                {upsells.map((u) => (
                  <div className="bag-upsell-row" key={u.id}>
                    <img
                      src={getProductImageSrc(u.image)}
                      alt={u.name}
                      width={42}
                      height={42}
                      className="bag-upsell-thumb"
                    />
                    <div className="bag-upsell-info">
                      <div className="bag-upsell-name">{u.name}</div>
                      <div className="bag-upsell-price">₹{u.price}</div>
                    </div>
                    <button
                      type="button"
                      className="bag-upsell-add"
                      onClick={() => addToBag(u, u.flavor, 1)}
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {bag.length > 0 && (
            <div className="bag-checkout-form">
              <div className="bag-section-label">Express Dispatch Details</div>
              <label className="bag-field-label" htmlFor="bagAreaSelect">
                Noida Delivery Zone
              </label>
              <select
                id="bagAreaSelect"
                className="bag-field-input"
                value={customerArea}
                onChange={(e) => setCustomerArea(e.target.value)}
              >
                <option value="Sector 18 / Film City / Sector 15">
                  Sector 18 / Film City / Sector 15
                </option>
                <option value="Sector 50 / Sector 61 / Sector 62">
                  Sector 50 / Sector 61 / Sector 62
                </option>
                <option value="Sector 75 / 76 / 78 / Central Noida">
                  Sector 75 / 76 / 78 / Central Noida
                </option>
                <option value="Sector 135 / 137 / 142 Expressway">
                  Sector 135 / 137 / 142 Expressway
                </option>
                <option value="Gaur City / Noida Extension">
                  Gaur City / Noida Extension
                </option>
                <option value="Pari Chowk / Greater Noida">
                  Pari Chowk / Greater Noida
                </option>
              </select>

              <label className="bag-field-label" htmlFor="bagCustomerName">
                Your Name (Optional)
              </label>
              <input
                id="bagCustomerName"
                type="text"
                className="bag-field-input"
                placeholder="e.g. Aarav Sharma"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />

              <label className="bag-field-label" htmlFor="bagCustomerAddr">
                Landmark / Pin Code (Optional)
              </label>
              <input
                id="bagCustomerAddr"
                type="text"
                className="bag-field-input"
                placeholder="e.g. Near Sector 18 Metro, 201301"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
              />

              <div className="bag-totals-box">
                <div className="bag-total-line">
                  <span>Subtotal (10% OFF applied)</span>
                  <span>₹{bagSubtotal}</span>
                </div>
                <div className="bag-total-line">
                  <span>Same-Day Noida Delivery</span>
                  <span>
                    {deliveryFee === 0 ? (
                      <strong className="free-delivery-unlocked">FREE</strong>
                    ) : (
                      `₹${deliveryFee}`
                    )}
                  </span>
                </div>
                <div className="bag-total-line bag-grand-total">
                  <span>Total Payable</span>
                  <span>₹{bagSubtotal + deliveryFee}</span>
                </div>
              </div>

              <a
                href={buildBagWaUrl(
                  bag,
                  {
                    name: customerName,
                    area: customerArea,
                    address: customerAddress,
                  },
                  {
                    waNumber: settings.whatsappNumber,
                    freeThreshold,
                    deliveryFee: settings.expressDeliveryFee,
                  }
                )}
                className="btn btn-whatsapp full-width"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  recordOrder({
                    customerName: customerName.trim() || "WhatsApp Guest",
                    area: customerArea,
                    address: customerAddress.trim() || "Shared via WhatsApp",
                    items: bag.map((i) => ({
                      productId: i.product.id,
                      name: i.product.name,
                      flavor: i.flavor,
                      quantity: i.quantity,
                      price: i.product.price,
                    })),
                    subtotal: bagSubtotal,
                    deliveryFee,
                    total: bagSubtotal + deliveryFee,
                    status: "Pending WhatsApp",
                    source: "Order Bag",
                  });
                }}
              >
                <WhatsAppIcon size={16} />
                Place Order on WhatsApp &rarr;
              </a>
              <p className="bag-trust-footnote">
                Live sealed-box &amp; QR verification photo shared before UPI payment.
              </p>
            </div>
          )}
        </div>
      </div>

      <div
        className={`drawer-overlay${isBagOpen ? " open" : ""}`}
        id="bagDrawerOverlay"
        onClick={closeBag}
      />

      {/* Toast Notification */}
      <div
        className={`bag-toast${toastMessage ? " is-visible" : ""}`}
        id="bagToast"
        role="status"
        aria-live="polite"
        hidden={!toastMessage}
      >
        <span className="bag-toast-msg">{toastMessage}</span>
        <button type="button" className="bag-toast-cta" onClick={openBag}>
          View Bag ({bagCount})
        </button>
      </div>

      {/* Mobile Sticky Bottom Navigation */}
      <div
        className="mobile-sticky-bar"
        role="navigation"
        aria-label="Mobile sticky actions"
      >
        <Link to="/" className="sticky-action-item">
          <HomeIcon size={18} />
          <span>Home</span>
        </Link>
        <Link to="/shop" className="sticky-action-item">
          <BagIcon size={18} />
          <span>Shop</span>
        </Link>
        <a
          href={buildGenericWaUrl(
            "Hello Vape Shop Noida, please share live stock and express delivery details.",
            settings.whatsappNumber
          )}
          className="sticky-action-item whatsapp-accent"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="whatsapp-circle">
            <WhatsAppIcon size={18} />
          </div>
          <span>Order</span>
        </a>
        <button
          type="button"
          className="sticky-action-item sticky-bag-item"
          id="mobileBagBtn"
          aria-label="Open Order Bag"
          onClick={openBag}
        >
          <div className="sticky-bag-icon-wrap">
            <BagIcon size={18} />
            <span className="sticky-bag-badge" id="mobileBagCount">
              {bagCount}
            </span>
          </div>
          <span>Bag</span>
        </button>
        <button
          type="button"
          className="sticky-action-item"
          onClick={openMobileMenu}
          style={{ cursor: "pointer" }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          <span>Menu</span>
        </button>
      </div>

      {/* Floating WhatsApp Concierge Pill */}
      <div className="floating-contact-wrap">
        <a
          href={buildGenericWaUrl(
            "Hello Vape Shop Noida, I'm looking to order vapes with 10% OFF",
            settings.whatsappNumber
          )}
          className="floating-btn floating-btn-pill"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon size={20} />
          <span className="floating-pill-text">WhatsApp &middot; Live Stock</span>
        </a>
      </div>
    </>
  );
}
