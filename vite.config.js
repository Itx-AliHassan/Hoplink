import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const publicPaths = [
  "/",
  "/features",
  "/how-it-works",
  "/pricing",
  "/contact",
  "/privacy",
  "/terms",
];

function hoplinkSeoAssetsPlugin(siteUrl) {
  return {
    name: "hoplink-seo-assets",
    generateBundle(_options, bundle) {
      const stylesheet = Object.keys(bundle).find((name) => name.endsWith(".css"));
      this.emitFile({
        type: "asset",
        fileName: "404.html",
        source: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#090B0A" />
    <meta name="description" content="This Hoplink address could not be found." />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    ${stylesheet ? `<link rel="stylesheet" href="/${stylesheet}" />` : ""}
    <title>Route not found | Hoplink</title>
  </head>
  <body class="bg-[#090B0A] text-[#F5F5F5] antialiased">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <main id="main-content" tabindex="-1" class="mx-auto flex min-h-screen max-w-[1280px] flex-col items-center justify-center px-6 py-24 text-center">
      <a class="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-semibold tracking-tight text-[#F5F5F5]" href="/">
        <span>hop<span class="text-[#22C55E]">link</span></span>
      </a>
      <p class="mt-10 font-mono text-xs uppercase tracking-[0.18em] text-[#22C55E]">404 / Route not found</p>
      <h1 class="mt-4 text-5xl font-semibold tracking-[-0.05em] text-[#F5F5F5] sm:text-7xl">This address has no route.</h1>
      <p class="mx-auto mt-5 max-w-xl text-base leading-7 text-[#A1A1AA]">The page may have moved, or the link code may be incorrect. Manage your short links from your workspace.</p>
      <a class="hl-primary-action mt-8 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#22C55E] px-5 py-2.5 text-sm font-semibold text-[#090B0A] hover:bg-[#16A34A]" href="/">Back to Hoplink</a>
    </main>
  </body>
</html>
`,
      });

      let origin = "";
      if (siteUrl) {
        try {
          const parsed = new URL(siteUrl);
          if (!["http:", "https:"].includes(parsed.protocol) || parsed.pathname !== "/" || parsed.search || parsed.hash) {
            throw new Error("Invalid VITE_SITE_URL");
          }
          origin = parsed.origin;
        } catch {
          this.error("VITE_SITE_URL must be a valid HTTP or HTTPS origin without a path.");
        }
      }

      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ""}`,
      });

      if (origin) {
        const urls = publicPaths
          .map((route) => `  <url><loc>${origin}${route}</loc></url>`)
          .join("\n");
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootDir, "");
  return {
    plugins: [react(), tailwindcss(), hoplinkSeoAssetsPlugin(env.VITE_SITE_URL?.trim())],
    resolve: {
      alias: {
        "@": path.resolve(rootDir, "./src"),
      },
    },
  };
});
