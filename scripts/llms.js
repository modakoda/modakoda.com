// Writes dist/client/llms.txt (an index for AI tools) and llms-full.txt (every page's text)
// from the content files, so they cannot drift from the site.
import { writeFileSync } from "node:fs";
import { SERVICES } from "../src/content/services.ts";
import { CASE_STUDIES } from "../src/content/case-studies.ts";
import { WORK } from "../src/content/work.ts";
import {
  AI_CAPABILITIES,
  FAQ,
  HOME_SERVICES,
  PRINCIPLES,
} from "../src/content/home.ts";

const SITE = "https://modakoda.com";
const studies = CASE_STUDIES.filter((c) => c.published);

const intro = `# Modakoda

> Modakoda (MB Modakoda) is a software development company in Vilnius, Lithuania, founded in 2016. It builds custom software, integrates AI and large language models into products, and automates business processes for insurance, fintech, compliance and media companies, working with clients internationally.`;

const company = `## Company

- Website: ${SITE}/
- Email: info@modakoda.com
- Location: Vilnius, Lithuania; serves clients worldwide
- Company registration code: 304307868; VAT: LT100012594513
- GitHub: https://github.com/modakoda`;

const index = [
  intro,
  `## Services\n\n- [All services](${SITE}/services/)\n` +
    SERVICES.map(
      (s) => `- [${s.name}](${SITE}/services/${s.slug}/): ${s.description}`,
    ).join("\n"),
  `## Case studies\n\n` +
    studies
      .map(
        (c) =>
          `- [${c.client}: ${c.title}](${SITE}/work/${c.slug}/): ${c.summary}`,
      )
      .join("\n"),
  `## All projects\n\n- [Overview](${SITE}/work/)\n` +
    WORK.map(
      (w) =>
        `- ${w.href ? `[${w.client}](${w.href})` : w.client} (${w.year}): ${w.title}. ${w.discipline}, ${w.region}.`,
    ).join("\n"),
  company,
  `## Optional\n\n- [Full text of all pages](${SITE}/llms-full.txt)`,
].join("\n\n");

const list = (items) => items.map((i) => `- ${i}`).join("\n");
const full = [
  intro,
  [
    `## Home page\n\nURL: ${SITE}/`,
    `### Services\n\n${list(HOME_SERVICES.map((h) => `${h.title}: ${h.body}`))}`,
    `### AI\n\n${list(AI_CAPABILITIES.map((a) => `${a.title}: ${a.body}`))}`,
    `### How we work\n\n${list(PRINCIPLES.map(([h, b]) => `${h}: ${b}`))}`,
    `### Common questions\n\n${FAQ.map((f) => `**${f.q}**\n${f.a}`).join("\n\n")}`,
  ].join("\n\n"),
  ...SERVICES.map((s) =>
    [
      `## ${s.title}\n\nURL: ${SITE}/services/${s.slug}/`,
      s.intro.join("\n\n"),
      `### What we do\n\n${list(s.offer.map((o) => `${o.title}: ${o.body}`))}`,
      `### How we work\n\n${list(s.approach.map((a) => `${a.title}: ${a.body}`))}`,
      `### Related work\n\n${list(s.work.map((w) => `${w.client}: ${w.title}`))}`,
      `### Common questions\n\n${s.faq.map((f) => `**${f.q}**\n${f.a}`).join("\n\n")}`,
    ].join("\n\n"),
  ),
  ...studies.map((c) =>
    [
      `## Case study: ${c.client}, ${c.title}\n\nURL: ${SITE}/work/${c.slug}/\nIndustry: ${c.industry}. Region: ${c.region}. Year: ${c.year}.`,
      c.summary,
      `### The challenge\n\n${c.challenge.join("\n\n")}`,
      `### What we built\n\n${list(c.built)}`,
      `### Results\n\n${list(c.results.map((r) => `${r.value}: ${r.label}`))}`,
      `### Stack\n\n${c.stack.join(", ")}`,
    ].join("\n\n"),
  ),
  company,
].join("\n\n");

// Drafts are filtered out above; this keeps a placeholder from ever reaching AI tools.
for (const [name, text] of [
  ["llms.txt", index],
  ["llms-full.txt", full],
]) {
  if (text.includes("TODO:"))
    throw new Error(`${name} contains a TODO placeholder`);
  writeFileSync(`dist/client/${name}`, `${text}\n`);
}
console.log(
  `llms.txt: ${index.length} chars, llms-full.txt: ${full.length} chars`,
);
