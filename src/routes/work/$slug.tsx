import { createFileRoute, notFound } from "@tanstack/react-router";
import { CASE_STUDIES } from "@/content/case-studies";
import { WORK } from "@/content/work";
import {
  BTN,
  Eyebrow,
  Footer,
  Nav,
  OG_IMAGE,
  OG_IMAGE_META,
  ORG_REF,
  WRAP,
  CtaRow,
} from "@/components/site";

const SITE_URL = "https://modakoda.com";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const study = CASE_STUDIES.find((c) => c.slug === params.slug);
    if (!study) throw notFound();
    return study;
  },
  head: ({ loaderData: s }) => {
    if (!s) return {};
    // GitHub Pages serves /work/x/ and redirects /work/x to it.
    const url = `${SITE_URL}/work/${s.slug}/`;
    // No site name: with it the title ran to 85 characters and search results cut it off.
    const title = `${s.client}: ${s.title}`;
    const work = WORK.find((w) => w.client === s.client);
    // Google picks from several images; the project picture first, the branded card as fallback.
    const image = work ? [`${SITE_URL}${work.img}`, OG_IMAGE] : OG_IMAGE;
    return {
      meta: [
        { title },
        { name: "description", content: s.summary },
        // Drafts still contain TODO placeholders: keep them out of search.
        { name: "robots", content: s.published ? "index, follow" : "noindex" },
        { property: "og:url", content: url },
        { property: "og:title", content: title },
        { property: "og:description", content: s.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...OG_IMAGE_META,
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: s.summary },
        {
          "script:ld+json": {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                "@id": `${url}#article`,
                headline: `${s.client}: ${s.title}`,
                description: s.summary,
                image,
                url,
                inLanguage: "en",
                about: s.services,
                // Our own products live on their own sites.
                mentions: work?.href
                  ? { "@type": "WebSite", name: s.client, url: work.href }
                  : undefined,
                dateModified: __CASE_STUDIES_MODIFIED__ || undefined,
                author: ORG_REF,
                publisher: ORG_REF,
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
                    name: "Work",
                    item: `${SITE_URL}/work/`,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: s.client,
                    item: url,
                  },
                ],
              },
            ],
          },
        },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CaseStudyPage,
});

// Unfilled placeholders stand out while the page is a draft.
function Text({ children }: { children: string }) {
  return children.startsWith("TODO:") ? (
    <mark className="bg-signal/20 text-inherit">{children}</mark>
  ) : (
    <>{children}</>
  );
}

function CaseStudyPage() {
  const s = Route.useLoaderData();
  const work = WORK.find((w) => w.client === s.client);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main id="main" className="pt-28 sm:pt-36">
        <article className={WRAP}>
          <a
            href="/work/"
            className="font-mono text-[13px] text-muted-foreground hover:text-foreground"
          >
            ← All work
          </a>
          <Eyebrow className="mt-10 mb-5">Case study · {s.client}</Eyebrow>
          <h1 className="max-w-4xl text-display text-[clamp(2.5rem,6vw,5rem)] font-medium text-balance">
            {s.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            <Text>{s.summary}</Text>
          </p>

          {work && (
            <div className="mt-12 aspect-[16/10] max-w-4xl overflow-hidden rounded-2xl border border-border bg-secondary">
              <img
                src={work.img}
                alt={work.title}
                width={1024}
                height={640}
                className="h-full w-full object-cover object-top"
              />
            </div>
          )}

          <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-border py-8 lg:grid-cols-4">
            {[
              ["Industry", s.industry],
              ["Region", s.region],
              ["Year", s.year],
              ["Services", s.services.join(", ")],
            ].map(([l, v]) => (
              <div
                key={l}
                className={l === "Services" ? "col-span-2 lg:col-span-1" : ""}
              >
                <dt className="eyebrow mb-2">{l}</dt>
                <dd className="font-display text-lg">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="grid grid-cols-1 gap-x-16 gap-y-14 py-16 sm:py-24 lg:grid-cols-12">
            <section className="lg:col-span-5">
              <h2 className="font-display text-3xl">The challenge</h2>
              {s.challenge.map((p) => (
                <p
                  key={p}
                  className="mt-5 leading-relaxed text-muted-foreground"
                >
                  <Text>{p}</Text>
                </p>
              ))}
            </section>
            <section className="lg:col-span-7">
              <h2 className="font-display text-3xl">What we built</h2>
              <ul className="mt-5 divide-y divide-border border-y border-border">
                {s.built.map((b) => (
                  <li key={b} className="py-5 leading-relaxed">
                    <Text>{b}</Text>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="rounded-3xl bg-foreground px-6 py-12 text-background sm:p-12 lg:p-16">
            <Eyebrow className="!text-background/60 mb-8">Results</Eyebrow>
            <dl
              className={`grid grid-cols-1 items-start gap-8 ${s.results.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}
            >
              {s.results.map((r) => (
                <div key={r.label} className="flex flex-col-reverse gap-2">
                  <dt className="text-background/65">{r.label}</dt>
                  <dd className="text-display text-5xl font-medium">
                    <Text>{r.value}</Text>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {s.quote && (
            <figure className="mx-auto max-w-3xl py-16 text-center sm:py-24">
              <blockquote className="font-display text-2xl leading-snug sm:text-3xl">
                <Text>{s.quote.text}</Text>
              </blockquote>
              <figcaption className="mt-6 text-muted-foreground">
                <Text>{s.quote.author}</Text>
              </figcaption>
            </figure>
          )}

          {s.links && (
            <div className="flex flex-wrap gap-3 pt-12 pb-12">
              {s.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN} ${i === 0 ? "bg-foreground text-background hover:bg-foreground/85" : "border border-foreground/80 hover:bg-foreground hover:text-background"}`}
                >
                  {l.label}
                  <span aria-hidden="true">&nbsp;↗</span>
                </a>
              ))}
            </div>
          )}

          <section className="border-t border-border py-12">
            <h2 className="eyebrow mb-5">Stack</h2>
            <ul className="flex flex-wrap gap-2">
              {s.stack.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-secondary px-3 py-1.5 text-sm text-muted-foreground"
                >
                  <Text>{t}</Text>
                </li>
              ))}
            </ul>
          </section>

          <CtaRow title="Have a similar problem to solve?" />
        </article>
      </main>
      <Footer />
    </div>
  );
}
