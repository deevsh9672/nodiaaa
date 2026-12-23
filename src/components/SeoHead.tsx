import { useEffect } from "react";

export const SITE_URL = "https://vapeshopnoidaa.in";
export const SITE_NAME = "Vape Shop Noida";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/og-vape-shop.webp`;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: "website" | "article" | "product";
  ogImage?: string;
  robots?: string;
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Record<string, unknown>[];
}

function upsertMeta(
  attrName: "name" | "property",
  attrValue: string,
  content: string
) {
  let el = document.head.querySelector(
    `meta[${attrName}="${attrValue}"]`
  ) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(
    `link[rel="${rel}"]`
  ) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function SeoHead({
  title,
  description,
  canonicalPath = "/",
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  robots = "index, follow",
  breadcrumbs,
  schemas = [],
}: SeoHeadProps) {
  useEffect(() => {
    const cleanPath = canonicalPath.startsWith("/")
      ? canonicalPath
      : `/${canonicalPath}`;
    const canonicalUrl = `${SITE_URL}${cleanPath === "/" ? "/" : cleanPath}`;
    const resolvedOgImage = ogImage.startsWith("http")
      ? ogImage
      : `${SITE_URL}${ogImage.startsWith("/") ? ogImage : `/${ogImage}`}`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots);
    upsertLink("canonical", canonicalUrl);

    // Open Graph
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", resolvedOgImage);
    upsertMeta("property", "og:image:alt", title);
    upsertMeta("property", "og:locale", "en_IN");
    upsertMeta("property", "og:site_name", SITE_NAME);

    // Twitter Cards
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", resolvedOgImage);
    upsertMeta("name", "twitter:image:alt", title);

    // Replace dynamic JSON-LD schemas for the active route
    document.head
      .querySelectorAll('script[data-seo-schema="dynamic"]')
      .forEach((node) => node.remove());

    const allSchemas: Record<string, unknown>[] = [...schemas];
    if (breadcrumbs && breadcrumbs.length > 0) {
      allSchemas.unshift(buildBreadcrumbSchema(breadcrumbs));
    }

    allSchemas.forEach((schemaObj) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-schema", "dynamic");
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });

    return () => {
      document.head
        .querySelectorAll('script[data-seo-schema="dynamic"]')
        .forEach((node) => node.remove());
    };
  }, [
    title,
    description,
    canonicalPath,
    ogType,
    ogImage,
    robots,
    breadcrumbs,
    schemas,
  ]);

  return null;
}
