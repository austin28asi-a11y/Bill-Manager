import { createFileRoute, Link } from "@tanstack/react-router";
import { getTrendingProducts, type Product } from "~/data/products";
import { getPaymentLink } from "~/data/payment-links";
import { baseMeta, canonicalLink, organizationLd } from "~/data/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...baseMeta({
        ogType: "website",
        path: "/",
      }),
    ],
    links: [canonicalLink("/")],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(organizationLd()),
      },
    ],
  }),
  component: Home,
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

function getGradient(index: number): string {
  return GRADIENT_COLORS[index % GRADIENT_COLORS.length];
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const paymentLink = getPaymentLink(product.slug);

  return (
    <div
      className="group flex flex-col overflow-hidden rounded-lg border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      style={{
        backgroundColor: "var(--color-bg-card)",
        borderColor: "var(--color-border)",
      }}
    >
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="flex flex-col"
      >
        {/* Image placeholder */}
        <div
          className={`flex h-48 items-center justify-center bg-gradient-to-br ${getGradient(index)} p-6`}
        >
          <span
            className="text-center text-sm font-semibold text-white drop-shadow-md"
            style={{ fontFamily: "var(--font-headline)" }}
          >
            {product.name}
          </span>
        </div>
        <div className="flex flex-col gap-2 p-4 pb-2">
          <span
            className="inline-block w-fit rounded-full px-2 py-0.5 text-xs font-medium"
            style={{
              backgroundColor: "var(--color-accent-primary)",
              color: "#fff",
            }}
          >
            {product.category}
          </span>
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
      <div className="px-4 pb-4 pt-0">
        {paymentLink ? (
          <a
            href={paymentLink}
            className="inline-flex w-full items-center justify-center gap-1 rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 hover:opacity-90"
            style={{
              backgroundColor: "var(--color-sunset-coral)",
              color: "#fff",
              fontFamily: "var(--font-body)",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            Buy
          </a>
        ) : (
          <span
            className="inline-flex w-full items-center justify-center rounded-full px-3 py-2 text-sm font-medium opacity-50"
            style={{
              backgroundColor: "var(--color-bg-elevated)",
              color: "var(--color-text-muted)",
              fontFamily: "var(--font-body)",
            }}
          >
            Coming Soon
          </span>
        )}
      </div>
    </div>
  );
}

function Home() {
  const trending = getTrendingProducts();

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section
        className="relative flex min-h-[80dvh] items-center justify-center overflow-hidden px-4 py-20"
        style={{
          background: "linear-gradient(160deg, #0F0F1A 0%, #1A1035 40%, #2D1455 70%, #3D1A6E 100%)",
        }}
      >
        {/* Hero BG SVG overlay */}
        <img
          src="/src/assets/hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <h1
            className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-7xl"
            style={{
              fontFamily: "var(--font-headline)",
              color: "var(--color-text-primary)",
            }}
          >
            Your Radar for{" "}
            <span
              className="text-gradient-brand"
            >
              What's Next
            </span>
          </h1>
          <p
            className="max-w-xl text-lg sm:text-xl"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-text-secondary)",
              lineHeight: "var(--line-height-relaxed)",
            }}
          >
            AI-powered trend drops. Shop the moment before it's everywhere.
          </p>
          <a
            href="#trending"
            className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{
              backgroundColor: "var(--color-sunset-coral)",
              color: "#fff",
              fontFamily: "var(--font-body)",
              boxShadow: "var(--shadow-glow-coral)",
            }}
          >
            Shop Trending
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 13l5 5 5-5" />
              <path d="M7 6l5 5 5-5" />
            </svg>
          </a>
        </div>
      </section>

      {/* Trending Now Grid */}
      <section
        id="trending"
        className="px-4 py-16"
        style={{ backgroundColor: "var(--color-bg-primary)" }}
      >
        <div className="mx-auto max-w-[var(--max-width-site)]">
          <div className="mb-10 flex flex-col gap-2">
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{
                fontFamily: "var(--font-headline)",
                color: "var(--color-text-primary)",
              }}
            >
              Trending Now
            </h2>
            <p
              className="text-base"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-text-secondary)",
              }}
            >
              Hand-picked by AI. Fresh drops, real-time.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trending.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90"
              style={{
                backgroundColor: "var(--color-accent-primary)",
                color: "#fff",
                fontFamily: "var(--font-body)",
              }}
            >
              View All Products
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
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
