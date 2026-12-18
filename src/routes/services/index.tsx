import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import { SERVICES } from "@/content/services";
import { BTN, Eyebrow, Footer, Nav, WRAP } from "@/components/site";

const SITE_URL = "https://modakoda.com";
const URL = `${SITE_URL}/services/`;
const TITLE = "Software Development & AI Services — Modakoda, Vilnius";
const DESCRIPTION =
  "Custom software development, AI and LLM integration, process automation and insurance software from Modakoda, a software company in Vilnius, Lithuania.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:site_name", content: "Modakoda" },
      { property: "og:url", content: URL },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: `${SITE_URL}${heroImg}` },
      { name: "twitter:card", content: "summary_large_image" },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ItemList",
              itemListElement: SERVICES.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `${SITE_URL}/services/${s.slug}/`,
                name: s.name,
              })),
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
                  item: URL,
                },
              ],
            },
          ],
        },
      },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="pt-28 sm:pt-36">
        <div className={WRAP}>
          <h1 className="max-w-4xl text-display text-[clamp(2.5rem,6vw,5rem)] font-medium text-balance">
            <Eyebrow className="mb-5 leading-normal">Services</Eyebrow>
            Software, AI and automation for teams that need it to work.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Since 2016 we have built mission-critical software for insurance,
            fintech and media companies in six countries. These are the ways we
            work with clients.
          </p>

          <ul className="mt-14 grid grid-cols-1 gap-4 pb-20 sm:pb-28 md:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a
                  href={`/services/${s.slug}/`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/5 lg:p-10"
                >
                  <h2 className="font-display text-2xl md:text-3xl">
                    {s.name}
                  </h2>
                  <p className="mt-4 grow leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <span className="mt-6 font-mono text-[13px] underline decoration-signal underline-offset-4">
                    Read more<span aria-hidden="true">&nbsp;→</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col items-start gap-4 border-t border-border py-12 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-2xl">Not sure which fits?</p>
            <a
              href="/#contact"
              className={`${BTN} bg-foreground text-background hover:bg-foreground/85`}
            >
              Tell us about your project
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
