// Writes dist/client/sitemap.xml from the content files, so new pages cannot be forgotten.
// lastmod is the last commit touching a page's sources (CI checks out full history for this).
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { SERVICES } from "../src/content/services.ts";
import { CASE_STUDIES } from "../src/content/case-studies.ts";

const SITE = "https://modakoda.com";
const SHARED = ["src/components", "src/routes/__root.tsx"];

const lastmod = (paths) =>
  execFileSync(
    "git",
    ["log", "-1", "--format=%cs", "--", ...paths, ...SHARED],
    {
      encoding: "utf8",
    },
  ).trim();

const pages = [
  [
    "/",
    [
      "src/routes/index.tsx",
      "src/content/home.ts",
      "src/content/work.ts",
      "src/content/case-studies.ts",
    ],
  ],
  ["/services/", ["src/routes/services/index.tsx", "src/content/services.ts"]],
  [
    "/work/",
    [
      "src/routes/work/index.tsx",
      "src/content/work.ts",
      "src/content/case-studies.ts",
    ],
  ],
  ...SERVICES.map((s) => [
    `/services/${s.slug}/`,
    ["src/routes/services/$slug.tsx", "src/content/services.ts"],
  ]),
  // Drafts are noindex, so only published studies belong here.
  ...CASE_STUDIES.filter((c) => c.published).map((c) => [
    `/work/${c.slug}/`,
    [
      "src/routes/work/$slug.tsx",
      "src/content/case-studies.ts",
      "src/content/work.ts",
    ],
  ]),
];

// Content images on each built page (the build has already written them), for Google Images.
const images = (path) =>
  [
    ...new Set(
      [
        ...readFileSync(`dist/client${path}index.html`, "utf8").matchAll(
          /<img\b[^>]*\ssrc="(\/assets\/[^"]+)"/g,
        ),
      ].map((m) => m[1]),
    ),
  ]
    .map(
      (src) =>
        `\n    <image:image><image:loc>${SITE}${src}</image:loc></image:image>`,
    )
    .join("");

const urls = pages.map(([path, sources]) => {
  const date = lastmod(sources);
  return `  <url>\n    <loc>${SITE}${path}</loc>${date ? `\n    <lastmod>${date}</lastmod>` : ""}${images(path)}\n  </url>`;
});

writeFileSync(
  "dist/client/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`,
);
console.log(`sitemap: ${urls.length} URLs`);
