// Post-build check: 404.html (the SPA shell) must not carry the home page's meta tags.
// Guards the `match.status` shell detection in src/routes/index.tsx against framework upgrades.
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";

const head = (file) =>
  readFileSync(`dist/client/${file}`, "utf8").split("</head>")[0];

const notFound = head("404.html");
assert.match(notFound, /<title>Page not found/);
assert.match(notFound, /<meta name="robots" content="noindex"\/>/);
for (const leaked of ['rel="canonical"', "og:url", 'name="description"']) {
  assert.ok(!notFound.includes(leaked), `404.html contains ${leaked}`);
}
assert.ok(
  !readFileSync("dist/client/404.html", "utf8").includes("ld+json"),
  "404.html contains JSON-LD",
);

const home = head("index.html");
assert.match(
  home,
  /<title>Software Development Company in Vilnius \| Modakoda/,
);
assert.match(home, /<meta name="robots" content="index, follow"\/>/);
assert.match(home, /<link rel="canonical" href="https:\/\/modakoda\.com\/"\/>/);

// Draft case studies carry TODO placeholders; none may reach an indexable page.
for (const file of readdirSync("dist/client", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const html = readFileSync(`dist/client/${file}`, "utf8");
  if (html.includes("TODO:")) {
    assert.match(
      head(file),
      /content="noindex"/,
      `${file} is indexable but contains TODO:`,
    );
  }
}

// Cloudflare rewrites email addresses in page text, which breaks hydration (React #418).
// Text may only show one inside <!--email_off--> (see emailOff in src/components/site.tsx).
for (const file of readdirSync("dist/client", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const text = readFileSync(`dist/client/${file}`, "utf8")
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<!--email_off-->[\s\S]*?<!--\/email_off-->/g, "")
    // Cloudflare leaves attributes (aria-label, mailto: is decoded by its script) alone; only text counts.
    .replace(/<[^>]*>/g, "");
  assert.ok(
    !/[\w.+-]+@[\w-]+\.[\w.]+/.test(text),
    `${file} shows an email address Cloudflare will rewrite`,
  );
}

// Every sitemap URL must be a built, indexable page whose canonical is that exact URL.
const sitemap = readFileSync("dist/client/sitemap.xml", "utf8");
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path = new URL(loc).pathname;
  const page = head(`${path.slice(1)}index.html`);
  assert.ok(
    page.includes(`rel="canonical" href="${loc}"`),
    `${loc}: canonical mismatch`,
  );
  assert.match(
    page,
    /name="robots" content="index, follow"/,
    `${loc}: not indexable`,
  );
}

// Internal links must reach a built file directly: a missing page is a 404,
// and a page link without its trailing slash costs a GitHub Pages redirect.
for (const file of readdirSync("dist/client", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const html = readFileSync(`dist/client/${file}`, "utf8");
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (href.startsWith("//")) continue;
    const target = href.endsWith("/") ? `${href}index.html` : href;
    const isFile = statSync(`dist/client${target}`, {
      throwIfNoEntry: false,
    })?.isFile();
    assert.ok(isFile, `${file} links to ${href}, which is not a built file`);
  }
}

console.log("dist meta tags OK");
