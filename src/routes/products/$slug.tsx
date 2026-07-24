import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getProductBySlug } from "~/data/products";
import { getPaymentLink } from "~/data/payment-links";
import { baseMeta, canonicalLink, productLd } from "~/data/seo";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) {
      throw notFound();
    }
    return product;
  },
  head: ({ loaderData }) => ({
    meta: [
      ...baseMeta({
        title: `${loaderData.name} — TrendDrop`,
        description: loaderData.description,
        ogType: "product",
        path: `/products/${loaderData.slug}`,
      }),
    ],
    links: [canonicalLink(`/products/${loaderData.slug}`)],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(productLd(loaderData)),
      },
    ],
  }),
  component: ProductPage,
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

function ProductPage() {
  const product = Route.useLoaderData();
  const gradient = GRADIENT_COLORS[(product.id - 1) % GRADIENT_COLORS.length];

  return (
    <main className="flex-1 px-4 py-12">
      <div className="mx-auto max-w-[var(--max-width-site)]">
        {/* Back link */}
        <Link
          to="/products"
          className="mb-8 inline-flex items-center gap-1 text-sm transition-colors hover:opacity-80"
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
          All Products
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Product image placeholder */}
          <div
            className={`flex min-h-[400px] items-center justify-center rounded-xl bg-gradient-to-br ${gradient} p-12`}
          >
            <span
              className="text-center text-2xl font-bold text-white drop-shadow-lg"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              {product.name}
            </span>
          </div>

          {/* Product details */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-2">
              <span
                className="inline-block rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: "var(--color-accent-primary)",
                  color: "#fff",
                }}
              >
                {product.category}
              </span>
              <span
                className="inline-block rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: "var(--color-bg-elevated)",
                  color: "var(--color-text-secondary)",
                  border: "1px solid var(--color-border)",
                }}
              >
                {product.subcategory}
              </span>
            </div>

            <h1
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{
                fontFamily: "var(--font-headline)",
                color: "var(--color-text-primary)",
              }}
            >
              {product.name}
            </h1>

            <p
              className="text-3xl font-extrabold"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-accent-warm)",
              }}
            >
              ${product.price.toFixed(2)}
            </p>

            <p
              className="text-lg leading-relaxed"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-text-secondary)",
                lineHeight: "var(--line-height-relaxed)",
              }}
            >
              {product.description}
            </p>

            {/* SEO keywords */}
            <div className="flex flex-wrap gap-1">
              {product.seoKeywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-md px-2 py-1 text-xs"
                  style={{
                    backgroundColor: "var(--color-bg-secondary)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {kw}
                </span>
              ))}
            </div>

            {/* Buy Now — Stripe Checkout */}
            {(() => {
              const paymentLink = getPaymentLink(product.slug);
              if (paymentLink) {
                return (
                  <a
                    href={paymentLink}
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
                    style={{
                      backgroundColor: "var(--color-sunset-coral)",
                      color: "#fff",
                      fontFamily: "var(--font-body)",
                      boxShadow: "var(--shadow-glow-coral)",
                    }}
                  >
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
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    Buy Now
                  </a>
                );
              }
              return (
                <button
                  type="button"
                  disabled
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold opacity-50 cursor-not-allowed"
                  style={{
                    backgroundColor: "var(--color-sunset-coral)",
                    color: "#fff",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Coming Soon
                </button>
              );
            })()}

            <p
              className="mt-1 text-xs"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-text-muted)",
              }}
            >
              Secure checkout via Stripe.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
