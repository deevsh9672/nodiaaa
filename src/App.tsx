import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DrawersAndFloating } from "./components/DrawersAndFloating";
import { Footer } from "./components/Footer";
import { TopbarHeader } from "./components/TopbarHeader";
import { StoreProvider } from "./context/StoreContext";
import { BlogPostPage } from "./pages/BlogPostPage";
import { BlogsPage } from "./pages/BlogsPage";
import { HomePage } from "./pages/HomePage";
import { InfoPage } from "./pages/InfoPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ShopPage } from "./pages/ShopPage";

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <TopbarHeader />
        <main id="mainContent">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/collections/:slug" element={<ShopPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:slug" element={<BlogPostPage />} />

            <Route
              path="/about-us"
              element={<InfoPage pageKey="about-us" />}
            />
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
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
