import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DrawersAndFloating } from "./components/DrawersAndFloating";
import { Footer } from "./components/Footer";
import { TopbarHeader } from "./components/TopbarHeader";
import { StoreProvider } from "./context/StoreContext";
import locationsSeoRaw from "./data/locationsSeo.json";
import { AboutUsPage } from "./pages/AboutUsPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { BlogsPage } from "./pages/BlogsPage";
import { HomePage } from "./pages/HomePage";
import { InfoPage } from "./pages/InfoPage";
import { LocationLandingPage } from "./pages/LocationLandingPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ShopPage } from "./pages/ShopPage";
import { Product } from "./types";

const locationSlugs = (locationsSeoRaw as { slug: string }[]).map((l) => l.slug);

export function AppRoutes({
  initialProducts,
}: {
  initialProducts?: Product[];
}) {
  return (
    <StoreProvider initialProducts={initialProducts}>
      <TopbarHeader />
      <main id="mainContent">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/collections/:slug" element={<ShopPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogPostPage />} />

          {locationSlugs.map((slug) => (
            <Route
              key={slug}
              path={`/${slug}`}
              element={<LocationLandingPage slug={slug} />}
            />
          ))}

          <Route path="/about-us" element={<AboutUsPage />} />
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
  );
}

export function App({ initialProducts }: { initialProducts?: Product[] }) {
  return (
    <BrowserRouter>
      <AppRoutes initialProducts={initialProducts} />
    </BrowserRouter>
  );
}

export default App;
