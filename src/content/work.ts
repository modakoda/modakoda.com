// Every project shown on the site; a published case study (matched by client) makes it a link.
import work1 from "@/assets/work-1.webp";
import work2 from "@/assets/work-2.webp";
import work3 from "@/assets/work-3.webp";
import work4 from "@/assets/work-4.webp";
import work5 from "@/assets/work-5.webp";
import work6 from "@/assets/work-6.webp";
import work7 from "@/assets/work-7.webp";
import work8 from "@/assets/work-8.webp";
import work9 from "@/assets/work-9.webp";

export const WORK: {
  img: string;
  client: string;
  region: string;
  title: string;
  discipline: string;
  year: string;
  href?: string;
}[] = [
  {
    img: work9,
    client: "Precision STL Editor",
    region: "Global",
    title: "Free STL editor with exact dimensions, in the browser",
    discipline: "Own product",
    year: "2026",
    href: "https://modakoda.github.io/stl-editor/",
  },
  {
    img: work8,
    client: "Grammar Review",
    region: "Global",
    title: "Open-source writing assistant for macOS",
    discipline: "Own product",
    year: "2026",
    href: "https://grammar-review.modakoda.com/",
  },
  {
    img: work7,
    client: "Open PDF Editor",
    region: "Global",
    title: "Open-source desktop PDF editor",
    discipline: "Own product",
    year: "2026",
    href: "https://open-pdf-editor.modakoda.com/",
  },
  {
    img: work6,
    client: "Advanced Google Results Aggregator",
    region: "Global",
    title: "Search results analysis system",
    discipline: "Data & infrastructure",
    year: "2025",
  },
  {
    img: work4,
    client: "Adverse Media Search",
    region: "Global",
    title: "Risk intelligence platform",
    discipline: "Compliance engineering",
    year: "2024",
  },
  {
    img: work5,
    client: "Text Synthesizer",
    region: "Global",
    title: "Voice synthesis & playback platform",
    discipline: "AI & audio",
    year: "2024",
  },
  {
    img: work2,
    client: "Polins",
    region: "Europe",
    title: "Insurance Brokerage system",
    discipline: "Platform & automation",
    year: "2022",
  },
  {
    img: work3,
    client: "Radio Station Index",
    region: "Global",
    title: "Search engine & CMS",
    discipline: "Infrastructure",
    year: "2021",
  },
  {
    img: work1,
    client: "Hansa Eule",
    region: "Germany",
    title: "Insurance commerce platform",
    discipline: "Product engineering",
    year: "2017",
  },
];
