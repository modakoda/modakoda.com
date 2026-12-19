// Home page copy, shared with scripts/llms.js so AI tools read the same text.

export const HOME_SERVICES = [
  {
    no: "01",
    title: "Software Development",
    href: "/services/software-development/",
    body: "Full-lifecycle product engineering from architecture to deployment. We ship systems that scale — built for the engineers who will maintain them in five years.",
  },
  {
    no: "02",
    title: "Process Automation",
    href: "/services/process-automation/",
    body: "We map the workflows that cost you time and money, then replace them with reliable systems. Typical clients recover 15–30 hours of manual work per week within the first quarter.",
  },
  {
    no: "03",
    title: "Product Support",
    href: "/services/software-development/#ongoing-product-support",
    body: "Inherit a legacy codebase, stabilise a critical platform, or extend a system you cannot afford to rebuild. We provide ongoing engineering partnership with clear SLAs and response times.",
  },
];

export const AI_CAPABILITIES = [
  {
    title: "LLM Integration",
    body: "We embed language models into existing products — not as chatbots bolted onto the side, but as features that understand context and deliver real outcomes. RAG pipelines, function calling, and fine-tuning where generic models fall short.",
  },
  {
    title: "Intelligent Automation",
    body: "Move beyond rule-based workflows. We build systems that read documents, classify requests, and make decisions — then hand off to humans only when judgment is genuinely required. Measurable time savings from day one.",
  },
  {
    title: "AI Infrastructure",
    body: "Model serving, prompt versioning, observability, and cost controls. We run the plumbing so your team can experiment safely and ship faster without waking up to surprise API bills.",
  },
  {
    title: "Discovery & Roadmap",
    body: "Not every problem needs a model. We audit your workflows, identify high-confidence AI opportunities, and build a roadmap ranked by feasibility and return. No solutionism — just clear thinking.",
  },
];

export const PRINCIPLES = [
  [
    "Considered",
    "Software is a long conversation. We move with patience and intent.",
  ],
  ["Honest", "Plain estimates. Real timelines. No theatre."],
  [
    "Durable",
    "We build for the team that will inherit the code, not the demo.",
  ],
  ["Quiet", "Good systems disappear into the work they support."],
];

export const FAQ = [
  {
    q: "What does Modakoda do?",
    a: "We are a software development company in Vilnius, Lithuania. We build custom software, integrate AI and language models into products, automate business processes and support existing platforms.",
    link: ["Our services", "/services/"],
  },
  {
    q: "Which industries do you work with?",
    a: "Mostly insurance, fintech and media, including compliance tooling. We have built insurance platforms since 2017.",
    link: ["Insurance software", "/services/insurance-software/"],
  },
  {
    q: "Do you work with clients outside Lithuania?",
    a: "Yes. Since 2016 we have delivered software for companies in six countries, and we work with clients internationally.",
  },
  {
    q: "Can you add AI to an existing product?",
    a: "Yes. We embed language models as product features, with retrieval over your own data, function calling, observability and cost controls, and we start by checking where AI actually pays off.",
    link: ["AI and LLM integration", "/services/ai-integration/"],
  },
  {
    q: "Can you take over software another team built?",
    a: "Yes. We inherit legacy codebases, stabilise critical platforms and provide ongoing engineering with clear SLAs and response times.",
    link: ["Software development", "/services/software-development/"],
  },
  {
    q: "How do we start a project?",
    a: "Tell us about your product, your team and the problem you are trying to solve. We accept a select number of new engagements each quarter and typically respond within one business day.",
    link: ["Get in touch", "#contact"],
  },
];
