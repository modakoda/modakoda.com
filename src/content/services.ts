// Service and industry landing pages. No email addresses in this text: Cloudflare rewrites them and breaks hydration (React #418).
// Claims here must stay within what the
// home page already states or what a listed project shows: no invented numbers or clients.

export type Service = {
  slug: string;
  name: string; // schema.org serviceType and card label
  title: string; // h1
  metaTitle: string;
  description: string; // meta description, also the intro paragraph
  intro: string[];
  offer: { title: string; body: string }[];
  approach: { title: string; body: string }[];
  work: { client: string; title: string; href?: string }[];
  faq: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "software-development",
    name: "Custom software development",
    title: "Custom software development, built to be maintained.",
    metaTitle: "Custom Software Development Company in Vilnius — Modakoda",
    description:
      "Custom software development from Vilnius, Lithuania. Architecture, product engineering, deployment and long-term support for insurance, fintech and media companies.",
    intro: [
      "Modakoda has been building custom software since 2016. We take products from architecture to deployment, and we stay to maintain them. Most of what we build is mission-critical: platforms a business runs on every day.",
      "We write for the engineers who will maintain the system in five years, not for the demo. That means plain architecture, tests where they matter, and code your own team can take over.",
    ],
    offer: [
      {
        title: "Product engineering",
        body: "Web platforms, internal tools and customer-facing products, from first architecture decisions to production.",
      },
      {
        title: "Legacy modernisation",
        body: "Take over an existing codebase, stabilise it, and extend it step by step when a full rebuild is too risky or too expensive.",
      },
      {
        title: "Search and data infrastructure",
        body: "Search engines, data pipelines and integrations with third-party providers, built to keep working when a provider does not.",
      },
      {
        title: "Ongoing product support",
        body: "A long-term engineering partnership with clear SLAs and response times, for systems you cannot afford to have go down.",
      },
    ],
    approach: [
      {
        title: "Plain estimates",
        body: "We scope the work, say what we do not know yet, and give real timelines.",
      },
      {
        title: "Small, senior team",
        body: "We take on a select number of clients each year, so the people who estimate the work are the people who build it.",
      },
      {
        title: "Built to hand over",
        body: "Documentation, readable code and deployment you can run yourself, so you are never locked in.",
      },
    ],
    work: [
      { client: "Hansa Eule", title: "Insurance commerce platform, Germany" },
      { client: "Polins", title: "Insurance brokerage system, Europe" },
      { client: "Radio Station Index", title: "Search engine and CMS" },
      {
        client: "Open PDF Editor",
        title: "Open-source desktop PDF editor, our own product",
        href: "https://open-pdf-editor.modakoda.com/",
      },
      {
        client: "Grammar Review",
        title: "Open-source grammar checker for Mac, our own product",
        href: "https://grammar-review.modakoda.com/",
      },
      {
        client: "Precision STL Editor",
        title: "Browser-based STL editor, our own product",
        href: "https://modakoda.github.io/stl-editor/",
      },
    ],
    faq: [
      {
        q: "Do you work with companies outside Lithuania?",
        a: "Yes. We are based in Vilnius and have delivered software for companies in six countries, including Germany. We work in English and Lithuanian.",
      },
      {
        q: "Can you take over software another team built?",
        a: "Yes. Inheriting and stabilising existing codebases is one of our three core services. We start by reading the code and the infrastructure, then agree on what to fix first.",
      },
      {
        q: "How do we start?",
        a: "Email us at the address at the bottom of this page with a short description of your product, your team and the problem. We usually reply within one business day.",
      },
    ],
  },
  {
    slug: "ai-integration",
    name: "AI and LLM integration",
    title: "AI and LLM integration that earns its place in your product.",
    metaTitle: "AI & LLM Integration Services — Modakoda, Vilnius",
    description:
      "AI and large language model integration for existing products: RAG pipelines, function calling, document automation and AI infrastructure with cost controls. Based in Vilnius, Lithuania.",
    intro: [
      "We add language models to existing products as features that understand context and deliver real outcomes, not as chatbots bolted onto the side.",
      "Not every problem needs a model. We start by finding where AI pays off, then build it with the same engineering discipline as the rest of your system: tested, observable and with predictable costs.",
    ],
    offer: [
      {
        title: "LLM integration",
        body: "Retrieval-augmented generation (RAG) over your own data, function calling into your systems, and fine-tuning where generic models fall short.",
      },
      {
        title: "Intelligent automation",
        body: "Systems that read documents, classify requests and make decisions, handing off to a person only when judgment is genuinely needed.",
      },
      {
        title: "AI infrastructure",
        body: "Model serving, prompt versioning, observability and cost controls, so your team can experiment safely without surprise API bills.",
      },
      {
        title: "Discovery and roadmap",
        body: "An audit of your workflows that ranks AI opportunities by feasibility and return, before anything is built.",
      },
    ],
    approach: [
      {
        title: "Start with the workflow",
        body: "We measure the manual work first, so the result can be compared against something real.",
      },
      {
        title: "People stay in control",
        body: "Models handle the routine cases; anything uncertain goes to a person with the context they need.",
      },
      {
        title: "Production, not prototypes",
        body: "Logging, evaluation and spending limits are part of the first release, not an afterthought.",
      },
    ],
    work: [
      {
        client: "Adverse Media Search",
        title:
          "Compliance screening that summarises news coverage with a language model",
      },
      { client: "Text Synthesizer", title: "Voice synthesis and playback" },
      {
        client: "Advanced Google Results Aggregator",
        title: "Search results analysis",
      },
    ],
    faq: [
      {
        q: "Do we need our own data to use AI?",
        a: "Not always. Many useful features work with general models and your existing documents. Where your data matters, we connect it through retrieval rather than retraining a model.",
      },
      {
        q: "How do you keep AI costs under control?",
        a: "Every integration ships with usage tracking and limits, and we choose the smallest model that does the job well.",
      },
      {
        q: "Can AI work with sensitive or regulated data?",
        a: "Yes, with care: we mask sensitive data in logs, use only providers you have agreed to, and keep a person in the loop for decisions that need it. We have built AI features for compliance screening.",
      },
    ],
  },
  {
    slug: "process-automation",
    name: "Business process automation",
    title: "Business process automation that gives your team its time back.",
    metaTitle: "Business Process Automation Services — Modakoda, Vilnius",
    description:
      "We map the manual workflows that cost you time and money and replace them with reliable software. Typical clients recover 15–30 hours of manual work per week within the first quarter.",
    intro: [
      "Copying data between systems, building reports by hand, chasing documents: this work is slow and error-prone. We map where your team's time goes, then replace the repetitive parts with reliable systems.",
      "Typical clients recover 15–30 hours of manual work per week within the first quarter.",
    ],
    offer: [
      {
        title: "Workflow mapping",
        body: "We follow the work as it really happens, find the steps that cost the most, and agree on what to automate first.",
      },
      {
        title: "System integrations",
        body: "Connect the tools you already use, so data is entered once and flows where it is needed.",
      },
      {
        title: "Document and report generation",
        body: "Reports, PDFs and documents produced automatically from your data, consistent every time.",
      },
      {
        title: "AI-assisted steps",
        body: "Where rules are not enough, models read and classify documents and requests, with a person reviewing the uncertain cases.",
      },
    ],
    approach: [
      {
        title: "Measure first",
        body: "We record how long the work takes today, so savings are measured rather than estimated.",
      },
      {
        title: "Small steps",
        body: "We automate the most expensive step first and ship it, rather than rebuilding everything at once.",
      },
      {
        title: "Reliable by design",
        body: "Retries, alerts and clear logs, so an automated process never fails silently.",
      },
    ],
    work: [
      {
        client: "Polins",
        title: "Insurance brokerage platform and automation",
      },
      {
        client: "Adverse Media Search",
        title: "Automated compliance screening with PDF reports",
      },
      {
        client: "Advanced Google Results Aggregator",
        title: "Automated search results analysis",
      },
    ],
    faq: [
      {
        q: "Which processes are worth automating?",
        a: "Ones that are repeated often, follow mostly predictable steps, and cost real staff time or cause errors. Workflow mapping shows which ones those are.",
      },
      {
        q: "Do we have to replace our current tools?",
        a: "Usually not. We connect and automate around the systems you already use, and only replace a tool when it is the bottleneck.",
      },
      {
        q: "How soon do we see results?",
        a: "The first automated step usually ships within weeks. Typical clients recover 15–30 hours of manual work per week within the first quarter.",
      },
    ],
  },
  {
    slug: "insurance-software",
    name: "Insurance software development",
    title: "Insurance software development for brokers and insurers.",
    metaTitle: "Insurance Software Development — Modakoda, Vilnius",
    description:
      "Custom insurance software: brokerage systems, insurance commerce platforms and process automation, built by a Vilnius team that has worked with insurance clients since 2017.",
    intro: [
      "We have built insurance software since 2017, from an online insurance commerce platform in Germany to a brokerage system in Europe.",
      "Insurance software lives for a long time and handles money, personal data and regulated decisions. We build it to be correct, auditable and maintainable for years.",
    ],
    offer: [
      {
        title: "Brokerage systems",
        body: "Client and policy records, quotes across insurers, renewals and commissions in one system.",
      },
      {
        title: "Insurance commerce",
        body: "Online platforms where customers choose, price and buy insurance products.",
      },
      {
        title: "Process automation",
        body: "Automated renewals, document generation and data exchange with insurers, so staff spend time on clients, not paperwork.",
      },
      {
        title: "Compliance tooling",
        body: "Screening and reporting tools for know-your-customer and anti-money-laundering checks.",
      },
    ],
    approach: [
      {
        title: "Correctness first",
        body: "Premiums, commissions and policy states are tested thoroughly, because errors there cost money and trust.",
      },
      {
        title: "Auditable",
        body: "Clear records of who changed what and when, ready for audits and disputes.",
      },
      {
        title: "Built for the long run",
        body: "Insurance systems run for years. We design them so they can be extended without a rebuild.",
      },
    ],
    work: [
      { client: "Hansa Eule", title: "Insurance commerce platform, Germany" },
      { client: "Polins", title: "Insurance brokerage system, Europe" },
      {
        client: "Adverse Media Search",
        title: "Compliance screening platform",
      },
    ],
    faq: [
      {
        q: "Do you work with insurers or brokers?",
        a: "Both. Our insurance work includes an online insurance commerce platform and a brokerage system.",
      },
      {
        q: "Can you integrate with our existing insurance systems?",
        a: "Yes. Most insurance projects connect to existing policy, accounting or insurer systems rather than replacing them.",
      },
      {
        q: "Where are you based?",
        a: "In Vilnius, Lithuania. We work with insurance clients across Europe, in English and Lithuanian.",
      },
    ],
  },
];
