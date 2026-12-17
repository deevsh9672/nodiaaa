import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { MapPinIcon } from "./Icons";

const NOIDA_LOCATIONS = [
  "Sector 15",
  "Sector 16",
  "Sector 18",
  "Film City",
  "Sector 22",
  "Sector 34",
  "Sector 37",
  "Sector 44",
  "Sector 50",
  "Sector 52",
  "Sector 61",
  "Sector 62",
  "Sector 63",
  "Sector 75",
  "Sector 76",
  "Sector 78",
  "Sector 93",
  "Sector 104",
  "Sector 110",
  "Sector 128",
  "Sector 135",
  "Sector 137",
  "Sector 142",
  "Sector 150",
  "Noida Expressway",
  "Noida Extension",
  "Gaur City",
  "Greater Noida",
  "Pari Chowk",
  "Indirapuram",
];

export function Footer() {
  const { settings } = useStore();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link
            to="/"
            className="logo-link"
            aria-label={`${settings.storeName} Homepage`}
            style={{ marginBottom: 20 }}
          >
            <span className="logo-emblem-box" aria-hidden="true">
              V
            </span>
            <span className="logo-wordmark-stack">
              <span className="logo-text-branding">{settings.storeName}</span>
              <span className="logo-subline">{settings.storeSubline}</span>
            </span>
          </Link>
          <p className="brand-pitch">
            {settings.storeName} is Noida&apos;s premier curated house for 100%
            original disposable vapes, refillable pod systems, and imported
            nicotine salts with flat 10% off savings across Sector 18, Sector
            50, Sector 62, Sector 76, Sector 137, Noida Expressway, and Greater
            Noida.
          </p>
          <p className="store-info">
            <strong>Address:</strong> {settings.address}
            <br />
            <strong>WhatsApp order line:</strong>{" "}
            <span className="live-phone-display">{settings.whatsappDisplay}</span>
            <br />
            <strong>Email:</strong> {settings.email}
          </p>
          <div
            className="maps-placeholder"
            aria-label="Noida Delivery Coverage Map"
          >
            <div className="map-inner">
              <MapPinIcon size={20} />
              <span>
                Same-Day Dispatch across Sector 18, Sector 50, Sector 62,
                Sector 137 Expressway &amp; Greater Noida.
              </span>
            </div>
          </div>
        </div>

        <div className="footer-links-col">
          <div className="footer-title">Shop</div>
          <ul className="footer-list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/shop">Shop All Products</Link>
            </li>
            <li>
              <Link to="/collections/disposable-vape">Disposable Vapes</Link>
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
          </ul>
        </div>

        <div className="footer-links-col">
          <div className="footer-title">Collections</div>
          <ul className="footer-list">
            <li>
              <Link to="/collections/iget">IGET Bar &amp; Legend Noida</Link>
            </li>
            <li>
              <Link to="/collections/elf-bar">Elf Bar Noida</Link>
            </li>
            <li>
              <Link to="/collections/lost-mary">Lost Mary OS5000</Link>
            </li>
            <li>
              <Link to="/collections/nasty">Nasty Fix Series</Link>
            </li>
            <li>
              <Link to="/collections/rechargeable-vape">
                Rechargeable Disposables
              </Link>
            </li>
            <li>
              <Link to="/blogs">The Journal &amp; Guides</Link>
            </li>
          </ul>
        </div>

        <div className="footer-links-col">
          <div className="footer-title">Company &amp; Help</div>
          <ul className="footer-list">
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
            <li>
              <Link to="/sitemap">HTML Sitemap</Link>
            </li>
            <li>
              <Link to="/admin" style={{ color: "var(--camel)" }}>
                Admin Panel
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-locations">
        <div className="locations-title">
          Express Dispatch Locations Across Noida
        </div>
        <div className="locations-list">
          {NOIDA_LOCATIONS.map((loc) => (
            <Link
              key={loc}
              to={`/shop?location=${encodeURIComponent(loc)}`}
              className="loc-link"
              rel="nofollow"
            >
              {loc}
            </Link>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-wrap">
          <p className="warning-text">
            <strong>AGE WARNING:</strong> Vaping products contain nicotine, an
            addictive substance. Products are strictly for adult consumers aged
            18+ across Noida &amp; Greater Noida. Government ID age verification
            applies at doorstep delivery.
          </p>
          <div className="copyright-row">
            <p>&copy; 2026 Vape Shop Noida. All Rights Reserved.</p>
            <div className="payment-badges">
              <span className="badge">WhatsApp Concierge</span>
              <span className="badge">UPI &middot; Bank Transfer</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
