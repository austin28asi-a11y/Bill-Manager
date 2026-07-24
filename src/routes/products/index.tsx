import { createFileRoute, Link } from "@tanstack/react-router";
import { products, type Product } from "~/data/products";
import { baseMeta, canonicalLink } from "~/data/seo";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      ...baseMeta({
        title: "All Products — TrendDrop",
        description:
          "Browse our full catalog of 16 trending products across home decor, tech, fashion, wellness, and more. AI-curated, always fresh.",
        ogType: "website",
        path: "/products",
      }),
    ],
    links: [canonicalLink("/products")],
  }),
  component: ProductsPage,
});

const GRADIENT_COLORS = [
  "from-[#7C3AED] to-[#A78BFA]",
  "from-[#FF6B6B] to-[#FCA5A5]",
  "from-[#06B6D4] to-[#67E8F9]",
  "from-[#F59E0B] to-[#FCD34D]",
  "from-[#EC4899] to-[#F9A8D4]",
  "from-[#10B981] to-[#6EE7B7]",
  "from-[#8B5CF6] to-[#C4B5FD]",
  "from-[#F97316] to-[#FDBA74]",
];

function getUniqueCategories(): string[] {
  const cats = products.map((p) => p.category);
  return [...new Set(cats)];
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const gradient = GRADIENT_COLORS[index % GRADIENT_COLORS.length];

  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col overflow-hidden rounded-lg border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      style={{
        backgroundColor: "var(--color-bg-card)",
        borderColor: "var(--color-border)",
      }}
    >
      <div
        className={`flex h-48 items-center justify-center bg-gradient-to-br ${gradient} p-6`}
      >
        <span
          className="text-center text-sm font-semibold text-white drop-shadow-md"
          style={{ fontFamily: "var(--font-headline)" }}
        >
          {product.name}
        </span>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex flex-wrap gap-1">
          <span
            className="inline-block rounded-full px-2 py-0.5 text-xs font-medium"
            style={{
              backgroundColor: "var(--color-accent-primary)",
              color: "#fff",
            }}
          >
            {product.category}
          </span>
        </div>
        <h3
          className="text-base font-semibold"
          style={{
            fontFamily: "var(--font-headline)",
            color: "var(--color-text-inverse)",
          }}
        >
          {product.name}
        </h3>
        <p
          className="text-lg font-bold"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--color-accent-warm)",
          }}
        >
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}

function ProductsPage() {
  const categories = getUniqueCategories();

  return (
    <main className="flex-1 px-4 py-12">
      <div className="mx-auto max-w-[var(--max-width-site)]">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-2">
          <Link
            to="/"
            className="mb-2 inline-flex items-center gap-1 text-sm transition-colors hover:opacity-80"
            style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          <h1
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{
              fontFamily: "var(--font-headline)",
              color: "var(--color-text-primary)",
            }}
          >
            All Products
          </h1>
          <p
            className="text-base"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-text-secondary)",
            }}
          >
            {products.length} trending products across {categories.length} categories
          </p>
        </div>

        {/* Category quick filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span
              key={cat}
              className="rounded-full px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor: "var(--color-bg-elevated)",
                color: "var(--color-text-secondary)",
                border: "1px solid var(--color-border)",
              }}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
