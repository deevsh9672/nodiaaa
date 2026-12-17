import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { useStore } from "../context/StoreContext";
import {
  AdminOrder,
  BlogArticle,
  OrderStatus,
  Product,
  SiteSettings,
} from "../types";
import { getProductImageSrc } from "../utils/whatsapp";

type AdminTab = "overview" | "products" | "orders" | "journal" | "settings";

const ORDER_STATUSES: OrderStatus[] = [
  "Pending WhatsApp",
  "QR Photo Sent",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const CATEGORIES = [
  "disposable-vape",
  "pod-kits",
  "nic-salt",
  "accessories",
  "elf-bar",
  "iget",
  "nasty",
];

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getStatusPillClass(status: OrderStatus): string {
  if (status === "Delivered") return "delivered";
  if (status === "Cancelled") return "cancelled";
  return "pending";
}

export function AdminPage() {
  const {
    products,
    upsertProduct,
    deleteProduct,
    resetCatalog,
    orders,
    recordOrder,
    updateOrderStatus,
    deleteOrder,
    blogs,
    upsertBlog,
    deleteBlog,
    settings,
    updateSettings,
    resetAllAdminData,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");

  // Products tab state
  const [prodQuery, setProdQuery] = useState("");
  const [prodBrand, setProdBrand] = useState("all");
  const [prodStock, setProdStock] = useState("all");
  const [prodPage, setProdPage] = useState(1);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);

  // Orders tab state
  const [orderQuery, setOrderQuery] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>("all");
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [manualOrderForm, setManualOrderForm] = useState({
    customerName: "",
    area: "Sector 18 / Film City / Sector 15",
    address: "",
    productId: "",
    quantity: 1,
  });

  // Journal tab state
  const [editingBlog, setEditingBlog] = useState<BlogArticle | null>(null);
  const [isNewBlog, setIsNewBlog] = useState(false);

  // Settings tab state
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(settings);

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  // Metrics
  const inStockCount = useMemo(
    () => products.filter((p) => p.stockStatus !== "Out of Stock").length,
    [products]
  );
  const outOfStockCount = products.length - inStockCount;

  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== "Cancelled")
        .reduce((sum, o) => sum + o.total, 0),
    [orders]
  );
  const activeOrdersCount = useMemo(
    () =>
      orders.filter(
        (o) => o.status !== "Delivered" && o.status !== "Cancelled"
      ).length,
    [orders]
  );

  const brandBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      counts[p.brand] = (counts[p.brand] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [products]);

  const brandsList = useMemo(
    () => [...new Set(products.map((p) => p.brand))].sort(),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = prodQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (prodBrand !== "all" && p.brand !== prodBrand) return false;
      if (prodStock === "in" && p.stockStatus === "Out of Stock") return false;
      if (prodStock === "out" && p.stockStatus !== "Out of Stock") return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.flavor || "").toLowerCase().includes(q)
      );
    });
  }, [products, prodQuery, prodBrand, prodStock]);

  const pageSize = 20;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePage = Math.min(prodPage, totalPages);
  const pagedProducts = filteredProducts.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const filteredOrders = useMemo(() => {
    const q = orderQuery.trim().toLowerCase();
    return orders.filter((o) => {
      if (orderStatusFilter !== "all" && o.status !== orderStatusFilter)
        return false;
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.area.toLowerCase().includes(q) ||
        o.items.some((i) => i.name.toLowerCase().includes(q))
      );
    });
  }, [orders, orderQuery, orderStatusFilter]);

  const openCreateProduct = () => {
    setIsNewProduct(true);
    setEditingProduct({
      id: `prod_${Date.now()}`,
      slug: "",
      name: "",
      brand: "Elf Bar",
      category: "disposable-vape",
      featured: true,
      price: 2500,
      originalPrice: 2778,
      discountPercentage: 10,
      flavor: "Peach Ice",
      flavors: ["Peach Ice"],
      puffCount: 40000,
      nicotineStrength: "5% (50mg)",
      stockStatus: "In Stock",
      image: "elfbar-trio-40k-puffs.webp",
      description:
        "100% authentic factory-sealed edition with same-day express delivery across Noida.",
      features: [
        "100% Authentic QR Verified Sealed Box",
        "Same-Day Express Delivery across Noida",
      ],
      specifications: {
        Brand: "Elf Bar",
        Delivery: "Express Noida Delivery",
      },
      faqs: [],
    });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name.trim()) return;
    const finalSlug =
      editingProduct.slug.trim() || `${slugify(editingProduct.name)}-noida`;
    const discountPct =
      editingProduct.originalPrice > editingProduct.price
        ? Math.round(
            ((editingProduct.originalPrice - editingProduct.price) /
              editingProduct.originalPrice) *
              100
          )
        : 10;
    upsertProduct({
      ...editingProduct,
      slug: finalSlug,
      discountPercentage: discountPct,
      discountPercent: discountPct,
      flavors:
        editingProduct.flavors.length > 0
          ? editingProduct.flavors
          : [editingProduct.flavor || "Standard"],
    });
    showToast(
      isNewProduct
        ? `Added "${editingProduct.name}" to live catalog`
        : `Updated "${editingProduct.name}"`
    );
    setEditingProduct(null);
  };

  const handleCreateManualOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenProd =
      products.find((p) => p.id === manualOrderForm.productId) || products[0];
    if (!chosenProd) return;
    const qty = Math.max(1, manualOrderForm.quantity);
    const subtotal = chosenProd.price * qty;
    const deliveryFee =
      subtotal >= settings.freeDeliveryThreshold
        ? 0
        : settings.expressDeliveryFee;
    const created = recordOrder({
      customerName: manualOrderForm.customerName.trim() || "Walk-in / Call",
      area: manualOrderForm.area,
      address: manualOrderForm.address.trim() || "Noida Sector",
      items: [
        {
          productId: chosenProd.id,
          name: chosenProd.name,
          flavor: chosenProd.flavor || "Standard",
          quantity: qty,
          price: chosenProd.price,
        },
      ],
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      status: "Pending WhatsApp",
      source: "Manual",
    });
    showToast(`Logged order ${created.id}`);
    setShowNewOrderModal(false);
    setManualOrderForm({
      customerName: "",
      area: "Sector 18 / Film City / Sector 15",
      address: "",
      productId: "",
      quantity: 1,
    });
  };

  const handleExportProducts = () => {
    const blob = new Blob([JSON.stringify(products, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vapeshopnoida-products.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported products JSON");
  };

  const handleExportOrdersCsv = () => {
    const header = "OrderID,CreatedAt,Customer,Area,Address,Subtotal,DeliveryFee,Total,Status,Source";
    const rows = orders.map((o) =>
      [
        o.id,
        o.createdAt,
        `"${o.customerName.replace(/"/g, '""')}"`,
        `"${o.area.replace(/"/g, '""')}"`,
        `"${o.address.replace(/"/g, '""')}"`,
        o.subtotal,
        o.deliveryFee,
        o.total,
        o.status,
        o.source,
      ].join(",")
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vapeshopnoida-orders.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported orders CSV");
  };

  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog || !editingBlog.title.trim()) return;
    const finalSlug = editingBlog.slug.trim() || slugify(editingBlog.title);
    upsertBlog({ ...editingBlog, slug: finalSlug });
    showToast(isNewBlog ? "Published journal article" : "Updated journal article");
    setEditingBlog(null);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsDraft);
    showToast("Store settings updated across live storefront");
  };

  const tabTitles: Record<AdminTab, { title: string; sub: string }> = {
    overview: {
      title: "Storefront Overview",
      sub: "Live inventory, Noida order dispatch metrics, and catalog distribution.",
    },
    products: {
      title: "Catalog & Inventory Manager",
      sub: "Add, edit, price, and toggle stock status — changes sync live to the storefront.",
    },
    orders: {
      title: "Noida WhatsApp Orders",
      sub: "Track Bag checkouts and manual WhatsApp concierge orders across Noida.",
    },
    journal: {
      title: "Journal & Technical SEO",
      sub: "Manage buying guides and inspect active schema, robots.txt, and XML sitemap status.",
    },
    settings: {
      title: "Store & WhatsApp Settings",
      sub: "Update WhatsApp order line, Noida hub address, delivery threshold, and topbar tickers.",
    },
  };

  return (
    <div className="admin-shell">
      <SeoHead
        title="Admin Panel | Vape Shop Noida"
        description="Vape Shop Noida back-office console for catalog, orders, SEO, and store configuration."
        canonicalPath="/admin"
        robots="noindex, nofollow"
      />

      {/* Sidebar */}
      <aside className="admin-sidebar" aria-label="Admin Navigation">
        <div className="admin-brand-bar">
          <span className="logo-emblem-box" aria-hidden="true">
            V
          </span>
          <div>
            <div className="admin-brand-title">{settings.storeName}</div>
            <div className="admin-brand-sub">Admin Console</div>
          </div>
        </div>

        <nav className="admin-nav">
          <button
            type="button"
            className={`admin-nav-btn${
              activeTab === "overview" ? " is-active" : ""
            }`}
            onClick={() => setActiveTab("overview")}
          >
            <span>Overview</span>
          </button>
          <button
            type="button"
            className={`admin-nav-btn${
              activeTab === "products" ? " is-active" : ""
            }`}
            onClick={() => setActiveTab("products")}
          >
            <span>Products</span>
            <span className="admin-nav-pill">{products.length}</span>
          </button>
          <button
            type="button"
            className={`admin-nav-btn${
              activeTab === "orders" ? " is-active" : ""
            }`}
            onClick={() => setActiveTab("orders")}
          >
            <span>Orders</span>
            <span className="admin-nav-pill">{orders.length}</span>
          </button>
          <button
            type="button"
            className={`admin-nav-btn${
              activeTab === "journal" ? " is-active" : ""
            }`}
            onClick={() => setActiveTab("journal")}
          >
            <span>Journal &amp; SEO</span>
            <span className="admin-nav-pill">{blogs.length}</span>
          </button>
          <button
            type="button"
            className={`admin-nav-btn${
              activeTab === "settings" ? " is-active" : ""
            }`}
            onClick={() => setActiveTab("settings")}
          >
            <span>Store Settings</span>
          </button>
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="btn btn-camel full-width">
            &larr; View Live Store
          </Link>
          <Link to="/shop" className="btn btn-secondary full-width" style={{ borderColor: "var(--border-dark)", color: "var(--text-sand)" }}>
            Open Shop Catalog
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1 className="admin-topbar-title">{tabTitles[activeTab].title}</h1>
            <p className="admin-topbar-sub">{tabTitles[activeTab].sub}</p>
          </div>
          <div className="admin-topbar-actions">
            {activeTab === "products" && (
              <>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: "10px 18px" }}
                  onClick={handleExportProducts}
                >
                  Export JSON
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: "10px 18px" }}
                  onClick={openCreateProduct}
                >
                  + Add Product
                </button>
              </>
            )}
            {activeTab === "orders" && (
              <>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: "10px 18px" }}
                  onClick={handleExportOrdersCsv}
                >
                  Export CSV
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: "10px 18px" }}
                  onClick={() => setShowNewOrderModal(true)}
                >
                  + Log Order
                </button>
              </>
            )}
            {activeTab === "overview" && (
              <button
                type="button"
                className="btn btn-primary"
                style={{ padding: "10px 18px" }}
                onClick={() => {
                  setActiveTab("products");
                  openCreateProduct();
                }}
              >
                + Quick Add Product
              </button>
            )}
          </div>
        </header>

        <div className="admin-content">
          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <>
              <div className="admin-kpi-grid">
                <div className="admin-kpi-card">
                  <div className="admin-kpi-label">Active Catalog</div>
                  <div className="admin-kpi-value">{products.length}</div>
                  <div className="admin-kpi-meta">
                    {inStockCount} In Stock &middot; {outOfStockCount} Out of Stock
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <div className="admin-kpi-label">Noida Orders</div>
                  <div className="admin-kpi-value">{orders.length}</div>
                  <div className="admin-kpi-meta">
                    {activeOrdersCount} Active Dispatch &middot;{" "}
                    {orders.filter((o) => o.status === "Delivered").length} Delivered
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <div className="admin-kpi-label">Gross Order Volume</div>
                  <div className="admin-kpi-value">
                    ₹{totalRevenue.toLocaleString("en-IN")}
                  </div>
                  <div className="admin-kpi-meta">
                    10% store discount applied automatically
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <div className="admin-kpi-label">WhatsApp Concierge</div>
                  <div
                    className="admin-kpi-value"
                    style={{ fontSize: "1.45rem", paddingTop: 6 }}
                  >
                    {settings.whatsappDisplay}
                  </div>
                  <div className="admin-kpi-meta">
                    Free delivery threshold: ₹{settings.freeDeliveryThreshold}+
                  </div>
                </div>
              </div>

              <div className="admin-panel-grid">
                <section className="admin-card">
                  <div className="admin-card-head">
                    <h2 className="admin-card-title">Recent Noida Orders</h2>
                    <button
                      type="button"
                      className="admin-btn-sm"
                      onClick={() => setActiveTab("orders")}
                    >
                      View All Orders &rarr;
                    </button>
                  </div>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Order</th>
                          <th>Customer</th>
                          <th>Noida Zone</th>
                          <th>Total</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 6).map((o) => (
                          <tr key={o.id}>
                            <td>
                              <strong>{o.id}</strong>
                              <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
                                {o.createdAt}
                              </div>
                            </td>
                            <td>{o.customerName}</td>
                            <td style={{ fontSize: "0.8rem" }}>{o.area}</td>
                            <td>
                              <strong>₹{o.total}</strong>
                            </td>
                            <td>
                              <span
                                className={`admin-status-pill ${getStatusPillClass(
                                  o.status
                                )}`}
                              >
                                {o.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="admin-card">
                  <div className="admin-card-head">
                    <h2 className="admin-card-title">Catalog by Brand</h2>
                  </div>
                  <div className="admin-bar-list">
                    {brandBreakdown.map(([brand, count]) => {
                      const pct = Math.round(
                        (count / Math.max(1, products.length)) * 100
                      );
                      return (
                        <div className="admin-bar-row" key={brand}>
                          <div className="admin-bar-meta">
                            <strong>{brand}</strong>
                            <span>
                              {count} SKUs ({pct}%)
                            </span>
                          </div>
                          <div className="admin-bar-track">
                            <div
                              className="admin-bar-fill"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            </>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === "products" && (
            <section className="admin-card">
              <div className="admin-toolbar">
                <div className="admin-toolbar-filters">
                  <input
                    type="search"
                    className="admin-input"
                    style={{ minWidth: 240, flex: 1 }}
                    placeholder="Search products, brands, or flavors..."
                    value={prodQuery}
                    onChange={(e) => {
                      setProdQuery(e.target.value);
                      setProdPage(1);
                    }}
                  />
                  <select
                    className="admin-select"
                    value={prodBrand}
                    onChange={(e) => {
                      setProdBrand(e.target.value);
                      setProdPage(1);
                    }}
                  >
                    <option value="all">All Brands ({brandsList.length})</option>
                    {brandsList.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  <select
                    className="admin-select"
                    value={prodStock}
                    onChange={(e) => {
                      setProdStock(e.target.value);
                      setProdPage(1);
                    }}
                  >
                    <option value="all">All Stock</option>
                    <option value="in">In Stock ({inStockCount})</option>
                    <option value="out">Out of Stock ({outOfStockCount})</option>
                  </select>
                </div>
                <button
                  type="button"
                  className="admin-btn-sm"
                  onClick={() => {
                    resetCatalog();
                    showToast("Catalog reset to default 226 products");
                  }}
                >
                  Reset Catalog
                </button>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Brand</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Featured</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedProducts.map((p) => {
                      const inStock = p.stockStatus !== "Out of Stock";
                      return (
                        <tr key={p.id}>
                          <td>
                            <div className="admin-prod-cell">
                              <img
                                src={getProductImageSrc(p.image)}
                                alt={p.name}
                                width={42}
                                height={42}
                                className="admin-prod-thumb"
                              />
                              <div>
                                <div style={{ fontWeight: 600 }}>{p.name}</div>
                                <div
                                  style={{
                                    fontSize: "0.74rem",
                                    color: "var(--text-muted)",
                                  }}
                                >
                                  {p.flavor}
                                  {p.puffCount ? ` · ${p.puffCount} puffs` : ""}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>{p.brand}</td>
                          <td style={{ fontSize: "0.8rem" }}>{p.category}</td>
                          <td>
                            <strong>₹{p.price}</strong>{" "}
                            <span
                              style={{
                                fontSize: "0.75rem",
                                textDecoration: "line-through",
                                color: "var(--text-subtle)",
                              }}
                            >
                              ₹{p.originalPrice}
                            </span>
                          </td>
                          <td>
                            <button
                              type="button"
                              className={`admin-status-pill ${
                                inStock ? "in-stock" : "out-stock"
                              }`}
                              title="Click to toggle stock status"
                              onClick={() => {
                                upsertProduct({
                                  ...p,
                                  stockStatus: inStock
                                    ? "Out of Stock"
                                    : "In Stock",
                                });
                                showToast(
                                  `${p.name} marked ${
                                    inStock ? "Out of Stock" : "In Stock"
                                  }`
                                );
                              }}
                            >
                              {p.stockStatus}
                            </button>
                          </td>
                          <td>
                            <button
                              type="button"
                              className={`admin-status-pill ${
                                p.featured ? "pending" : ""
                              }`}
                              onClick={() =>
                                upsertProduct({ ...p, featured: !p.featured })
                              }
                            >
                              {p.featured ? "Featured" : "Standard"}
                            </button>
                          </td>
                          <td>
                            <div style={{ display: "flex", gap: 6 }}>
                              <button
                                type="button"
                                className="admin-btn-sm"
                                onClick={() => {
                                  setIsNewProduct(false);
                                  setEditingProduct(p);
                                }}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="admin-btn-sm danger"
                                onClick={() => {
                                  deleteProduct(p.id);
                                  showToast(`Removed ${p.name}`);
                                }}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 18,
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                  Showing {pagedProducts.length} of {filteredProducts.length}{" "}
                  products (Page {safePage} / {totalPages})
                </span>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    className="admin-btn-sm"
                    disabled={safePage <= 1}
                    onClick={() => setProdPage((p) => Math.max(1, p - 1))}
                  >
                    &larr; Prev
                  </button>
                  <button
                    type="button"
                    className="admin-btn-sm"
                    disabled={safePage >= totalPages}
                    onClick={() =>
                      setProdPage((p) => Math.min(totalPages, p + 1))
                    }
                  >
                    Next &rarr;
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* ORDERS TAB */}
          {activeTab === "orders" && (
            <section className="admin-card">
              <div className="admin-toolbar">
                <div className="admin-toolbar-filters">
                  <input
                    type="search"
                    className="admin-input"
                    style={{ minWidth: 280 }}
                    placeholder="Search Order ID, customer, Noida area..."
                    value={orderQuery}
                    onChange={(e) => setOrderQuery(e.target.value)}
                  />
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {["all", ...ORDER_STATUSES].map((st) => (
                      <button
                        key={st}
                        type="button"
                        className={`area-pill-btn${
                          orderStatusFilter === st ? " is-selected" : ""
                        }`}
                        onClick={() => setOrderStatusFilter(st)}
                      >
                        {st === "all" ? `All (${orders.length})` : st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer &amp; Address</th>
                      <th>Noida Zone</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((o) => (
                      <tr key={o.id}>
                        <td>
                          <strong>{o.id}</strong>
                          <div
                            style={{
                              fontSize: "0.74rem",
                              color: "var(--text-muted)",
                            }}
                          >
                            {o.createdAt} · {o.source}
                          </div>
                        </td>
                        <td>
                          <div style={{ fontWeight: 600 }}>{o.customerName}</div>
                          <div
                            style={{
                              fontSize: "0.76rem",
                              color: "var(--text-muted)",
                            }}
                          >
                            {o.address}
                          </div>
                        </td>
                        <td style={{ fontSize: "0.82rem" }}>{o.area}</td>
                        <td style={{ fontSize: "0.8rem", maxWidth: 240 }}>
                          {o.items.map((item, idx) => (
                            <div key={idx}>
                              {item.name} ({item.flavor}) &times;{item.quantity}
                            </div>
                          ))}
                        </td>
                        <td>
                          <strong>₹{o.total}</strong>
                          <div
                            style={{
                              fontSize: "0.72rem",
                              color: "var(--text-muted)",
                            }}
                          >
                            {o.deliveryFee === 0
                              ? "Free Delivery"
                              : `+₹${o.deliveryFee} delivery`}
                          </div>
                        </td>
                        <td>
                          <select
                            className="admin-select"
                            style={{ height: 34, minWidth: 165, fontSize: "0.76rem" }}
                            value={o.status}
                            onChange={(e) => {
                              updateOrderStatus(
                                o.id,
                                e.target.value as OrderStatus
                              );
                              showToast(`${o.id} → ${e.target.value}`);
                            }}
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="admin-btn-sm danger"
                            onClick={() => {
                              deleteOrder(o.id);
                              showToast(`Deleted order ${o.id}`);
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* JOURNAL & TECHNICAL SEO TAB */}
          {activeTab === "journal" && (
            <>
              <div className="admin-kpi-grid" style={{ marginBottom: 24 }}>
                <div className="admin-kpi-card">
                  <div className="admin-kpi-label">Canonical Host</div>
                  <div className="admin-kpi-value" style={{ fontSize: "1.3rem" }}>
                    vapeshopnoidaa.in
                  </div>
                  <div className="admin-kpi-meta">lang=&quot;en-IN&quot; · index, follow</div>
                </div>
                <div className="admin-kpi-card">
                  <div className="admin-kpi-label">XML Sitemap</div>
                  <div className="admin-kpi-value">{22 + blogs.length + products.length}</div>
                  <div className="admin-kpi-meta">
                    <a
                      href="/sitemap.xml"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--camel-dark)", textDecoration: "underline" }}
                    >
                      Open /sitemap.xml &rarr;
                    </a>
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <div className="admin-kpi-label">Robots Policy</div>
                  <div className="admin-kpi-value" style={{ fontSize: "1.3rem" }}>
                    Active
                  </div>
                  <div className="admin-kpi-meta">
                    <a
                      href="/robots.txt"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--camel-dark)", textDecoration: "underline" }}
                    >
                      Open /robots.txt &rarr;
                    </a>
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <div className="admin-kpi-label">JSON-LD Schemas</div>
                  <div className="admin-kpi-value" style={{ fontSize: "1.3rem" }}>
                    6 Types
                  </div>
                  <div className="admin-kpi-meta">
                    Store, Product, Article, FAQPage, Breadcrumb, WebSite
                  </div>
                </div>
              </div>

              <section className="admin-card">
                <div className="admin-card-head">
                  <h2 className="admin-card-title">
                    Journal Articles ({blogs.length})
                  </h2>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ padding: "10px 18px" }}
                    onClick={() => {
                      setIsNewBlog(true);
                      setEditingBlog({
                        slug: "",
                        category: "Noida Guide",
                        title: "",
                        date: "December 16, 2026",
                        readTime: "4 Min Read",
                        author: "By Vape Specialist Noida",
                        toc: [],
                        bodyHtml:
                          "<h2>Overview</h2><p>Write your Noida vaping guide or hardware review here.</p>",
                      });
                    }}
                  >
                    + New Article
                  </button>
                </div>

                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Author</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {blogs.map((b) => (
                        <tr key={b.slug}>
                          <td>
                            <strong>{b.title}</strong>
                            <div
                              style={{
                                fontSize: "0.74rem",
                                color: "var(--text-muted)",
                              }}
                            >
                              /blogs/{b.slug}
                            </div>
                          </td>
                          <td>{b.category}</td>
                          <td>{b.date}</td>
                          <td style={{ fontSize: "0.8rem" }}>{b.author}</td>
                          <td>
                            <div style={{ display: "flex", gap: 6 }}>
                              <Link
                                to={`/blogs/${b.slug}`}
                                className="admin-btn-sm"
                                style={{
                                  display: "inline-flex",
                                  alignItems: "center",
                                }}
                              >
                                View
                              </Link>
                              <button
                                type="button"
                                className="admin-btn-sm"
                                onClick={() => {
                                  setIsNewBlog(false);
                                  setEditingBlog(b);
                                }}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="admin-btn-sm danger"
                                onClick={() => {
                                  deleteBlog(b.slug);
                                  showToast(`Deleted "${b.title}"`);
                                }}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {/* SETTINGS TAB */}
          {activeTab === "settings" && (
            <section className="admin-card">
              <div className="admin-card-head">
                <h2 className="admin-card-title">
                  Live Storefront Configuration
                </h2>
                <button
                  type="button"
                  className="admin-btn-sm danger"
                  onClick={resetAllAdminData}
                >
                  Reset All Demo Data
                </button>
              </div>

              <form onSubmit={handleSaveSettings}>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label htmlFor="stName">Store Name</label>
                    <input
                      id="stName"
                      className="admin-input"
                      value={settingsDraft.storeName}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          storeName: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="stSubline">Brand Subline</label>
                    <input
                      id="stSubline"
                      className="admin-input"
                      value={settingsDraft.storeSubline}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          storeSubline: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="stWaNum">
                      WhatsApp Number (Digits with Country Code)
                    </label>
                    <input
                      id="stWaNum"
                      className="admin-input"
                      value={settingsDraft.whatsappNumber}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          whatsappNumber: e.target.value.replace(/\D/g, ""),
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="stWaDisp">WhatsApp Display Label</label>
                    <input
                      id="stWaDisp"
                      className="admin-input"
                      value={settingsDraft.whatsappDisplay}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          whatsappDisplay: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="stEmail">Support Email</label>
                    <input
                      id="stEmail"
                      type="email"
                      className="admin-input"
                      value={settingsDraft.email}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          email: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="stThreshold">
                      Free Delivery Threshold (₹)
                    </label>
                    <input
                      id="stThreshold"
                      type="number"
                      className="admin-input"
                      value={settingsDraft.freeDeliveryThreshold}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          freeDeliveryThreshold: Number(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="stFee">Express Delivery Fee (₹)</label>
                    <input
                      id="stFee"
                      type="number"
                      className="admin-input"
                      value={settingsDraft.expressDeliveryFee}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          expressDeliveryFee: Number(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                  <div className="admin-field full">
                    <label htmlFor="stAddr">Noida Operations Address</label>
                    <input
                      id="stAddr"
                      className="admin-input"
                      value={settingsDraft.address}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          address: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="admin-field full">
                    <label htmlFor="stMarquee1">
                      Light Announcement Bar Text
                    </label>
                    <textarea
                      id="stMarquee1"
                      className="admin-textarea"
                      value={settingsDraft.topMarqueeText}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          topMarqueeText: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="admin-field full">
                    <label htmlFor="stMarquee2">
                      Dark Announcement Bar Text
                    </label>
                    <textarea
                      id="stMarquee2"
                      className="admin-textarea"
                      value={settingsDraft.darkMarqueeText}
                      onChange={(e) =>
                        setSettingsDraft({
                          ...settingsDraft,
                          darkMarqueeText: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div style={{ marginTop: 22, display: "flex", gap: 12 }}>
                  <button type="submit" className="btn btn-primary">
                    Save Store Settings
                  </button>
                </div>
              </form>
            </section>
          )}
        </div>
      </div>

      {/* Product Add/Edit Modal */}
      {editingProduct && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={isNewProduct ? "Add New Product" : "Edit Product"}
        >
          <form className="admin-modal" onSubmit={handleSaveProduct}>
            <div className="drawer-header">
              <div className="drawer-title">
                {isNewProduct ? "Add New Product" : "Edit Product"}
              </div>
              <button
                type="button"
                className="close-drawer"
                onClick={() => setEditingProduct(null)}
              >
                &times;
              </button>
            </div>
            <div className="admin-modal-body">
              <div className="admin-form-grid">
                <div className="admin-field full">
                  <label>Product Name</label>
                  <input
                    required
                    className="admin-input"
                    value={editingProduct.name}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        name: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Brand</label>
                  <input
                    required
                    className="admin-input"
                    value={editingProduct.brand}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        brand: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Category</label>
                  <select
                    className="admin-select"
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value,
                      })
                    }
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="admin-field">
                  <label>Sale Price (₹)</label>
                  <input
                    required
                    type="number"
                    className="admin-input"
                    value={editingProduct.price}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        price: Number(e.target.value) || 0,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Original Price (₹)</label>
                  <input
                    type="number"
                    className="admin-input"
                    value={editingProduct.originalPrice}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        originalPrice: Number(e.target.value) || 0,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Stock Status</label>
                  <select
                    className="admin-select"
                    value={editingProduct.stockStatus}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        stockStatus: e.target.value,
                      })
                    }
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
                <div className="admin-field">
                  <label>Puff Count (blank for kits/salts)</label>
                  <input
                    type="number"
                    className="admin-input"
                    value={editingProduct.puffCount ?? ""}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        puffCount: e.target.value ? Number(e.target.value) : null,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Primary Flavor / Variant</label>
                  <input
                    className="admin-input"
                    value={editingProduct.flavor}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        flavor: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Flavors List (comma separated)</label>
                  <input
                    className="admin-input"
                    value={editingProduct.flavors.join(", ")}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        flavors: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>
                <div className="admin-field full">
                  <label>Image Filename or URL</label>
                  <input
                    className="admin-input"
                    value={editingProduct.image}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        image: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field full">
                  <label>Description</label>
                  <textarea
                    className="admin-textarea"
                    value={editingProduct.description}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        description: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field full">
                  <label className="custom-checkbox">
                    <input
                      type="checkbox"
                      checked={editingProduct.featured}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          featured: e.target.checked,
                        })
                      }
                    />
                    <span>Mark as Featured Edition</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="admin-modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: "10px 18px" }}
                onClick={() => setEditingProduct(null)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ padding: "10px 18px" }}
              >
                {isNewProduct ? "Create Product" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Manual Order Modal */}
      {showNewOrderModal && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Log Manual Order"
        >
          <form className="admin-modal" onSubmit={handleCreateManualOrder}>
            <div className="drawer-header">
              <div className="drawer-title">Log Manual Noida Order</div>
              <button
                type="button"
                className="close-drawer"
                onClick={() => setShowNewOrderModal(false)}
              >
                &times;
              </button>
            </div>
            <div className="admin-modal-body">
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label>Customer Name</label>
                  <input
                    required
                    className="admin-input"
                    placeholder="e.g. Siddharth Nair"
                    value={manualOrderForm.customerName}
                    onChange={(e) =>
                      setManualOrderForm({
                        ...manualOrderForm,
                        customerName: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Noida Delivery Zone</label>
                  <select
                    className="admin-select"
                    value={manualOrderForm.area}
                    onChange={(e) =>
                      setManualOrderForm({
                        ...manualOrderForm,
                        area: e.target.value,
                      })
                    }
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
                </div>
                <div className="admin-field full">
                  <label>Address / Landmark</label>
                  <input
                    className="admin-input"
                    placeholder="e.g. Tower B, Sector 76"
                    value={manualOrderForm.address}
                    onChange={(e) =>
                      setManualOrderForm({
                        ...manualOrderForm,
                        address: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Product</label>
                  <select
                    className="admin-select"
                    value={manualOrderForm.productId || products[0]?.id || ""}
                    onChange={(e) =>
                      setManualOrderForm({
                        ...manualOrderForm,
                        productId: e.target.value,
                      })
                    }
                  >
                    {products.slice(0, 50).map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (₹{p.price})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="admin-field">
                  <label>Quantity</label>
                  <input
                    type="number"
                    min={1}
                    className="admin-input"
                    value={manualOrderForm.quantity}
                    onChange={(e) =>
                      setManualOrderForm({
                        ...manualOrderForm,
                        quantity: Number(e.target.value) || 1,
                      })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="admin-modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: "10px 18px" }}
                onClick={() => setShowNewOrderModal(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ padding: "10px 18px" }}
              >
                Save Order
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Blog Add/Edit Modal */}
      {editingBlog && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Edit Journal Article"
        >
          <form className="admin-modal" onSubmit={handleSaveBlog}>
            <div className="drawer-header">
              <div className="drawer-title">
                {isNewBlog ? "Publish Journal Guide" : "Edit Journal Guide"}
              </div>
              <button
                type="button"
                className="close-drawer"
                onClick={() => setEditingBlog(null)}
              >
                &times;
              </button>
            </div>
            <div className="admin-modal-body">
              <div className="admin-form-grid">
                <div className="admin-field full">
                  <label>Article Title</label>
                  <input
                    required
                    className="admin-input"
                    value={editingBlog.title}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, title: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Category</label>
                  <input
                    className="admin-input"
                    value={editingBlog.category}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        category: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Author</label>
                  <input
                    className="admin-input"
                    value={editingBlog.author}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, author: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Date</label>
                  <input
                    className="admin-input"
                    value={editingBlog.date}
                    onChange={(e) =>
                      setEditingBlog({ ...editingBlog, date: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Read Time</label>
                  <input
                    className="admin-input"
                    value={editingBlog.readTime}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        readTime: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field full">
                  <label>Article HTML Content</label>
                  <textarea
                    className="admin-textarea"
                    style={{ minHeight: 160 }}
                    value={editingBlog.bodyHtml}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        bodyHtml: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>
            <div className="admin-modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: "10px 18px" }}
                onClick={() => setEditingBlog(null)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ padding: "10px 18px" }}
              >
                {isNewBlog ? "Publish Article" : "Save Article"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
