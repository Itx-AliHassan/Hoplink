import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import path from "node:path"
import { fileURLToPath } from "node:url"

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const publicPaths = ["/", "/features", "/how-it-works", "/pricing", "/contact", "/privacy", "/terms"];

function sitemapPlugin(siteUrl) {
  return {
    name: "hoplink-sitemap",
    generateBundle(_options, bundle) {
      const stylesheet = Object.keys(bundle).find((fileName) => fileName.endsWith(".css"));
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
    <title>This address has no route | Hoplink</title>
  </head>
  <body>
    <main id="main-content" class="mx-auto max-w-[1320px] px-5 py-24 text-center sm:px-8">
      <a class="inline-flex items-center gap-2 rounded-lg text-lg font-semibold text-[#F5F5F5] hover:-translate-y-0.5" href="/">hop<span class="text-[#22C55E]">link</span></a>
      <p class="mt-12 font-mono text-xs uppercase tracking-widest text-[#22C55E]">404 / Route not found</p>
      <h1 class="mt-4 text-5xl font-semibold tracking-[-0.06em] text-[#F5F5F5] sm:text-7xl">This address has no route.</h1>
      <p class="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#A1A1AA]">The page may have moved, or the link may be incorrect. Your Hoplink addresses are managed from your workspace.</p>
      <a class="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-4 py-2.5 text-sm font-semibold text-[#090B0A] transition duration-200 hover:-translate-y-0.5 hover:bg-[#16A34A]" href="/">Back to Hoplink</a>
    </main>
  </body>
</html>`,
      });

      let siteOrigin;
      if (siteUrl) {
        try {
          const parsed = new URL(siteUrl);
          if (!["http:", "https:"].includes(parsed.protocol) || parsed.pathname !== "/" || parsed.search || parsed.hash) {
            throw new Error();
          }
          siteOrigin = parsed.origin;
        } catch {
          this.error("VITE_SITE_URL must be an absolute HTTP(S) origin without a path.");
        }
      }

      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n${siteOrigin ? `Sitemap: ${siteOrigin}/sitemap.xml\n` : ""}`,
      });

      if (!siteUrl) {
        this.warn("VITE_SITE_URL is unset; sitemap.xml will be omitted from this build.");
        return;
      }

      const entries = publicPaths
        .map((route) => `  <url><loc>${siteOrigin}${route}</loc></url>`)
        .join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootDir, "");
  return {
    plugins: [react(), tailwindcss(), sitemapPlugin(env.VITE_SITE_URL?.trim())],
    resolve: {
      alias: {
        "@": path.resolve(rootDir, "./src")
      }
    }
  };
});
