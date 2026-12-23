import React from "react";
import { Link } from "react-router-dom";
import { STORE_EMAIL, WHATSAPP_DISPLAY } from "../utils/whatsapp";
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
  "Vaishali",
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link
            to="/"
            className="logo-link"
            aria-label="Vape Shop Noida Homepage"
            style={{ marginBottom: 20 }}
          >
            <span className="logo-emblem-box" aria-hidden="true">
              V
            </span>
            <span className="logo-wordmark-stack">
              <span className="logo-text-branding">Vape Shop Noida</span>
              <span className="logo-subline">Noida Reserve</span>
            </span>
          </Link>
          <p className="brand-pitch">
            Vape Shop Noida is Noida&apos;s premier curated house for 100%
            original disposable vapes, refillable pod systems, and imported
            nicotine salts with flat 10% off savings across Sector 18, Sector
            50, Sector 62, Sector 76, Sector 137, Noida Expressway, and Greater
            Noida.
          </p>
          <p className="store-info">
            <strong>Address:</strong> Sector 18 Market, Noida, Uttar Pradesh
            201301 &amp; Sector 62 IT Park, Noida 201309
            <br />
            <strong>WhatsApp order line:</strong>{" "}
            <span className="live-phone-display">{WHATSAPP_DISPLAY}</span>
            <br />
            <strong>Email:</strong> {STORE_EMAIL}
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
          </ul>
        </div>
      </div>

      <div className="container footer-locations">
        <div className="locations-title">
          Express Dispatch Locations Across Noida
        </div>
        <div className="locations-list">
          {NOIDA_LOCATIONS.map((loc) => {
            const hubMap: Record<string, string> = {
              "Sector 15": "/vape-shop-sector-15-noida",
              "Sector 16": "/vape-shop-sector-15-noida",
              "Sector 18": "/vape-shop-sector-18-noida",
              "Film City": "/vape-shop-sector-18-noida",
              "Sector 37": "/vape-shop-sector-15-noida",
              "Sector 44": "/vape-shop-sector-15-noida",
              "Sector 50": "/vape-shop-sector-50-noida",
              "Sector 52": "/vape-shop-sector-50-noida",
              "Sector 61": "/vape-shop-sector-62-noida",
              "Sector 62": "/vape-shop-sector-62-noida",
              "Sector 63": "/vape-shop-sector-62-noida",
              "Sector 75": "/vape-shop-sector-50-noida",
              "Sector 76": "/vape-shop-sector-50-noida",
              "Sector 78": "/vape-shop-sector-50-noida",
              "Sector 135": "/vape-shop-noida-expressway",
              "Sector 137": "/vape-shop-noida-expressway",
              "Sector 142": "/vape-shop-noida-expressway",
              "Sector 150": "/vape-shop-noida-expressway",
              "Noida Expressway": "/vape-shop-noida-expressway",
              "Noida Extension": "/vape-shop-noida-extension",
              "Greater Noida": "/vape-shop-greater-noida",
              "Pari Chowk": "/vape-shop-greater-noida",
              "Gaur City": "/vape-shop-noida-extension",
              Indirapuram: "/vape-shop-indirapuram-vaishali",
              Vaishali: "/vape-shop-indirapuram-vaishali",
            };
            const target = hubMap[loc];
            return target ? (
              <Link key={loc} to={target} className="loc-link">
                {loc}
              </Link>
            ) : (
              <Link
                key={loc}
                to={`/shop?location=${encodeURIComponent(loc)}`}
                className="loc-link"
                rel="nofollow"
              >
                {loc}
              </Link>
            );
          })}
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
