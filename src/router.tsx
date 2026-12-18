import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    // GitHub Pages serves folders as /path/; keep the slash so the address bar matches the canonical URL.
    trailingSlash: "always",
  });

  return router;
};
