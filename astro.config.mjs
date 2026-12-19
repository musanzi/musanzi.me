// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://musanzi.me",
  devToolbar: {
    enabled: false,
  },
  redirects: {
    "/projects": "/#a-propos",
    "/projects/fikiri": "/#a-propos",
    "/projects/cinolu-onestop": "/#a-propos",
    "/projects/kbm-2026": "/#a-propos",
    "/projects/innovation-summer-camp-2026": "/#a-propos",
    "/blog": "/articles",
    "/blog/my-thoughts-on-ai": "/articles/mes-reflexions-sur-l-ia",
    "/cours": "/",
    "/cours/workflow-claude-code": "/",
    "/cours/workflow-claude-code/pourquoi-un-workflow": "/",
    "/cours/workflow-claude-code/installation": "/",
    "/cours/workflow-claude-code/le-flux-principal": "/",
    "/cours/workflow-claude-code/specifier": "/",
    "/cours/workflow-claude-code/planifier": "/",
    "/cours/workflow-claude-code/construire": "/",
    "/cours/workflow-claude-code/relire-et-livrer": "/",
    "/cours/workflow-claude-code/outils-et-ecriture": "/",
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
