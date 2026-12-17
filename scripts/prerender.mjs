// Writes real HTML for every page into dist/public, after `vite build`.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { render, pages } from "../dist/ssr/entry-server.js";

const out = new URL("../dist/public/", import.meta.url);
const template = await readFile(new URL("index.html", out), "utf8");
const routing = await Promise.all(
  ["../vercel.json", "../api/sitemap.js", "../server/routes.ts"].map(async (file) => ({
    file,
    text: await readFile(new URL(file, import.meta.url), "utf8"),
  })),
);

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Fail loudly if the template changes shape, rather than ship another page's metadata.
function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, () => replacement);
}

const withBody = (html, path) =>
  swap(html, /<div id="root"><\/div>/, `<div id="root" data-path="${path}">${render(path)}</div>`);

await writeFile(new URL("index.html", out), withBody(template, "/"));

for (const page of pages) {
  const slug = page.path.replaceAll("/", "");
  for (const { file, text } of routing) {
    if (!text.includes(slug)) throw new Error(`prerender: add "${slug}" to ${file}`);
  }

  let html = swap(template, /<title>[\s\S]*?<\/title>/, `<title>${escape(page.title)}</title>`);
  const attributes = [
    ['name="description" content', page.description],
    ['property="og:title" content', page.title],
    ['property="og:description" content', page.description],
    ['property="og:url" content', page.url],
    ['property="og:image" content', page.image],
    ['rel="canonical" href', page.url],
  ];
  for (const [attribute, value] of attributes) {
    html = swap(html, new RegExp(`${attribute}="[^"]*"`), `${attribute}="${escape(value)}"`);
  }
  const jsonLd = JSON.stringify(page.jsonLd).replace(/</g, "\\u003c");
  html = swap(html, /<\/head>/, `<script type="application/ld+json">${jsonLd}</script>\n  </head>`);

  await mkdir(new URL(`${slug}/`, out), { recursive: true });
  await writeFile(new URL(`${slug}/index.html`, out), withBody(html, page.path));
}

console.log(`prerendered ${pages.length + 1} pages`);
