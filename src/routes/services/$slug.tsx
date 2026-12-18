import { createFileRoute, notFound } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import { CASE_STUDIES } from "@/content/case-studies";
import { SERVICES } from "@/content/services";
import { BTN, Eyebrow, Footer, Nav, WRAP } from "@/components/site";

const SITE_URL = "https://modakoda.com";

const studyFor = (client: string) =>
  CASE_STUDIES.find((c) => c.published && c.client === client);

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData: s }) => {
    if (!s) return {};
    // GitHub Pages serves /services/x/ and redirects /services/x to it.
    const url = `${SITE_URL}/services/${s.slug}/`;
    const image = `${SITE_URL}${heroImg}`;
    return {
      meta: [
        { title: s.metaTitle },
        { name: "description", content: s.description },
        { name: "robots", content: "index, follow" },
        { property: "og:site_name", content: "Modakoda" },
        { property: "og:url", content: url },
        { property: "og:title", content: s.metaTitle },
        { property: "og:description", content: s.description },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: s.metaTitle },
        { name: "twitter:description", content: s.description },
        { name: "twitter:image", content: image },
        {
          "script:ld+json": {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Service",
                "@id": `${url}#service`,
                name: s.name,
                serviceType: s.name,
                description: s.description,
                url,
                areaServed: "Worldwide",
                // Named here too: Google does not follow @id references to other pages.
                provider: {
                  "@type": "Organization",
                  "@id": `${SITE_URL}/#organization`,
                  name: "Modakoda",
                  url: `${SITE_URL}/`,
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: `${SITE_URL}/`,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Services",
                    item: `${SITE_URL}/services/`,
                  },
                  { "@type": "ListItem", position: 3, name: s.name, item: url },
                ],
              },
            ],
          },
        },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const s = Route.useLoaderData();
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="pt-28 sm:pt-36">
        <article className={WRAP}>
          <nav aria-label="Breadcrumb">
            <a
              href="/services/"
              className="font-mono text-[13px] text-muted-foreground hover:text-foreground"
            >
              ← All services
            </a>
          </nav>
          <h1 className="mt-10 max-w-5xl text-display text-[clamp(2.5rem,6vw,5rem)] font-medium text-balance">
            <Eyebrow className="mb-5 leading-normal">{s.name}</Eyebrow>
            {s.title}
          </h1>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            {s.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <a
            href="/#contact"
            className={`${BTN} mt-8 bg-foreground text-background hover:bg-foreground/85`}
          >
            Start a project
          </a>

          <section className="py-20 sm:py-28">
            <h2 className="font-display text-3xl sm:text-4xl">What we do</h2>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {s.offer.map((o) => (
                <div
                  key={o.title}
                  className="rounded-2xl border border-border bg-card p-7 lg:p-10"
                >
                  <h3 className="font-display text-2xl">{o.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {o.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-foreground px-6 py-12 text-background sm:p-12 lg:p-16">
            <h2 className="font-display text-3xl sm:text-4xl">How we work</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {s.approach.map((a) => (
                <div key={a.title}>
                  <h3 className="font-display text-xl">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-background/65">
                    {a.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="py-20 sm:py-28">
            <h2 className="font-display text-3xl sm:text-4xl">Related work</h2>
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {s.work.map((w) => (
                <li
                  key={w.client}
                  className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[280px_1fr] sm:gap-10"
                >
                  <span className="font-display text-xl">
                    {studyFor(w.client) ? (
                      // Our own case study beats an external link.
                      <a
                        href={`/work/${studyFor(w.client)!.slug}/`}
                        className="underline decoration-signal underline-offset-4"
                      >
                        {w.client}
                      </a>
                    ) : w.href ? (
                      <a
                        href={w.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-signal underline-offset-4"
                      >
                        {w.client}
                      </a>
                    ) : (
                      w.client
                    )}
                  </span>
                  <span className="text-muted-foreground">{w.title}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="pb-20 sm:pb-28">
            <h2 className="font-display text-3xl sm:text-4xl">
              Common questions
            </h2>
            <dl className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
              {s.faq.map((f) => (
                <div key={f.q} className="py-6">
                  <dt className="font-display text-xl">{f.q}</dt>
                  <dd className="mt-2 leading-relaxed text-muted-foreground">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="border-t border-border py-12">
            <h2 className="eyebrow mb-5">Other services</h2>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <a
                    href={`/services/${o.slug}/`}
                    className="font-display text-xl underline decoration-border underline-offset-4 hover:decoration-signal"
                  >
                    {o.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
