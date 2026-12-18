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
};

export const CASE_STUDIES: CaseStudy[] = [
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
