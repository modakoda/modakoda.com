import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";
import { CASE_STUDIES } from "@/content/case-studies";
import { WORK } from "@/content/work";
import { BTN, Eyebrow, Footer, Nav, WRAP } from "@/components/site";

const SITE_URL = "https://modakoda.com";
const URL = `${SITE_URL}/work/`;
const TITLE = "Our Work: Software Projects and Case Studies — Modakoda";
const DESCRIPTION =
  "Software Modakoda has built since 2017: insurance platforms, compliance and search systems, AI products and our own open-source PDF editor.";

const studyFor = (client: string) =>
  CASE_STUDIES.find((c) => c.published && c.client === client);

export const Route = createFileRoute("/work/")({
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
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            { "@type": "ListItem", position: 2, name: "Work", item: URL },
          ],
        },
      },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="pt-28 sm:pt-36">
        <div className={WRAP}>
          <h1 className="max-w-4xl text-display text-[clamp(2.5rem,6vw,5rem)] font-medium text-balance">
            <Eyebrow className="mb-5 leading-normal">Selected work</Eyebrow>
            Software we have built and still stand behind.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Engagements across insurance, fintech, infrastructure, compliance
            and AI, plus products of our own.
          </p>

          <ul className="mt-14 divide-y divide-border border-y border-border pb-0">
            {WORK.map((w) => {
              const study = studyFor(w.client);
              return (
                <li
                  key={w.client}
                  className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-[1fr_2fr_auto] sm:items-baseline sm:gap-10"
                >
                  <h2 className="font-display text-2xl">
                    {study ? (
                      <a
                        href={`/work/${study.slug}/`}
                        className="underline decoration-signal underline-offset-4"
                      >
                        {w.client}
                      </a>
                    ) : (
                      w.client
                    )}
                  </h2>
                  <p className="leading-relaxed text-muted-foreground">
                    {w.title}. {w.discipline}, {w.region}.
                    {study && (
                      <>
                        {" "}
                        <a
                          href={`/work/${study.slug}/`}
                          className="text-foreground underline underline-offset-4"
                        >
                          Read the case study
                        </a>
                      </>
                    )}
                  </p>
                  <span className="text-sm tabular-nums text-muted-foreground">
                    {w.year}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col items-start gap-4 py-12 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-2xl">
              Have something worth building?
            </p>
            <a
              href="/#contact"
              className={`${BTN} bg-foreground text-background hover:bg-foreground/85`}
            >
              Start a project
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
