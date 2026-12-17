import React from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { DrawersAndFloating } from "./components/DrawersAndFloating";
import { Footer } from "./components/Footer";
import { TopbarHeader } from "./components/TopbarHeader";
import { StoreProvider, useStore } from "./context/StoreContext";
import { AdminPage } from "./pages/AdminPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { BlogsPage } from "./pages/BlogsPage";
import { HomePage } from "./pages/HomePage";
import { InfoPage } from "./pages/InfoPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ShopPage } from "./pages/ShopPage";

function AppShell() {
  const location = useLocation();
  const { toastMessage } = useStore();
  const isAdmin = location.pathname.startsWith("/admin");

  if (isAdmin) {
    return (
      <>
        <Routes>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/*" element={<AdminPage />} />
        </Routes>
        <div
          className={`bag-toast${toastMessage ? " is-visible" : ""}`}
          role="status"
          aria-live="polite"
          hidden={!toastMessage}
        >
          <span className="bag-toast-msg">{toastMessage}</span>
        </div>
      </>
    );
  }

  return (
    <>
      <TopbarHeader />
      <main id="mainContent">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/collections/:slug" element={<ShopPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogPostPage />} />

          <Route path="/about-us" element={<InfoPage pageKey="about-us" />} />
          <Route path="/contact" element={<InfoPage pageKey="contact" />} />
          <Route
            path="/shipping-policy"
            element={<InfoPage pageKey="shipping-policy" />}
          />
          <Route
            path="/refund-policy"
            element={<InfoPage pageKey="refund-policy" />}
          />
          <Route
            path="/privacy-policy"
            element={<InfoPage pageKey="privacy-policy" />}
          />
          <Route
            path="/terms-and-conditions"
            element={<InfoPage pageKey="terms-and-conditions" />}
          />
          <Route
            path="/disclaimer"
            element={<InfoPage pageKey="disclaimer" />}
          />
          <Route path="/faqs" element={<InfoPage pageKey="faqs" />} />
          <Route
            path="/track-order"
            element={<InfoPage pageKey="track-order" />}
          />
          <Route path="/sitemap" element={<InfoPage pageKey="sitemap" />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <DrawersAndFloating />
      <Footer />
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
