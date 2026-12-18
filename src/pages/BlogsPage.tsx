import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { SeoHead, SITE_URL } from "../components/SeoHead";
import blogsRaw from "../data/blogs.json";
import { BlogArticle } from "../types";

const blogs = blogsRaw as BlogArticle[];

export function BlogsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="container">
      <SeoHead
        title="The Journal & Vaping Guides | Vape Shop Noida"
        description="Read buying guides, scratch-QR authenticity checks, Elf Bar and IGET reviews, and Noida delivery information at Vape Shop Noida."
        canonicalPath="/blogs"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Journal", path: "/blogs" },
        ]}
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Vape Shop Noida Journal",
            url: `${SITE_URL}/blogs`,
          },
        ]}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span className="current">Journal</span>
      </nav>

      <header className="blog-list-header">
        <span className="editorial-eyebrow">The Journal</span>
        <h1 className="category-h1">
          Notes on Hardware, Flavors &amp; Noida Delivery
        </h1>
        <p className="category-seo-description">
          Independent buying guides, scratch-QR authentication checks, device
          reviews, and flavor comparisons curated for adult consumers across
          Noida, Noida Extension, and Greater Noida.
        </p>
      </header>

      <section className="blog-grid-section" style={{ paddingTop: 40 }}>
        <div className="blog-grid">
          {blogs.map((b) => {
            const snippet = b.bodyHtml
              .replace(/<[^>]+>/g, " ")
              .replace(/\s+/g, " ")
              .trim()
              .slice(0, 118);
            return (
              <article className="blog-card" key={b.slug}>
                <div className="blog-card-meta">
                  <span>{b.category}</span>
                  <span>{b.date}</span>
                </div>
                <h2 className="blog-card-title">
                  <Link to={`/blogs/${b.slug}`}>{b.title}</Link>
                </h2>
                <p className="blog-card-desc">{snippet}...</p>
                <Link to={`/blogs/${b.slug}`} className="blog-card-link">
                  Read Article &rarr;
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
