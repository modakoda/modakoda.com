// Case study drafts. Every "TODO:" is a fact only Modakoda can supply.
// A study stays noindex and unlinked until `published: true`;
// scripts/check-dist.js fails the build if an indexable page still contains "TODO:".

export type CaseStudy = {
  slug: string;
  published: boolean;
  client: string;
  title: string;
  summary: string;
  industry: string;
  region: string;
  year: string;
  services: string[];
  challenge: string[];
  built: string[];
  results: { value: string; label: string }[];
  stack: string[];
  quote?: { text: string; author: string };
  links?: { label: string; href: string }[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "open-pdf-editor",
    published: true,
    client: "Open PDF Editor",
    title: "A free, open-source desktop PDF editor",
    summary:
      "Our own product: a desktop PDF editor for Windows, macOS and Linux that edits real page content, redacts, fills and signs forms, and recognises scanned text, with every file staying on your computer.",
    industry: "Productivity software",
    region: "Global",
    year: "2026",
    services: ["Product engineering", "Desktop applications", "Open source"],
    challenge: [
      "Most PDF editors are either paid subscriptions or web services that upload your documents to someone else's server. For contracts, invoices and anything with personal data, neither is a good answer.",
      "We wanted an editor that is free, works offline, and does the hard parts properly: changing the text and images already on a page, and removing sensitive content from the file rather than drawing a box over it.",
    ],
    built: [
      "Real content editing: select any existing text line, image or vector graphic, then move, resize, recolour, delete it or retype text in place.",
      "Redaction that removes content from the file, including text, image pixels, comments, links and form fields under the marked areas, with an option to strip metadata, attachments and JavaScript.",
      "Offline text recognition (OCR) with Tesseract, which turns scanned pages into searchable, copyable and editable text.",
      "Digital signatures with PKCS#12 certificates, compatible with PAdES baseline B-B, plus verification of signatures in opened files.",
      "Forms: fill every field type, create and configure new fields, or flatten forms on save.",
      "Page tools and document security: merge, split, reorder, watermarks, page numbers and AES-256 password protection.",
      "Unicode text with bundled Latin, Greek and Cyrillic fonts, and system fonts for Chinese, Japanese, Korean, Thai and Devanagari.",
    ],
    results: [
      { value: "3", label: "Desktop platforms: Windows, macOS and Linux" },
      { value: "0", label: "Files uploaded: everything runs locally" },
      { value: "MIT", label: "Open-source licence" },
    ],
    stack: [
      "Electron",
      "React",
      "TypeScript",
      "pdf.js",
      "pdf-lib",
      "Tesseract.js",
      "Vitest",
      "Playwright",
    ],
    links: [
      {
        label: "Download Open PDF Editor",
        href: "https://open-pdf-editor.modakoda.com/",
      },
      {
        label: "Source code on GitHub",
        href: "https://github.com/modakoda/open-pdf-editor",
      },
    ],
  },
  {
    slug: "adverse-media-search",
    published: false,
    client: "Adverse Media Search",
    title: "Risk intelligence platform for compliance teams",
    summary:
      "A screening platform that searches news and web sources for negative coverage of a person or company, then turns the findings into an audit-ready PDF report.",
    industry: "Compliance & fintech",
    region: "Global",
    year: "2024",
    services: [
      "Product engineering",
      "Search infrastructure",
      "AI integration",
    ],
    challenge: [
      "Anti-money-laundering and know-your-customer checks require analysts to look for adverse media on every new client. Done by hand, that means dozens of searches per name, across languages and countries, with screenshots pasted into a report.",
      "TODO: Who the client is (or how to describe them if anonymous), how many checks they ran per month, and what the manual process cost them.",
    ],
    built: [
      "Screening for both people and companies, scoped by country, so results match the jurisdiction being checked.",
      "A search layer that races five commercial Google results providers (Bright Data, DataForSEO, Oxylabs, SearchApi and SerpApi). A slow provider gets a parallel backup, and a failing one is retried or skipped, so one vendor outage never stops a check.",
      "AI-assisted review: articles are extracted to clean text and summarised by a language model, so analysts read a short summary instead of every hit.",
      "One-click PDF reports, rendered with Gotenberg, for the client's audit trail.",
      "Privacy-aware operations: search queries are masked in logs, and structured logging on Google Cloud makes each check traceable end to end.",
      "A typed, documented HTTP API (OpenAPI) so the screening can plug into the client's onboarding flow.",
    ],
    results: [
      { value: "5", label: "Search providers with automatic failover" },
      { value: "TODO:", label: "Time per check, before vs after" },
      { value: "TODO:", label: "Checks run per month" },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "oRPC / OpenAPI",
      "OpenAI",
      "Gotenberg",
      "Google Cloud Run",
      "PostgreSQL",
    ],
    quote: {
      text: "TODO: A one or two sentence quote from the client, with permission to publish.",
      author: "TODO: Name, role, company",
    },
  },
  {
    slug: "polins",
    published: false,
    client: "Polins",
    title: "Insurance brokerage system",
    summary:
      "TODO: One sentence on what the system does for Polins, for example: a brokerage platform that brings quoting, policy administration and commission tracking into one place.",
    industry: "Insurance",
    region: "Europe",
    year: "2022",
    services: ["Platform engineering", "Process automation"],
    challenge: [
      "TODO: What Polins was running on before (spreadsheets, an old system, several tools?) and what kept going wrong.",
      "TODO: The business goal, for example handling more policies without hiring more staff.",
    ],
    built: [
      "TODO: Main modules, for example client and policy records, quote comparison across insurers, renewals, commissions.",
      "TODO: Which manual steps were automated, for example renewal reminders, document generation, insurer data imports.",
      "TODO: Integrations with insurers, accounting or e-signature services.",
    ],
    results: [
      { value: "TODO:", label: "Hours of manual work saved per week" },
      { value: "TODO:", label: "Policies or clients managed in the system" },
      { value: "TODO:", label: "Years in production" },
    ],
    stack: ["TODO: Languages, frameworks, database, hosting"],
    quote: {
      text: "TODO: A one or two sentence quote from Polins, with permission to publish.",
      author: "TODO: Name, role, Polins",
    },
  },
  {
    slug: "hansa-eule",
    published: false,
    client: "Hansa Eule",
    title: "Insurance commerce platform",
    summary:
      "TODO: One sentence on what the platform does, for example: an online platform where customers compare and buy insurance products directly.",
    industry: "Insurance",
    region: "Germany",
    year: "2017",
    services: ["Product engineering"],
    challenge: [
      "TODO: What Hansa Eule needed to sell online, and why their existing setup could not do it.",
      "TODO: Constraints specific to German insurance, for example regulation, data protection or insurer integrations.",
    ],
    built: [
      "TODO: The customer journey, for example product selection, pricing, application, payment, policy documents.",
      "TODO: The back office side, for example how staff manage products, prices and applications.",
      "TODO: Anything technically notable, for example real-time premium calculation or insurer API integrations.",
    ],
    results: [
      { value: "TODO:", label: "Conversion or online sales figure" },
      { value: "TODO:", label: "Time to launch" },
      { value: "TODO:", label: "Years in production" },
    ],
    stack: ["TODO: Languages, frameworks, database, hosting"],
    quote: {
      text: "TODO: A one or two sentence quote from Hansa Eule, with permission to publish.",
      author: "TODO: Name, role, Hansa Eule",
    },
  },
];
