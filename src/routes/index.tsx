import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  BTN,
  Eyebrow,
  Footer,
  Nav,
  OG_IMAGE,
  OG_IMAGE_META,
  WRAP,
  emailOff,
} from "@/components/site";
import { CASE_STUDIES } from "@/content/case-studies";
import { WORK } from "@/content/work";
import { SERVICES as SERVICE_PAGES } from "@/content/services";

const SITE_URL = "https://modakoda.com";
const DESCRIPTION =
  "Software development company in Vilnius, Lithuania. Custom software, AI integration and process automation for insurance, fintech and media teams.";

export const Route = createFileRoute("/")({
  head: ({ match }) => {
    // The SPA shell (404.html) renders only the root route, leaving this match unloaded; it must not carry this page's meta.
    if (match.status !== "success") return {};
    return HEAD;
  },
  component: Index,
});

const HEAD = {
  meta: [
    // Search phrase first; the brand is not yet what people search for.
    { title: "Software Development Company in Vilnius | Modakoda" },
    { name: "description", content: DESCRIPTION },
    { name: "robots", content: "index, follow" },
    { property: "og:url", content: `${SITE_URL}/` },
    {
      property: "og:title",
      content: "Modakoda — Software Development Company",
    },
    { property: "og:description", content: DESCRIPTION },
    { name: "twitter:card", content: "summary_large_image" },
    {
      name: "twitter:title",
      content: "Modakoda — Software Development Company",
    },
    { name: "twitter:description", content: DESCRIPTION },
    ...OG_IMAGE_META,
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "Modakoda",
            legalName: "MB Modakoda",
            url: `${SITE_URL}/`,
            // Google needs a logo of at least 112x112; the wordmark is 436x54.
            logo: `${SITE_URL}/favicon.png`,
            image: OG_IMAGE,
            email: "info@modakoda.com",
            description: DESCRIPTION,
            foundingDate: "2016",
            vatID: "LT100012594513",
            identifier: "304307868",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Vilnius",
              addressCountry: "LT",
            },
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "sales",
              email: "info@modakoda.com",
              availableLanguage: ["en", "lt"],
            },
            // Add LinkedIn and Clutch profile URLs here once they exist.
            sameAs: ["https://github.com/modakoda"],
            areaServed: "Worldwide",
            // Points at the Service nodes defined on each service page.
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Services",
              url: `${SITE_URL}/services/`,
              itemListElement: SERVICE_PAGES.map((s) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  "@id": `${SITE_URL}/services/${s.slug}/#service`,
                  name: s.name,
                  url: `${SITE_URL}/services/${s.slug}/`,
                },
              })),
            },
            knowsAbout: [
              "Custom software development",
              "Process automation",
              "LLM integration",
              "AI infrastructure",
              "Insurance software",
              "Fintech software",
              "Compliance and adverse media screening",
            ],
          },
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: "Modakoda",
            inLanguage: "en",
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
        ],
      },
    },
  ],
  links: [{ rel: "canonical", href: `${SITE_URL}/` }],
};

const SERVICES = [
  {
    no: "01",
    title: "Software Development",
    href: "/services/software-development/",
    body: "Full-lifecycle product engineering from architecture to deployment. We ship systems that scale — built for the engineers who will maintain them in five years.",
  },
  {
    no: "02",
    title: "Process Automation",
    href: "/services/process-automation/",
    body: "We map the workflows that cost you time and money, then replace them with reliable systems. Typical clients recover 15–30 hours of manual work per week within the first quarter.",
  },
  {
    no: "03",
    title: "Product Support",
    href: "/services/software-development/",
    body: "Inherit a legacy codebase, stabilise a critical platform, or extend a system you cannot afford to rebuild. We provide ongoing engineering partnership with clear SLAs and response times.",
  },
];

const PRINCIPLES = [
  [
    "Considered",
    "Software is a long conversation. We move with patience and intent.",
  ],
  ["Honest", "Plain estimates. Real timelines. No theatre."],
  [
    "Durable",
    "We build for the team that will inherit the code, not the demo.",
  ],
  ["Quiet", "Good systems disappear into the work they support."],
];

const SECTION = "py-20 sm:py-28 lg:py-36";
const H2 =
  "text-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-medium text-balance";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main id="main">
        <Hero />
        <TrustedBy />
        <Services />
        <AI />
        <Work />
        <Company />
        <Marquee />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  const stats = [
    [String(new Date().getFullYear() - 2016), "Years building"],
    ["40+", "Shipped products"],
    ["6", "Countries served"],
  ];
  return (
    <section id="top" className="pt-20 sm:pt-24">
      <div className={WRAP}>
        <div className="relative overflow-hidden rounded-3xl bg-foreground text-background px-6 pt-14 pb-8 sm:px-12 sm:pt-20 sm:pb-12 lg:px-20 lg:pt-28 animate-rise">
          <div className="relative sm:text-center">
            {/* The eyebrow is part of the h1 so the heading names what we do and where. */}
            <h1 className="max-w-4xl sm:mx-auto text-display text-[clamp(2.5rem,7vw,6rem)] font-medium text-balance">
              <Eyebrow className="!text-background/60 sm:justify-center mb-6 leading-normal">
                Software development company · Vilnius
              </Eyebrow>
              Software built{" "}
              <span className="italic font-light text-signal">
                to outlast trends.
              </span>
            </h1>
            <p className="mt-6 max-w-xl sm:mx-auto text-background/70 leading-relaxed text-base sm:text-lg">
              Mission-critical engineering for{" "}
              <a
                href="/services/insurance-software/"
                className="underline decoration-signal underline-offset-4 hover:text-background"
              >
                insurance
              </a>
              , fintech, and media. Based in Vilnius, serving clients
              internationally.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-3">
              <a
                href="#contact"
                className={`${BTN} bg-signal text-foreground hover:bg-background`}
              >
                Start a project
              </a>
              <a
                href="#work"
                className={`${BTN} border border-background/30 hover:border-background`}
              >
                See our work
              </a>
            </div>

            <dl className="mt-14 lg:mt-24 grid grid-cols-3 gap-4 border-t border-background/15 pt-6 sm:pt-8">
              {stats.map(([n, l]) => (
                <div
                  key={l}
                  className="flex flex-col-reverse justify-end gap-1.5"
                >
                  <dt className="text-xs sm:text-sm text-background/60">{l}</dt>
                  <dd className="text-display text-3xl sm:text-5xl font-medium">
                    {n}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustedBy() {
  const clients = [
    "Hansa Eule",
    "Polins",
    "UniCredit",
    "AINNO",
    "Lithuania Travel",
  ];
  return (
    <section className="py-8 sm:py-10 border-b border-border">
      <div
        className={`${WRAP} flex flex-col md:flex-row md:items-center gap-4 md:gap-10`}
      >
        <span className="eyebrow shrink-0">Trusted by</span>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2 lg:justify-between lg:grow">
          {clients.map((name) => (
            <span
              key={name}
              className="font-display text-lg sm:text-2xl text-foreground/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "Insurance platforms",
    "Brokerage systems",
    "Search infrastructure",
    "Internal tooling",
    "Legacy modernisation",
    "Process automation",
    "LLM integration",
    "Intelligent workflows",
  ];
  // WCAG 2.2.2: moving content that lasts more than five seconds needs a pause control.
  const [paused, setPaused] = useState(false);
  return (
    <section className="group/marquee relative border-y border-border py-5 sm:py-6 overflow-hidden">
      {/* Two identical halves with per-item padding so -50% lands exactly on the second copy. */}
      <div
        className={`flex items-center animate-marquee whitespace-nowrap will-change-transform group-hover/marquee:[animation-play-state:paused] ${paused ? "[animation-play-state:paused]" : ""}`}
      >
        {[...items, ...items].map((s, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center text-display text-2xl sm:text-4xl md:text-5xl font-light text-foreground/80"
          >
            {s}
            <span className="mx-8 sm:mx-12 font-mono text-[0.6em] font-medium text-signal">
              {"//"}
            </span>
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label="Pause scrolling text"
        className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground backdrop-blur motion-reduce:hidden"
      >
        <span aria-hidden="true" className="font-mono text-xs">
          {paused ? "▶" : "❚❚"}
        </span>
      </button>
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  children,
  dark,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-10 sm:mb-16 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-5 lg:items-end">
      <div className="lg:col-span-8">
        <Eyebrow className={`mb-5 ${dark ? "!text-background/60" : ""}`}>
          {eyebrow}
        </Eyebrow>
        <h2 className={H2}>{title}</h2>
      </div>
      {children && (
        <p
          className={`lg:col-span-4 max-w-md leading-relaxed ${dark ? "text-background/65" : "text-muted-foreground"}`}
        >
          {children}
        </p>
      )}
    </div>
  );
}

function AI() {
  return (
    <section id="ai" className={`${SECTION} bg-foreground text-background`}>
      <div className={WRAP}>
        <SectionHead
          dark
          eyebrow="Intelligence"
          title="AI that earns its place in your product."
        >
          <a
            href="/services/ai-integration/"
            className="underline decoration-signal underline-offset-4 hover:text-background"
          >
            More on AI and LLM integration →
          </a>
        </SectionHead>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: "LLM Integration",
              body: "We embed language models into existing products — not as chatbots bolted onto the side, but as features that understand context and deliver real outcomes. RAG pipelines, function calling, and fine-tuning where generic models fall short.",
            },
            {
              title: "Intelligent Automation",
              body: "Move beyond rule-based workflows. We build systems that read documents, classify requests, and make decisions — then hand off to humans only when judgment is genuinely required. Measurable time savings from day one.",
            },
            {
              title: "AI Infrastructure",
              body: "Model serving, prompt versioning, observability, and cost controls. We run the plumbing so your team can experiment safely and ship faster without waking up to surprise API bills.",
            },
            {
              title: "Discovery & Roadmap",
              body: "Not every problem needs a model. We audit your workflows, identify high-confidence AI opportunities, and build a roadmap ranked by feasibility and return. No solutionism — just clear thinking.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="group rounded-2xl border border-background/12 bg-background/[0.04] p-7 lg:p-10 transition-colors hover:border-signal/60"
            >
              <span aria-hidden="true" className="font-mono text-signal">
                {">_"}
              </span>
              <h3 className="mt-8 lg:mt-12 font-display text-2xl md:text-3xl leading-tight">
                {item.title}
              </h3>
              <p className="mt-4 text-background/65 leading-relaxed">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="practice" className={SECTION}>
      <div className={WRAP}>
        <SectionHead
          eyebrow="Services"
          title="Three quiet disciplines, practiced with attention."
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {SERVICES.map((s) => (
            <article
              key={s.no}
              className="flex flex-col rounded-2xl border border-border bg-card p-7 lg:p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/5"
            >
              <span className="font-display text-sm text-muted-foreground">
                {s.no}
              </span>
              <h3 className="mt-8 xl:mt-20 font-display text-2xl md:text-3xl xl:text-2xl 2xl:text-3xl mb-4 leading-tight">
                {s.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{s.body}</p>
              <a
                href={s.href}
                className="mt-auto self-start pt-6 inline-flex min-h-11 items-center font-mono text-[13px] underline decoration-signal underline-offset-4"
              >
                More on {s.title.toLowerCase()}
                <span aria-hidden="true">&nbsp;→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const WORK_VISIBLE = 6;

function Work() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="work" className={SECTION}>
      <div className={WRAP}>
        <SectionHead eyebrow="Selected work" title="Proven results.">
          A selection of recent engagements across insurance, fintech,
          infrastructure, compliance, and AI. Delivered on scope and on time.{" "}
          <a
            href="/work/"
            className="text-foreground underline underline-offset-4"
          >
            All projects
          </a>
        </SectionHead>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 lg:gap-x-8 lg:gap-y-16">
          {WORK.map((w, i) => {
            // An <a> without href is not a link; cards without a URL are plain blocks.
            // A published case study replaces the external link and opens in the same tab.
            const study = CASE_STUDIES.find(
              (c) => c.published && c.client === w.client,
            );
            const href = study ? `/work/${study.slug}/` : w.href;
            const external = !study && w.href;
            const Card = href ? "a" : "div";
            return (
              <Card
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                key={i}
                // Collapsed cards stay in the prerendered HTML so crawlers see every project.
                className={
                  expanded || i < WORK_VISIBLE ? "group block" : "hidden"
                }
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-secondary mb-5">
                  <img
                    src={w.img}
                    alt={w.title}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="w-full h-full object-cover [@media(hover:hover)]:grayscale transition-all duration-[1200ms] group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 mb-1.5">
                  <h3 className="font-display text-xl">
                    {w.client}
                    {href && (
                      <span aria-hidden="true" className="text-signal">
                        {" "}
                        ↗
                      </span>
                    )}
                  </h3>
                  <div className="text-sm text-muted-foreground tabular-nums">
                    {w.year}
                  </div>
                </div>
                <div className="text-muted-foreground leading-relaxed">
                  {w.title}
                </div>
                <div className="mt-3 flex gap-2 flex-wrap">
                  {[w.discipline, w.region].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-muted-foreground px-2.5 py-1 bg-secondary rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        {WORK.length > WORK_VISIBLE && (
          <div className="mt-12 sm:mt-16 flex justify-center">
            <button
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className={`${BTN} w-full sm:w-auto border border-foreground/80 hover:bg-foreground hover:text-background`}
            >
              {expanded ? "Show less" : `Show all ${WORK.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Company() {
  return (
    <section id="company" className={`${SECTION} bg-secondary`}>
      <div className={WRAP}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <Eyebrow className="mb-5">Company</Eyebrow>
            <h2 className="text-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.02] text-balance">
              Built on precision. Measured by results.
            </h2>
            <p className="mt-6 sm:mt-8 text-muted-foreground text-lg leading-relaxed max-w-md">
              Since 2016, Modakoda has delivered mission-critical software for
              companies in six countries. We partner with a select number of
              clients each year — the kind whose products outlast the trends
              around them.
            </p>
          </div>
          <ul className="lg:col-span-7 divide-y divide-border border-y border-border">
            {PRINCIPLES.map(([h, b]) => (
              <li
                key={h}
                className="py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-12 items-baseline"
              >
                <div className="font-display text-xl md:text-2xl">{h}</div>
                <p className="text-muted-foreground leading-relaxed">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Each answer restates what this page already says; no new claims.
const FAQ = [
  {
    q: "What does Modakoda do?",
    a: "We are a software development company in Vilnius, Lithuania. We build custom software, integrate AI and language models into products, automate business processes and support existing platforms.",
    link: ["Our services", "/services/"],
  },
  {
    q: "Which industries do you work with?",
    a: "Mostly insurance, fintech and media, including compliance tooling. We have built insurance platforms since 2017.",
    link: ["Insurance software", "/services/insurance-software/"],
  },
  {
    q: "Do you work with clients outside Lithuania?",
    a: "Yes. Since 2016 we have delivered software for companies in six countries, and we work with clients internationally.",
  },
  {
    q: "Can you add AI to an existing product?",
    a: "Yes. We embed language models as product features, with retrieval over your own data, function calling, observability and cost controls, and we start by checking where AI actually pays off.",
    link: ["AI and LLM integration", "/services/ai-integration/"],
  },
  {
    q: "Can you take over software another team built?",
    a: "Yes. We inherit legacy codebases, stabilise critical platforms and provide ongoing engineering with clear SLAs and response times.",
    link: ["Software development", "/services/software-development/"],
  },
  {
    q: "How do we start a project?",
    a: "Tell us about your product, your team and the problem you are trying to solve. We accept a select number of new engagements each quarter and typically respond within one business day.",
    link: ["Get in touch", "#contact"],
  },
];

function Faq() {
  return (
    <section id="faq" className={SECTION}>
      <div className={WRAP}>
        <SectionHead eyebrow="Questions" title="Common questions." />
        <dl className="divide-y divide-border border-y border-border">
          {FAQ.map((f) => (
            <div
              key={f.q}
              className="grid grid-cols-1 gap-2 py-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12"
            >
              <dt className="font-display text-xl md:text-2xl">{f.q}</dt>
              <dd className="max-w-2xl leading-relaxed text-muted-foreground">
                {f.a}
                {f.link && (
                  <>
                    {" "}
                    <a
                      href={f.link[1]}
                      className="text-foreground underline decoration-signal underline-offset-4"
                    >
                      {f.link[0]}
                    </a>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// For visitors whose browser has no mail app set up, so the mailto link does nothing.
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() =>
        navigator.clipboard.writeText("info@modakoda.com").then(
          () => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          },
          () => {},
        )
      }
      className="mt-3 inline-flex min-h-11 items-center px-3 font-mono text-[13px] text-background/70 underline decoration-background/30 underline-offset-4 hover:text-background"
    >
      <span aria-live="polite">
        {copied ? "Copied to clipboard" : "Copy email address"}
      </span>
    </button>
  );
}

function Contact() {
  return (
    <section id="contact" className="pt-12 sm:pt-16">
      <div className={WRAP}>
        <div className="relative overflow-clip rounded-3xl bg-foreground text-background px-6 py-14 sm:p-12 lg:p-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -bottom-40 size-80 rotate-45 border border-background/10"
          />
          {/* centred like the hero, so the card stays balanced at any width */}
          <div className="relative flex flex-col items-center text-center">
            <Eyebrow className="!text-background/60 mb-6">
              Correspondence
            </Eyebrow>
            <h2 className="text-display text-[clamp(2.5rem,7vw,6rem)] font-medium max-w-5xl text-balance">
              Have something worth building?
            </h2>
            <p className="mt-6 sm:mt-8 max-w-xl text-background/70 text-base sm:text-lg leading-relaxed">
              We accept a select number of new engagements each quarter. Tell us
              about your product, your team, and the problem you are trying to
              solve. We typically respond within one business day.
            </p>
            <a
              href="mailto:info@modakoda.com"
              className={`${BTN} mt-8 w-full sm:w-auto !min-h-14 !px-8 !text-base sm:!text-lg font-display bg-signal text-foreground hover:bg-background`}
            >
              <span dangerouslySetInnerHTML={emailOff("info@modakoda.com")} />
              <span aria-hidden="true">&nbsp;→</span>
            </a>
            <CopyEmail />
            <dl className="mt-12 sm:mt-16 grid w-full max-w-xl grid-cols-2 gap-6 border-t border-background/15 pt-8">
              {[
                ["Company", "Vilnius, Lithuania"],
                ["Hours", "Mon–Fri"],
              ].map(([l, v]) => (
                <div key={l}>
                  <dt className="eyebrow !text-background/50 mb-2">{l}</dt>
                  <dd className="font-display text-lg sm:text-2xl">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
