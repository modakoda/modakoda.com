import { execFileSync } from "node:child_process";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { CASE_STUDIES } from "./src/content/case-studies";
import { SERVICES } from "./src/content/services";

// Last commit touching case studies, for Article dateModified (CI checks out full history).
const caseStudiesModified = execFileSync(
  "git",
  [
    "log",
    "-1",
    "--format=%cI",
    "--",
    "src/content/case-studies.ts",
    "src/routes/work/$slug.tsx",
  ],
  { encoding: "utf8" },
).trim();

export default defineConfig({
  define: {
    __CASE_STUDIES_MODIFIED__: JSON.stringify(caseStudiesModified),
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
      prerender: {
        enabled: true,
        // Every page is listed below; crawling would treat "/#section" nav links as pages.
        crawlLinks: false,
      },
      // Case studies are prerendered even as drafts so they can be reviewed at their URL (they stay noindex).
      pages: [
        { path: "/" },
        ...CASE_STUDIES.map((c) => ({ path: `/work/${c.slug}/` })),
        { path: "/services/" },
        { path: "/work/" },
        ...SERVICES.map((c) => ({ path: `/services/${c.slug}/` })),
      ],
      // GitHub Pages serves 404.html for unknown paths; the SPA shell boots the router, which renders notFoundComponent.
      spa: { maskPath: "/?shell", prerender: { outputPath: "/404" } },
    }),
    react(),
  ],
});
