import React, { createContext, useContext, useEffect, useState } from "react";
import blogsRaw from "../data/blogs.json";
import {
  AdminOrder,
  BagItem,
  BlogArticle,
  OrderStatus,
  Product,
  SiteSettings,
} from "../types";
import {
  EXPRESS_DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  STORE_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from "../utils/whatsapp";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  storeName: "Vape Shop Noida",
  storeSubline: "Noida Reserve",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: WHATSAPP_DISPLAY,
  email: STORE_EMAIL,
  address:
    "Sector 18 Market, Noida, Uttar Pradesh 201301 & Sector 62 IT Park, Noida 201309",
  freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
  expressDeliveryFee: EXPRESS_DELIVERY_FEE,
  topMarqueeText:
    "DIRECT FROM AUTHORIZED CHANNELS · 100% AUTHENTIC QR VERIFIED    SAME-DAY EXPRESS DELIVERY ACROSS NOIDA    FLAT 10% OFF SITEWIDE    DISCREET SEALED PACKAGING",
  darkMarqueeText:
    "FLAT 10% OFF ON ALL DISPOSABLES, POD KITS & NIC SALTS  ·  SERVING SECTOR 18, SECTOR 50, SECTOR 62, SECTOR 76, SECTOR 137 EXPRESSWAY & GREATER NOIDA  ·  18+ ADULTS ONLY",
};

const SEED_ORDERS: AdminOrder[] = [
  {
    id: "VSN-2614",
    createdAt: "2026-12-16 19:15",
    customerName: "Rohan Verma",
    area: "Sector 18 / Film City / Sector 15",
    address: "Near Sector 18 Metro Gate 2, 201301",
    items: [
      {
        productId: "prod_olivebar80k",
        name: "Olivebar 80K Puffs",
        flavor: "Frozen Peach Lychee Blackcurrant",
        quantity: 1,
        price: 3500,
      },
    ],
    subtotal: 3500,
    deliveryFee: 0,
    total: 3500,
    status: "Out for Delivery",
    source: "Order Bag",
  },
  {
    id: "VSN-2613",
    createdAt: "2026-12-16 17:42",
    customerName: "Ananya Kapoor",
    area: "Sector 50 / Sector 61 / Sector 62",
    address: "Stellar IT Park, Sector 62, 201309",
    items: [
      {
        productId: "prod_elfbar_trio",
        name: "Elfbar Trio 40K Puffs",
        flavor: "Peach Ice",
        quantity: 1,
        price: 2800,
      },
      {
        productId: "prod_nasty_kiwi",
        name: "Nasty Bar Kiwi Passion Fruit Guava – (8500 Puffs)",
        flavor: "Kiwi Passion Fruit Guava",
        quantity: 1,
        price: 1800,
      },
    ],
    subtotal: 4600,
    deliveryFee: 0,
    total: 4600,
    status: "Delivered",
    source: "Order Bag",
  },
  {
    id: "VSN-2612",
    createdAt: "2026-12-16 15:20",
    customerName: "Kabir Malhotra",
    area: "Sector 135 / 137 / 142 Expressway",
    address: "Advant Navis Business Park, Sector 142",
    items: [
      {
        productId: "prod_crown_40k",
        name: "Crown Bar 40K Puffs",
        flavor: "Watermelon Lime",
        quantity: 1,
        price: 2800,
      },
    ],
    subtotal: 2800,
    deliveryFee: 150,
    total: 2950,
    status: "QR Photo Sent",
    source: "Order Bag",
  },
  {
    id: "VSN-2611",
    createdAt: "2026-12-16 13:05",
    customerName: "Vikram Singh",
    area: "Gaur City / Noida Extension",
    address: "Gaur City 2, 14th Avenue",
    items: [
      {
        productId: "prod_uwell_g3",
        name: "Uwell G3 Pro",
        flavor: "Black",
        quantity: 1,
        price: 5000,
      },
    ],
    subtotal: 5000,
    deliveryFee: 0,
    total: 5000,
    status: "Pending WhatsApp",
    source: "Order Bag",
  },
  {
    id: "VSN-2610",
    createdAt: "2026-12-15 21:10",
    customerName: "Mehak Gupta",
    area: "Pari Chowk / Greater Noida",
    address: "Alpha 1 Commercial Belt, Greater Noida",
    items: [
      {
        productId: "prod_iget_move",
        name: "Iget Move B50000 (50k Puffs – 2 Flavours In 1 Device)",
        flavor: "Cherry Cola & Blueberry",
        quantity: 1,
        price: 3000,
      },
    ],
    subtotal: 3000,
    deliveryFee: 0,
    total: 3000,
    status: "Delivered",
    source: "Manual",
  },
];

interface StoreContextValue {
  products: Product[];
  loading: boolean;
  bag: BagItem[];
  bagCount: number;
  bagSubtotal: number;
  addToBag: (product: Product, flavor?: string, quantity?: number) => void;
  updateBagQuantity: (productId: string, flavor: string, quantity: number) => void;
  removeFromBag: (productId: string, flavor: string) => void;
  clearBag: () => void;
  isBagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  isMobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
  // Admin & live settings
  settings: SiteSettings;
  updateSettings: (next: Partial<SiteSettings>) => void;
  resetSettings: () => void;
  upsertProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  resetCatalog: () => void;
  orders: AdminOrder[];
  recordOrder: (order: Omit<AdminOrder, "id" | "createdAt">) => AdminOrder;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  deleteOrder: (orderId: string) => void;
  blogs: BlogArticle[];
  upsertBlog: (article: BlogArticle) => void;
  deleteBlog: (slug: string) => void;
  resetAllAdminData: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);
const BAG_STORAGE_KEY = "vsd_order_bag_v1";
const PRODUCTS_STORAGE_KEY = "vsd_admin_products_v1";
const SETTINGS_STORAGE_KEY = "vsd_admin_settings_v1";
const ORDERS_STORAGE_KEY = "vsd_admin_orders_v1";
const BLOGS_STORAGE_KEY = "vsd_admin_blogs_v1";

function safeParse<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [bag, setBag] = useState<BagItem[]>(() =>
    safeParse<BagItem[]>(BAG_STORAGE_KEY, [])
  );
  const [settings, setSettings] = useState<SiteSettings>(() => ({
    ...DEFAULT_SITE_SETTINGS,
    ...safeParse<Partial<SiteSettings>>(SETTINGS_STORAGE_KEY, {}),
  }));
  const [orders, setOrders] = useState<AdminOrder[]>(() =>
    safeParse<AdminOrder[]>(ORDERS_STORAGE_KEY, SEED_ORDERS)
  );
  const [blogs, setBlogs] = useState<BlogArticle[]>(() =>
    safeParse<BlogArticle[]>(BLOGS_STORAGE_KEY, blogsRaw as BlogArticle[])
  );

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const savedProducts = safeParse<Product[] | null>(
      PRODUCTS_STORAGE_KEY,
      null
    );
    if (savedProducts && Array.isArray(savedProducts) && savedProducts.length > 0) {
      setProducts(savedProducts);
      setLoading(false);
      return;
    }
    fetch("/assets/products.json")
      .then((res) => res.json())
      .then((data: Product[]) => {
        if (active) {
          setProducts(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(BLOGS_STORAGE_KEY, JSON.stringify(blogs));
    } catch {
      // ignore
    }
  }, [blogs]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  const persistProducts = (next: Product[]) => {
    setProducts(next);
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addToBag = (product: Product, flavor?: string, quantity = 1) => {
    const chosenFlavor = flavor || product.flavor || "Standard";
    setBag((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.flavor === chosenFlavor
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + quantity,
        };
        return next;
      }
      return [...prev, { product, flavor: chosenFlavor, quantity }];
    });
    showToast(`Added ${product.name} to Order Bag`);
  };

  const updateBagQuantity = (
    productId: string,
    flavor: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromBag(productId, flavor);
      return;
    }
    setBag((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.flavor === flavor
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromBag = (productId: string, flavor: string) => {
    setBag((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.flavor === flavor)
      )
    );
  };

  const clearBag = () => setBag([]);

  const updateSettings = (next: Partial<SiteSettings>) => {
    setSettings((prev) => ({ ...prev, ...next }));
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SITE_SETTINGS);
    try {
      localStorage.removeItem(SETTINGS_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const upsertProduct = (product: Product) => {
    const exists = products.some((p) => p.id === product.id);
    const next = exists
      ? products.map((p) => (p.id === product.id ? product : p))
      : [product, ...products];
    persistProducts(next);
  };

  const deleteProduct = (productId: string) => {
    persistProducts(products.filter((p) => p.id !== productId));
  };

  const resetCatalog = () => {
    try {
      localStorage.removeItem(PRODUCTS_STORAGE_KEY);
    } catch {
      // ignore
    }
    fetch("/assets/products.json")
      .then((res) => res.json())
      .then((data: Product[]) => setProducts(data));
  };

  const recordOrder = (orderInput: Omit<AdminOrder, "id" | "createdAt">) => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const createdAt = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
      now.getDate()
    )} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const nextNum = 2615 + orders.length;
    const newOrder: AdminOrder = {
      ...orderInput,
      id: `VSN-${nextNum}`,
      createdAt,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  const upsertBlog = (article: BlogArticle) => {
    setBlogs((prev) => {
      const exists = prev.some((b) => b.slug === article.slug);
      return exists
        ? prev.map((b) => (b.slug === article.slug ? article : b))
        : [article, ...prev];
    });
  };

  const deleteBlog = (slug: string) => {
    setBlogs((prev) => prev.filter((b) => b.slug !== slug));
  };

  const resetAllAdminData = () => {
    resetSettings();
    resetCatalog();
    setOrders(SEED_ORDERS);
    setBlogs(blogsRaw as BlogArticle[]);
    try {
      localStorage.removeItem(ORDERS_STORAGE_KEY);
      localStorage.removeItem(BLOGS_STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast("All store data reset to defaults");
  };

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const bagSubtotal = bag.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        products,
        loading,
        bag,
        bagCount,
        bagSubtotal,
        addToBag,
        updateBagQuantity,
        removeFromBag,
        clearBag,
        isBagOpen,
        openBag: () => {
          setQuickViewProduct(null);
          setIsMobileMenuOpen(false);
          setIsBagOpen(true);
        },
        closeBag: () => setIsBagOpen(false),
        quickViewProduct,
        openQuickView: (p) => {
          setIsBagOpen(false);
          setIsMobileMenuOpen(false);
          setQuickViewProduct(p);
        },
        closeQuickView: () => setQuickViewProduct(null),
        isMobileMenuOpen,
        openMobileMenu: () => setIsMobileMenuOpen(true),
        closeMobileMenu: () => setIsMobileMenuOpen(false),
        toastMessage,
        showToast,
        settings,
        updateSettings,
        resetSettings,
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
        resetAllAdminData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
