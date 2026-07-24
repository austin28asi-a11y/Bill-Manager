import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
  Link,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";
import logoIcon from "~/assets/logo-icon.svg";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "TrendDrop — Your Radar for What's Next" },
      {
        name: "description",
        content:
          "AI-powered trend drops. Shop the moment before it's everywhere. Discover trending products in home decor, tech, fashion, wellness, and more.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@600;700;800&display=swap",
      },
      { rel: "icon", type: "image/png", href: "/favicon-32x32.png" },
    ],
  }),
  notFoundComponent: () => (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 text-center">
      <h1 className="headline-lg" style={{ color: "var(--color-text-primary)" }}>
        404 — Page Not Found
      </h1>
      <Link
        to="/"
        className="body-base"
        style={{ color: "var(--color-accent-primary)" }}
      >
        Back to Trending
      </Link>
    </div>
  ),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Nav />
      <Outlet />
      <Footer />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-dvh flex-col">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Nav() {
  return (
    <header
      className="sticky top-0 z-[var(--z-sticky)] border-b px-4 py-3"
      style={{
        backgroundColor: "var(--color-bg-primary)",
        borderColor: "var(--color-border)",
      }}
    >
      <div
        className="mx-auto flex max-w-[var(--max-width-site)] items-center justify-between"
      >
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logoIcon}
            alt="TrendDrop"
            className="h-8 w-8"
          />
          <span
            className="text-lg font-bold"
            style={{
              fontFamily: "var(--font-headline)",
              color: "var(--color-text-primary)",
            }}
          >
            TrendDrop
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
          >
            Home
          </Link>
          <Link
            to="/products"
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
          >
            All Products
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer
      className="mt-auto border-t px-4 py-8"
      style={{
        backgroundColor: "var(--color-bg-secondary)",
        borderColor: "var(--color-border)",
      }}
    >
      <div
        className="mx-auto flex max-w-[var(--max-width-site)] flex-col items-center gap-4 text-center"
      >
        <div className="flex items-center gap-2">
          <img src={logoIcon} alt="TrendDrop" className="h-6 w-6" />
          <span
            className="text-base font-bold"
            style={{ fontFamily: "var(--font-headline)", color: "var(--color-text-primary)" }}
          >
            TrendDrop
          </span>
        </div>
        <p
          className="text-sm"
          style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-body)" }}
        >
          Your radar for what's next. AI-powered trend drops, curated daily.
        </p>
        <p
          className="text-xs"
          style={{ color: "var(--color-text-secondary)", fontFamily: "var(--font-body)" }}
        >
          &copy; {new Date().getFullYear()} TrendDrop. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
