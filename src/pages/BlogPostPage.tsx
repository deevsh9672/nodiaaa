import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { WhatsAppIcon } from "../components/Icons";
import { ProductCard } from "../components/ProductCard";
import { SeoHead, SITE_URL } from "../components/SeoHead";
import { useStore } from "../context/StoreContext";
import blogsRaw from "../data/blogs.json";
import { BlogArticle } from "../types";
import { buildGenericWaUrl } from "../utils/whatsapp";

const blogs = blogsRaw as BlogArticle[];

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, showToast } = useStore();

  const article = blogs.find((b) => b.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!article) {
    return (
      <div className="container" style={{ padding: "80px 32px", textAlign: "center" }}>
        <h1 className="info-h1" style={{ marginBottom: 14 }}>
          Article Not Found
        </h1>
        <Link to="/blogs" className="btn btn-primary">
          Back to Journal
        </Link>
      </div>
    );
  }

  const featuredProducts = products.slice(0, 4);
  const cleanHtml = article.bodyHtml
    .replace(/https?:\/\/(www\.)?thevapeshopdelhi\.com/g, "")
    .replace(/91\d{10}/g, "917340477023");
  const articleDesc =
    cleanHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 158) ||
    article.title;

  return (
    <>
      <SeoHead
        title={`${article.title} | Vape Shop Noida`}
        description={articleDesc}
        canonicalPath={`/blogs/${article.slug}`}
        ogType="article"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Journal", path: "/blogs" },
          { name: article.title, path: `/blogs/${article.slug}` },
        ]}
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: articleDesc,
            author: { "@type": "Person", name: article.author },
            publisher: {
              "@type": "Organization",
              name: "Vape Shop Noida",
              logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/assets/og-vape-shop.webp`,
              },
            },
            mainEntityOfPage: `${SITE_URL}/blogs/${article.slug}`,
          },
        ]}
      />
      <header className="blog-post-header">
        <div className="container">
          <nav
            className="breadcrumbs"
            aria-label="Breadcrumb"
            style={{ justifyContent: "center" }}
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/blogs">Journal</Link>
            <span>/</span>
            <span className="current">{article.category}</span>
          </nav>

          <span className="blog-cat-badge">{article.category}</span>
          <h1 className="blog-h1">{article.title}</h1>
          <div className="blog-meta-row">
            <span>{article.date}</span>
            <span>{article.readTime}</span>
            <span>{article.author}</span>
          </div>

          <div className="blog-share-box">
            <span className="share-title">Share Guide</span>
            <button
              type="button"
              className="share-btn"
              title="Copy guide link"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                showToast("Article link copied");
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
            </button>
            <a
              href={buildGenericWaUrl(
                `Check out this guide from Vape Shop Noida: ${article.title}`
              )}
              className="share-btn"
              target="_blank"
              rel="noopener noreferrer"
              title="Share on WhatsApp"
            >
              <WhatsAppIcon size={14} />
            </a>
          </div>
        </div>
      </header>

      <div className="container blog-main-grid">
        <div className="blog-layout-container">
          <aside className="toc-sticky-box" aria-label="Table of Contents">
            <div className="toc-title">In This Guide</div>
            {article.toc && article.toc.length > 0 ? (
              <ul className="toc-list">
                {article.toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="toc-list">
                <li>
                  <Link to="/shop">Explore Complete Catalog</Link>
                </li>
                <li>
                  <Link to="/collections/disposable-vape">
                    Shop Disposable Vapes
                  </Link>
                </li>
                <li>
                  <Link to="/collections/pod-kits">Shop Refillable Pods</Link>
                </li>
              </ul>
            )}
          </aside>

          <article
            className="article-text-body"
            dangerouslySetInnerHTML={{ __html: cleanHtml }}
          />
        </div>
      </div>

      {featuredProducts.length > 0 && (
        <section className="blog-related-products">
          <div className="container">
            <div className="section-header">
              <span className="editorial-eyebrow">Featured In Stock</span>
              <h2 className="section-h2">Popular Noida Editions</h2>
            </div>
            <div className="products-grid">
              {featuredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
