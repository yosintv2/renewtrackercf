import type { APIRoute } from "astro";
import { subscriptions } from "../data/subscriptions";
import { tools } from "../data/tools";
import { domains } from "../data/domains";
import { comparisons } from "../data/comparisons";
import { blogPosts } from "../lib/blog";

const site = "https://www.renewtracker.net";

type Entry = { path: string; changefreq: string; priority: string };

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString();
  const entries: Entry[] = [];

  entries.push({ path: "/", changefreq: "weekly", priority: "1.0" });
  for (const path of ["/track", "/tools", "/domains", "/compare", "/blog"]) {
    entries.push({ path, changefreq: "weekly", priority: "0.8" });
  }
  for (const path of ["/about", "/contact", "/privacy", "/terms", "/editorial-policy"]) {
    entries.push({ path, changefreq: "monthly", priority: "0.8" });
  }
  for (const s of subscriptions) {
    entries.push({ path: `/track/${s.slug}`, changefreq: "monthly", priority: "0.6" });
  }
  for (const post of blogPosts) {
    entries.push({ path: `/blog/${post.slug}`, changefreq: "monthly", priority: "0.7" });
  }
  for (const tool of tools) {
    entries.push({ path: `/tools/${tool.slug}`, changefreq: "monthly", priority: "0.6" });
  }
  for (const d of domains) {
    entries.push({ path: `/domains/${d.slug}`, changefreq: "monthly", priority: "0.6" });
  }
  for (const c of comparisons) {
    entries.push({ path: `/compare/${c.slug}`, changefreq: "monthly", priority: "0.7" });
  }

  const urls = entries
    .map(
      (e) =>
        `  <url><loc>${site}${e.path === "/" ? "/" : e.path}</loc><lastmod>${lastmod}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
