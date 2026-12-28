import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { SERVICES } from "@/content/services";
import { WORK } from "@/content/work";

// The organization as referenced from other pages' structured data. Named in full
// because Google does not follow @id references across pages; the full node is on the home page.
export const ORG_REF = {
  "@type": "Organization",
  "@id": "https://modakoda.com/#organization",
  name: "Modakoda",
  url: "https://modakoda.com/",
  logo: "https://modakoda.com/favicon.png",
};

// Social preview for every page; source: scripts/og.html (rendered at 1200x630).
export const OG_IMAGE = "https://modakoda.com/og.png";
export const OG_IMAGE_META = [
  { property: "og:image", content: OG_IMAGE },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  {
    property: "og:image:alt",
    content: "Modakoda: software built to outlast trends",
  },
  { name: "twitter:image", content: OG_IMAGE },
];

// Shared by every page: links point at "/#section" so they also work from sub-pages.
export const WRAP = "mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10";
export const BTN =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium transition-colors";

const NAV = [
  { label: "Services", href: "/services/" },
  { label: "AI", href: "/#ai" },
  { label: "Work", href: "/work/" },
  { label: "Company", href: "/#company" },
  { label: "Contact", href: "/#contact" },
];

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    // A span, not a div, so it can sit inside a heading.
    <span className={`eyebrow flex items-center gap-3 ${className}`}>
      {/* Terminal cursor block. */}
      <span aria-hidden="true" className="h-3 w-1.5 bg-signal" />
      {children}
    </span>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // Section links ("/#ai") are never "current"; page links match their subpages too.
  const current = (href: string) =>
    !href.includes("#") && pathname.startsWith(href) ? "page" : undefined;
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setOpen(false);
      }
    }
    function handleScroll() {
      setOpen(false);
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    if (open) {
      document.addEventListener("click", handleClick);
      document.addEventListener("scroll", handleScroll, true);
      document.addEventListener("keydown", handleKey);
    }
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("scroll", handleScroll, true);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className={`${WRAP} h-16 flex items-center justify-between`}>
          <a href="/" className="flex h-16 items-center">
            <span className="sr-only">Modakoda</span>
            <span
              aria-hidden="true"
              className="font-mono text-lg lg:text-xl font-semibold leading-none tracking-tight"
            >
              <span className="text-signal">&lt;</span>
              modakoda
              <span className="text-signal">/&gt;</span>
            </span>
          </a>

          <nav
            aria-label="Main"
            className="hidden md:flex items-center gap-5 lg:gap-9"
          >
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                aria-current={current(n.href)}
                className="py-2 font-mono text-[13px] text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:underline aria-[current=page]:decoration-signal aria-[current=page]:underline-offset-8 transition-colors"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/#contact"
              className={`${BTN} max-md:hidden !min-h-10 !px-5 bg-foreground text-background hover:bg-foreground/85`}
            >
              Start a project
            </a>
            <button
              ref={buttonRef}
              onClick={() => setOpen((v) => !v)}
              className="md:hidden relative -mr-2 size-11 flex items-center justify-center"
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <div
                className="absolute w-6 h-0.5 bg-foreground transition-all duration-300"
                style={{
                  transform: open ? "rotate(45deg)" : "translateY(-4px)",
                }}
              />
              <div
                className="absolute w-6 h-0.5 bg-foreground transition-all duration-300"
                style={{
                  transform: open ? "rotate(-45deg)" : "translateY(4px)",
                }}
              />
            </button>
          </div>
        </div>

        {open && (
          <div
            id="mobile-menu"
            ref={menuRef}
            className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border shadow-xl animate-rise"
          >
            <nav
              aria-label="Main"
              className="px-5 sm:px-8 pt-2 pb-6 flex flex-col"
            >
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  aria-current={current(n.href)}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl py-3.5 border-b border-border aria-[current=page]:text-signal"
                >
                  {n.label}
                </a>
              ))}
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className={`${BTN} mt-6 bg-foreground text-background`}
              >
                Start a project
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

// Cloudflare's email obfuscation rewrites addresses in the served HTML, which breaks hydration (React #418).
// email_off opts the text out. Only pass hardcoded strings: this is raw HTML.
export const emailOff = (text: string) => ({
  __html: `<!--email_off-->${text}<!--/email_off-->`,
});

function CopyableValue({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // silently fail
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex min-h-8 items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
      title="Click to copy"
      aria-label={`Copy ${value}`}
    >
      <span dangerouslySetInnerHTML={emailOff(value)} />
      <span aria-live="polite" className="inline-flex">
        {copied ? (
          <span className="text-emerald-700 text-[10px] uppercase tracking-wider">
            Copied
          </span>
        ) : (
          <svg
            aria-hidden="true"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-40 hover:opacity-100 transition-opacity"
          >
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
        )}
      </span>
    </button>
  );
}

export function Footer() {
  return (
    <footer className="py-8 sm:py-10">
      {/* Site-wide links so every page passes link weight to the service pages. */}
      <nav
        aria-label="Services"
        className={`${WRAP} mb-6 flex flex-wrap gap-x-6 gap-y-2 border-b border-border pb-6 text-sm`}
      >
        {SERVICES.map((s) => (
          <a
            key={s.slug}
            href={`/services/${s.slug}/`}
            className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground"
          >
            {s.name}
          </a>
        ))}
      </nav>
      {/* Our own products have their own sites; a link from every page lets search engines find them. */}
      <nav
        aria-label="Products"
        className={`${WRAP} mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border pb-6 text-sm`}
      >
        <span className="text-muted-foreground/70">Our products</span>
        {WORK.filter((w) => w.discipline === "Own product" && w.href).map(
          (w) => (
            <a
              key={w.client}
              href={w.href}
              className="inline-flex min-h-8 items-center text-muted-foreground hover:text-foreground"
            >
              {w.client}
            </a>
          ),
        )}
      </nav>
      <div
        className={`${WRAP} flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-muted-foreground`}
      >
        <div>
          <div>© {new Date().getFullYear()} Modakoda. All rights reserved.</div>
          <div className="mt-1 flex flex-wrap items-center gap-x-2">
            <span>
              Reg. code <CopyableValue value="304307868" />
            </span>
            <span className="opacity-30">·</span>
            <span>
              VAT <CopyableValue value="LT100012594513" />
            </span>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/modakoda"
            target="_blank"
            rel="noopener noreferrer me"
            className="inline-flex min-h-8 items-center hover:text-foreground"
          >
            GitHub
          </a>
          <CopyableValue value="info@modakoda.com" />
        </div>
      </div>
    </footer>
  );
}

// Closing call to action at the end of inner pages.
export function CtaRow({
  title,
  label = "Start a project",
}: {
  title: string;
  label?: string;
}) {
  return (
    <div className="flex flex-col items-start gap-4 border-t border-border py-12 sm:flex-row sm:items-center sm:justify-between">
      <p className="font-display text-2xl">{title}</p>
      <a
        href="/#contact"
        className={`${BTN} bg-foreground text-background hover:bg-foreground/85`}
      >
        {label}
      </a>
    </div>
  );
}
