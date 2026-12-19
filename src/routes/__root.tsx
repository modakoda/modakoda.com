import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";
import { BTN, Eyebrow, Footer, Nav, WRAP } from "@/components/site";

import "@fontsource/outfit/300.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main id="main" className="pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className={WRAP}>
          <h1 className="max-w-3xl text-display text-[clamp(2.5rem,6vw,5rem)] font-medium text-balance">
            <Eyebrow className="mb-5 leading-normal">Error 404</Eyebrow>
            This page doesn&rsquo;t exist.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            It may have moved, or the link may be mistyped. These are the pages
            most people are looking for.
          </p>
          {/* Old or mistyped links still lead somewhere useful. */}
          <nav aria-label="Popular pages" className="mt-10 max-w-3xl">
            <ul className="divide-y divide-border border-y border-border">
              {[
                ["Services", "/services/"],
                ["AI and LLM integration", "/services/ai-integration/"],
                ["Insurance software", "/services/insurance-software/"],
                ["Our work", "/work/"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="flex min-h-14 items-center justify-between font-display text-xl hover:text-signal"
                  >
                    {label}
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="/"
              className={`${BTN} bg-foreground text-background hover:bg-foreground/85`}
            >
              Go to the home page
            </a>
            <a
              href="/#contact"
              className={`${BTN} border border-border hover:border-foreground`}
            >
              Contact us
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-medium tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back
          home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Modakoda" },
      // Defaults for unmatched URLs (404.html); routes override title and robots.
      { title: "Page not found — Modakoda" },
      { name: "robots", content: "noindex" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Modakoda" },
      { property: "og:locale", content: "en_US" },
      { name: "theme-color", content: "#f5f3ee" },
    ],
    links: [
      {
        rel: "icon",
        type: "image/x-icon",
        href: "/favicon.ico",
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "512x512",
        href: "/favicon.png",
      },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      // Chrome/Edge prerender an internal page on hover or touch, so the click opens instantly.
      {
        type: "speculationrules",
        children: JSON.stringify({
          prerender: [{ where: { href_matches: "/*" }, eagerness: "moderate" }],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const router = useRouter();
  // 404.html is the SPA shell, which renders no route; give it the not-found page so
  // the client (which matches no route for an unknown URL) hydrates the same markup.
  if (router.isShell()) return <NotFoundComponent />;
  // Required: nested routes render here. Removing <Outlet /> breaks all child routes.
  return <Outlet />;
}
