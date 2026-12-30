import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const siteUrl = env.VITE_SITE_URL?.trim().replace(/\/+$/, "");
  const escape = (value) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  return {
    plugins: [
      react(),
      {
        name: "seo",
        transformIndexHtml(html) {
          const tags = [];
          if (siteUrl) {
            const url = `${siteUrl}/`;
            const image = `${siteUrl}/og-image.png`;
            tags.push(
              { tag: "link", attrs: { rel: "canonical", href: url } },
              { tag: "meta", attrs: { property: "og:url", content: url } },
              { tag: "meta", attrs: { property: "og:image", content: image } },
              { tag: "meta", attrs: { name: "twitter:image", content: image } },
            );
          }
          for (const [variable, name] of [
            ["VITE_GOOGLE_SITE_VERIFICATION", "google-site-verification"],
            ["VITE_NAVER_SITE_VERIFICATION", "naver-site-verification"],
          ]) {
            if (env[variable]?.trim())
              tags.push({
                tag: "meta",
                attrs: { name, content: env[variable].trim() },
              });
          }
          const organization = {
            "@type": "Organization",
            name: "Score & Code",
            sameAs: ["https://www.instagram.com/scoreandcode/"],
          };
          const website = {
            "@type": "WebSite",
            // Google shows this as the site name; the domain is its backup.
            name: "score&code",
            alternateName: [
              "Score & Code",
              ...(siteUrl ? [new URL(siteUrl).hostname] : []),
            ],
            inLanguage: "ko",
          };
          if (siteUrl) organization.url = website.url = `${siteUrl}/`;
          tags.push({
            tag: "script",
            attrs: { type: "application/ld+json" },
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [organization, website],
            }).replace(/</g, "\\u003c"),
          });
          // Keep the charset declaration first in <head>.
          return {
            html,
            tags: tags.map((tag) => ({ ...tag, injectTo: "head" })),
          };
        },
        generateBundle() {
          const sitemap = siteUrl ? `${siteUrl}/sitemap.xml` : "";
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source: `User-agent: *\nAllow: /\n${sitemap ? `Sitemap: ${sitemap}\n` : ""}`,
          });
          if (siteUrl)
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escape(`${siteUrl}/`)}</loc></url></urlset>\n`,
            });
        },
      },
    ],
  };
});
