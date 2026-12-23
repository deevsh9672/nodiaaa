import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { BagItem, Product } from "../types";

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
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);
const BAG_STORAGE_KEY = "vsd_order_bag_v1";

export function StoreProvider({
  children,
  initialProducts,
}: {
  children: React.ReactNode;
  initialProducts?: Product[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts ?? []);
  const [loading, setLoading] = useState(!initialProducts);
  const [bag, setBag] = useState<BagItem[]>([]);
  const bagHydratedRef = useRef(false);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.removeItem("vsd_admin_settings_v1");
      localStorage.removeItem("vsd_admin_products_v1");
      localStorage.removeItem("vsd_admin_orders_v1");
      localStorage.removeItem("vsd_admin_blogs_v1");
    } catch {
      // ignore
    }

    if (initialProducts && initialProducts.length > 0) {
      return;
    }

    let active = true;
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
  }, [initialProducts]);

  useEffect(() => {
    if (!bagHydratedRef.current) {
      bagHydratedRef.current = true;
      try {
        const saved = localStorage.getItem(BAG_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as BagItem[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setBag(parsed);
          }
        }
      } catch {
        // ignore storage read errors
      }
      return;
    }
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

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
