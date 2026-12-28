import type { APIRoute } from "astro";
import { subscriptions } from "../data/subscriptions";
import { blogPosts, type BlogSection } from "../lib/blog";
import { tools } from "../data/tools";
import { domains } from "../data/domains";
import { comparisons } from "../data/comparisons";
import { categoryGuide, trackMarkdown } from "../lib/track-content";

const site = "https://www.renewtracker.net";

function sectionToMarkdown(section: BlogSection): string {
  switch (section.type) {
    case "h2":
      return `### ${section.text}`;
    case "h3":
      return `#### ${section.text}`;
    case "p":
      return section.text || "";
    case "ul":
      return (section.items || []).map((item) => `- ${item}`).join("\n");
    case "ol":
      return (section.items || []).map((item, i) => `${i + 1}. ${item}`).join("\n");
    case "tip":
      return `> Pro tip: ${section.text}`;
    case "warning":
      return `> Important: ${section.text}`;
    default:
      return "";
  }
}

export const GET: APIRoute = () => {
  const out: string[] = [];
  out.push("# RenewTracker — Full Content for LLMs");
  out.push("");
  out.push(
    `> RenewTracker is a free subscription and bill tracker that reminds you before every recurring payment. This file contains the full text of all ${subscriptions.length} subscription pricing and cancellation guides and all ${blogPosts.length} blog articles on ${site}.`
  );
  out.push("");
  out.push(`Site index: ${site}/llms.txt`);
  out.push(`Sitemap: ${site}/sitemap-index.xml`);
  out.push(`Contact: hello@renewtracker.net`);
  out.push("");
  out.push("---");
  out.push("");
  out.push("# Subscription pricing & cancellation guides");
  out.push("");

  for (const entry of subscriptions) {
    out.push(`<!-- ${categoryGuide(entry.category).label} -->`);
    out.push(trackMarkdown(entry));
    out.push("");
    out.push("---");
    out.push("");
  }

  out.push("# Blog articles");
  out.push("");
  for (const post of blogPosts) {
    out.push(`## ${post.title}`);
    out.push("");
    out.push(`- URL: ${site}/blog/${post.slug}`);
    out.push(`- Published: ${post.date}`);
    out.push(`- Category: ${post.category}`);
    out.push(`- Reading time: ${post.readTime}`);
    out.push("");
    out.push(post.excerpt);
    out.push("");
    for (const section of post.content) {
      const md = sectionToMarkdown(section);
      if (md) {
        out.push(md);
        out.push("");
      }
    }
    out.push("---");
    out.push("");
  }

  out.push("# Free tools");
  out.push("");
  for (const tool of tools) {
    out.push(`## ${tool.title}`);
    out.push("");
    out.push(`- URL: ${site}/tools/${tool.slug}`);
    out.push(`- Category: ${tool.category}`);
    out.push("");
    out.push(tool.description);
    out.push("");
    if (tool.howTo && tool.howTo.length > 0) {
      out.push("### How to use");
      tool.howTo.forEach((step, i) => out.push(`${i + 1}. ${step}`));
      out.push("");
    }
    if (tool.faq.length > 0) {
      out.push("### FAQ");
      tool.faq.forEach((f) => {
        out.push(`**Q: ${f.q}**`);
        out.push(`A: ${f.a}`);
        out.push("");
      });
    }
  }
  out.push("---");
  out.push("");

  out.push("# Domain renewal guides");
  out.push("");
  for (const d of domains) {
    out.push(`## ${d.name}`);
    out.push("");
    out.push(`- URL: ${site}/domains/${d.slug}`);
    if (d.pricing) out.push(`- Pricing: ${d.pricing}`);
    out.push("");
    out.push(d.description);
    out.push("");
  }
  out.push("---");
  out.push("");

  out.push("# Comparisons");
  out.push("");
  for (const c of comparisons) {
    out.push(`## ${c.title}`);
    out.push("");
    out.push(`- URL: ${site}/compare/${c.slug}`);
    out.push(`- Compared with: ${c.competitorName}`);
    out.push("");
    out.push(c.description);
    out.push("");
  }
  out.push("");

  return new Response(out.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
