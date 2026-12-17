import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import fs from "fs";

function seoBuildPlugin(): Plugin {
  const rawSiteUrl = process.env.VITE_SITE_URL?.trim();
  const siteUrl = rawSiteUrl ? rawSiteUrl.replace(/\/+$/, "") : "";

  return {
    name: "portfolio-seo-build",
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      return html
        .replace(
          "</head>",
          `    <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`,
        )
        .replaceAll('content="/opengraph.jpg"', `content="${siteUrl}/opengraph.jpg"`)
        .replace(
          '"@id": "#person"',
          `"@id": "${siteUrl}/#person",\n            "url": "${siteUrl}/"`,
        )
        .replaceAll('"@id": "#person"', `"@id": "${siteUrl}/#person"`);
    },
    writeBundle(options) {
      if (!siteUrl || !options.dir) return;
      const today = new Date().toISOString().split("T")[0];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
      fs.writeFileSync(path.join(options.dir, "sitemap.xml"), sitemap, "utf-8");

      const robotsPath = path.join(options.dir, "robots.txt");
      if (fs.existsSync(robotsPath)) {
        const robots = fs.readFileSync(robotsPath, "utf-8").trimEnd();
        if (!robots.includes("Sitemap:")) {
          fs.writeFileSync(robotsPath, `${robots}\n\nSitemap: ${siteUrl}/sitemap.xml\n`, "utf-8");
        }
      }
    },
  };
}

const port = Number(process.env.PORT) || 5173;
const basePath = process.env.BASE_PATH || "/";

export default defineConfig({
  base: basePath,
  plugins: [react(), seoBuildPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
    dedupe: ["react", "react-dom"],
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    port,
    host: "0.0.0.0",
  },
  preview: {
    port,
    host: "0.0.0.0",
  },
});
