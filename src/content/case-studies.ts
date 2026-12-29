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
    slug: "precision-stl-editor",
    published: true,
    client: "Precision STL Editor",
    title: "A free STL editor for exact edits",
    summary:
      "Our own product: an STL editor that runs in the browser and edits 3D models by exact dimensions, with real units, expressions in every field and a timeline of steps you can change later. Files stay on your device.",
    industry: "3D printing & CAD",
    region: "Global",
    year: "2026",
    services: ["Product engineering", "Web applications", "3D graphics"],
    challenge: [
      "STL is the common format for 3D printing, but a file holds only triangles: no units, no dimensions and no history. Moving a hole by 2 mm or making a wall slightly thicker usually means going back to the original CAD model, if you have it.",
      "We wanted to edit the STL itself the way a CAD program edits a part: type the value, see the result, and change it later. It had to run in the browser, with nothing to install and no model uploaded to a server.",
    ],
    built: [
      "Real units: millimetres, centimetres, metres, micrometres, inches and feet. On import you choose what the numbers in the file mean, with a preview of the resulting size and a warning when the unit looks wrong.",
      "Expressions in every dimension field, such as 1 in + 3 mm or width / 4, with named parameters. Change a parameter and every step that uses it is recalculated.",
      "Direct editing of faces, edges and corners: push or pull a wall by an exact distance and the neighbouring triangles follow, so the body stays closed.",
      "Holes with an exact diameter and depth, plane cuts that leave both halves watertight, and join, cut and intersect, built on the open-source Manifold geometry library compiled to WebAssembly.",
      "An editable timeline: change or remove an earlier step and the later ones are replayed on top of it.",
      "Measuring and repair: distances, angles and wall thickness with snapping, plus tools that weld vertices, fix winding and fill holes.",
      "An installable web app that saves the open project in the browser after every step, so a reload or a crash does not lose work.",
    ],
    results: [
      { value: "0", label: "Files uploaded: models stay on your device" },
      { value: "6", label: "Length units, from micrometres to feet" },
      { value: "Free", label: "No account and nothing to install" },
    ],
    stack: [
      "TypeScript",
      "three.js",
      "Manifold",
      "WebAssembly",
      "IndexedDB",
      "Vite",
      "Vitest",
      "Playwright",
    ],
    links: [
      {
        label: "Open the editor",
        href: "https://modakoda.github.io/stl-editor/app/",
      },
      {
        label: "Visit the website",
        href: "https://modakoda.github.io/stl-editor/",
      },
    ],
  },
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
    slug: "grammar-review",
    published: true,
    client: "Grammar Review",
    title: "A free, open-source writing assistant for macOS",
    summary:
      "Our own product: a menu bar app for macOS that checks spelling, grammar and style in any app, underlines mistakes in place and fixes them with one click, using your own AI key or a model that never leaves your Mac.",
    industry: "Productivity software",
    region: "Global",
    year: "2026",
    services: [
      "Product engineering",
      "Desktop applications",
      "AI integration",
      "Open source",
    ],
    challenge: [
      "Writing assistants are usually subscriptions that send what you type to the vendor's servers. For contracts, customer emails and anything confidential, that is a poor fit, and it leaves you with no choice of AI model.",
      "We wanted an assistant that works in every app on a Mac, checks what it can on the computer itself, and uses AI only on your terms: your own key, or a local model. The hard part is that every app reports its text and where it sits on screen differently, and underlines have to land exactly on the words.",
    ],
    built: [
      "Checking in any app through the macOS Accessibility API: the app follows the text field you are typing in, underlines mistakes in place, and shows a suggestion card with a one-click fix.",
      "Offline checks: spelling from the macOS spell checker in any language with a dictionary, English grammar from the open-source Harper checker, a team style guide, and consistency checks for mixed spellings and quotes.",
      "AI suggestions for grammar, clarity and style from Claude, from OpenAI, xAI, Google Gemini, Mistral or DeepSeek with your own key, or from a local model in LM Studio or Ollama. Only the paragraphs that changed are sent.",
      "Rewriting and drafting: rewrite a selection or a sentence in any of 13 styles or as you describe it, and draft new text from a short request.",
      "An editor window for longer writing, with every suggestion in a sidebar, writing goals, tone detection, a readability score, and a plagiarism check that lists matching web pages with APA, MLA or Chicago citations.",
      "Privacy by default: password fields are never read, terminals and password managers are left alone, API keys live in the Keychain, and no text is stored on disk.",
      "Releases that update themselves through signed Sparkle updates.",
      "Open source under the MIT licence: anyone can read the code, change it and share their own version.",
    ],
    results: [
      { value: "0", label: "Accounts or subscriptions needed" },
      { value: "6", label: "AI services to choose from, plus local models" },
      {
        value: "Offline",
        label: "Spelling, grammar and style guide checks run on your Mac",
      },
      { value: "MIT", label: "Open-source licence" },
    ],
    stack: [
      "Swift",
      "SwiftUI",
      "AppKit",
      "macOS Accessibility API",
      "Harper",
      "Claude API",
      "Sparkle",
    ],
    links: [
      {
        label: "Download Grammar Review",
        href: "https://grammar-review.modakoda.com/",
      },
      {
        label: "Source code on GitHub (MIT licence)",
        href: "https://github.com/modakoda/grammar-review",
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
