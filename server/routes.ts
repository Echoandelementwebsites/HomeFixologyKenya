import type { Express } from "express";
import { createServer, type Server } from "http";
export async function registerRoutes(app: Express): Promise<Server> {
  const baseUrl = process.env.PUBLIC_URL || "https://www.homeandofficefixology.co.ke";

  // Robots.txt
  app.get("/robots.txt", (_req, res) => {
    res.type("text/plain");
    res.send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml`);
  });

  // Sitemap.xml
  app.get("/sitemap.xml", (_req, res) => {
    res.type("application/xml");
    const today = new Date().toISOString().split('T')[0];

    const pages = ["washing-machine-repair-nairobi", "fridge-repair-nairobi", "generator-repair-nairobi", "solar-installation-nairobi", "ac-repair-nairobi", "areas"]
      .map((slug) => `
  <url>
    <loc>${baseUrl}/${slug}/</loc>
    <lastmod>${today}</lastmod>
  </url>`)
      .join("");

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>${pages}
</urlset>`;
    res.send(sitemap);
  });

  const httpServer = createServer(app);
  return httpServer;
}
