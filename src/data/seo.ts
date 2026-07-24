import type { Product } from "./products";

const SITE_NAME = "TrendDrop";
const SITE_URL = "https://trendrop.ai";
const SITE_DESCRIPTION =
  "AI-powered trend drops. Shop the moment before it's everywhere. Discover trending products in home decor, tech, fashion, wellness, and more.";
const OG_IMAGE_URL = `${SITE_URL}/favicon-32x32.png`;

/** Creates a canonical URL for the given path */
export function canonicalUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/** Canonical link tag for the given path */
export function canonicalLink(path: string) {
  return { rel: "canonical", href: canonicalUrl(path) };
}

/** Base meta tags shared across all pages (without canonical — add that to links) */
export function baseMeta(
  overrides: {
    title?: string;
    description?: string;
    ogType?: string;
    ogImage?: string;
    path?: string;
  } = {},
) {
  const title = overrides.title ?? `${SITE_NAME} — Your Radar for What's Next`;
  const description = overrides.description ?? SITE_DESCRIPTION;
  const ogType = overrides.ogType ?? "website";
  const ogImage = overrides.ogImage ?? OG_IMAGE_URL;
  const path = overrides.path ?? "/";

  return [
    { title },
    { name: "description", content: description },
    // Open Graph
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: ogImage },
    { property: "og:type", content: ogType },
    { property: "og:url", content: canonicalUrl(path) },
    { property: "og:site_name", content: SITE_NAME },
    // Twitter Card
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ];
}

/** Build Organization JSON-LD for the homepage */
export function organizationLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon-32x32.png`,
    description: SITE_DESCRIPTION,
    sameAs: [],
  };
}

/** Build Product JSON-LD for a product detail page */
export function productLd(product: Product): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category,
    offers: {
      "@type": "Offer",
      price: product.price.toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };
}
