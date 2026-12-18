import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import {
  buildGenericWaUrl,
  getProductImageSrc,
  WHATSAPP_NUMBER,
} from "../utils/whatsapp";
import { BagIcon, SearchIcon, WhatsAppIcon } from "./Icons";

const TOP_BAR_TEXT =
  "DIRECT FROM AUTHORIZED CHANNELS · 100% AUTHENTIC QR VERIFIED    SAME-DAY EXPRESS DELIVERY ACROSS NOIDA    FLAT 10% OFF SITEWIDE    DISCREET SEALED PACKAGING";

const DARK_BAR_TEXT =
  "FLAT 10% OFF ON ALL DISPOSABLES, POD KITS & NIC SALTS  ·  SERVING SECTOR 18, SECTOR 50, SECTOR 62, SECTOR 76, SECTOR 137 EXPRESSWAY & GREATER NOIDA  ·  18+ ADULTS ONLY";

export function TopbarHeader() {
  const {
    products,
    bagCount,
    openBag,
    isMobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
  } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [mobileSearchQuery, setMobileSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShowSuggestions(false);
    closeMobileMenu();
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.flavor.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [products, searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setShowSuggestions(false);
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const handleMobileSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = mobileSearchQuery.trim();
    closeMobileMenu();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <div className="turtle-topbar-stack">
        <div className="announcement-bar" role="status">
          <div className="marquee-track">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="marquee-item"
                aria-hidden={i > 0 ? true : undefined}
              >
                {TOP_BAR_TEXT}
              </span>
            ))}
          </div>
        </div>
        <div className="announcement-bar-dark" role="status">
          <div className="marquee-track">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="marquee-item"
                aria-hidden={i > 0 ? true : undefined}
              >
                {DARK_BAR_TEXT}
              </span>
            ))}
          </div>
        </div>
      </div>

      <header className="site-header" id="mainHeader">
        <div className="container header-wrap">
          <div className="header-left-group">
            <Link
              to="/"
              className="logo-link"
              aria-label="Vape Shop Noida Homepage"
            >
              <span className="logo-emblem-box" aria-hidden="true">
                V
              </span>
              <span className="logo-wordmark-stack">
                <span className="logo-text-branding">Vape Shop Noida</span>
                <span className="logo-subline">Noida Reserve</span>
              </span>
            </Link>
          </div>

          <div className="header-center-nav">
            <nav className="desktop-nav" aria-label="Main Desktop Navigation">
              <ul className="nav-list">
                <li>
                  <Link
                    to="/"
                    className={`nav-link${isActive("/") ? " active" : ""}`}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop"
                    className={`nav-link${isActive("/shop") ? " active" : ""}`}
                  >
                    Shop
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collections/disposable-vape"
                    className={`nav-link${
                      isActive("/collections/disposable-vape") ? " active" : ""
                    }`}
                  >
                    Disposables
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collections/pod-kits"
                    className={`nav-link${
                      isActive("/collections/pod-kits") ? " active" : ""
                    }`}
                  >
                    Pod Kits
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collections/nic-salt"
                    className={`nav-link${
                      isActive("/collections/nic-salt") ? " active" : ""
                    }`}
                  >
                    Nic Salts
                  </Link>
                </li>
                <li className="dropdown-item">
                  <span className="nav-link" tabIndex={0} aria-haspopup="true">
                    Brands <span className="chevron">&#9662;</span>
                  </span>
                  <ul className="dropdown-menu">
                    <li>
                      <Link to="/collections/iget">IGET Vape Noida</Link>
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
                  </ul>
                </li>
                <li>
                  <Link
                    to="/blogs"
                    className={`nav-link${isActive("/blogs") ? " active" : ""}`}
                  >
                    Journal
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="header-right-group">
            <div className="search-container" ref={searchWrapRef}>
              <form
                onSubmit={handleSearchSubmit}
                className="header-search-form"
                id="globalSearchForm"
              >
                <input
                  type="search"
                  name="q"
                  id="globalSearchInput"
                  placeholder="Search devices, flavors..."
                  aria-label="Search products"
                  autoComplete="off"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                />
                <button
                  type="submit"
                  className="search-btn"
                  aria-label="Run search"
                >
                  <SearchIcon size={16} />
                </button>
              </form>

              {showSuggestions && suggestions.length > 0 && (
                <div className="search-suggestions" id="searchSuggestions">
                  <div className="suggestion-section-title">
                    Matching Products
                  </div>
                  {suggestions.map((p) => (
                    <div
                      key={p.id}
                      className="suggestion-item"
                      onClick={() => {
                        setShowSuggestions(false);
                        navigate(`/products/${p.slug}`);
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <img
                          src={getProductImageSrc(p.image)}
                          alt={p.name}
                          width={36}
                          height={36}
                          style={{
                            width: 36,
                            height: 36,
                            objectFit: "contain",
                            background: "#f7f5f1",
                          }}
                        />
                        <div className="item-details">
                          <strong>{p.name}</strong>
                          <span className="item-price">
                            ₹{p.price} · {p.brand}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className="header-bag-cta"
              id="openBagBtn"
              aria-label="Open order bag"
              onClick={openBag}
            >
              <BagIcon size={16} />
              <span className="bag-btn-label">Bag</span>
              <span className="bag-count-badge" id="headerBagCount">
                {bagCount}
              </span>
            </button>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              className="header-whatsapp-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={15} />
              WhatsApp
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              id="mobileMenuBtn"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobileNavMenu"
              aria-label="Toggle Navigation Menu"
              onClick={openMobileMenu}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-nav-sidebar${isMobileMenuOpen ? " open" : ""}`}
        id="mobileNavMenu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Sidebar"
      >
        <div className="sidebar-header">
          <span className="logo-text">MENU</span>
          <button
            type="button"
            className="close-sidebar-btn"
            id="closeSidebarBtn"
            aria-label="Close menu"
            onClick={closeMobileMenu}
          >
            &times;
          </button>
        </div>
        <div className="sidebar-body">
          <div className="sidebar-search-wrap" style={{ marginBottom: 20 }}>
            <form
              onSubmit={handleMobileSearchSubmit}
              className="header-search-form"
              style={{ width: "100%" }}
            >
              <input
                type="search"
                name="q"
                placeholder="Search brands, flavors..."
                aria-label="Search vapes"
                autoComplete="off"
                value={mobileSearchQuery}
                onChange={(e) => setMobileSearchQuery(e.target.value)}
              />
              <button
                type="submit"
                className="search-btn"
                aria-label="Submit search"
              >
                <SearchIcon size={16} />
              </button>
            </form>
          </div>

          <ul className="mobile-nav-list">
            <li>
              <Link
                to="/"
                className={`mobile-link${isActive("/") ? " active" : ""}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className={`mobile-link${isActive("/shop") ? " active" : ""}`}
              >
                Shop All
              </Link>
            </li>
            <li>
              <Link
                to="/collections/disposable-vape"
                className="mobile-link"
              >
                Disposable Vapes
              </Link>
            </li>
            <li>
              <Link to="/collections/pod-kits" className="mobile-link">
                Pod Kits
              </Link>
            </li>
            <li>
              <Link to="/collections/nic-salt" className="mobile-link">
                Nicotine Salts
              </Link>
            </li>
            <li>
              <Link to="/collections/iget" className="mobile-link">
                IGET Vape Noida
              </Link>
            </li>
            <li>
              <Link to="/collections/elf-bar" className="mobile-link">
                Elf Bar Noida
              </Link>
            </li>
            <li>
              <Link to="/collections/lost-mary" className="mobile-link">
                Lost Mary Noida
              </Link>
            </li>
            <li>
              <Link to="/collections/nasty" className="mobile-link">
                Nasty Juice Salts
              </Link>
            </li>
            <li>
              <Link to="/blogs" className="mobile-link">
                The Journal &amp; Guides
              </Link>
            </li>
            <li>
              <Link to="/faqs" className="mobile-link">
                Help &amp; FAQs
              </Link>
            </li>
            <li>
              <Link to="/about-us" className="mobile-link">
                Our Story
              </Link>
            </li>
          </ul>
          <div className="sidebar-footer">
            <a
              href={buildGenericWaUrl(
                "Hello Vape Shop Noida, I'm looking to order vapes with 10% OFF."
              )}
              className="btn btn-whatsapp full-width"
              target="_blank"
              rel="noopener noreferrer"
            >
              Order on WhatsApp (10% OFF)
            </a>
          </div>
        </div>
      </div>

      <div
        className={`sidebar-overlay${isMobileMenuOpen ? " open" : ""}`}
        id="sidebarOverlay"
        onClick={closeMobileMenu}
      />
    </>
  );
}
