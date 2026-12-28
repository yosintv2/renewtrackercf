import type { APIRoute } from "astro";
import { subscriptions } from "../data/subscriptions";
import { blogPosts } from "../lib/blog";
import { tools } from "../data/tools";
import { domains } from "../data/domains";
import { comparisons } from "../data/comparisons";
import { categoryGuide, categoryGuides } from "../lib/track-content";

const site = "https://www.renewtracker.net";

export const GET: APIRoute = () => {
  const lines: string[] = [];
  lines.push("# RenewTracker");
  lines.push("");
  lines.push(
    "> RenewTracker is a free subscription and bill tracking web app. It helps individuals track every recurring payment — streaming services, software, rent, credit cards, BNPL loans, gym memberships, domains, and more — and sends email reminders before each charge so users never miss a payment or get hit by an unexpected auto-renewal."
  );
  lines.push("");
  lines.push(`Full text of every guide: ${site}/llms-full.txt`);
  lines.push("");
  lines.push("## Product");
  lines.push("");
  lines.push(`- [Home](${site}/): Landing page with feature overview and free sign-up`);
  lines.push(`- [About](${site}/about): What RenewTracker is, why it was built, and our values`);
  lines.push(`- [Contact](${site}/contact): Get in touch via email or Telegram; includes FAQ`);
  lines.push(`- [Register](${site}/register): Create a free account`);
  lines.push(`- [Login](${site}/login): Sign in to your account`);
  lines.push(`- [Privacy Policy](${site}/privacy): How user data is collected and stored`);
  lines.push(`- [Terms of Service](${site}/terms): Terms governing use of the service`);
  lines.push("");

  lines.push("## Subscription pricing & cancellation guides (/track)");
  lines.push("");
  lines.push(
    `Complete guides for ${subscriptions.length} services, each covering what the service is, current price, billing cycle, whether it is worth it, renewal tips, how to cancel step by step, how to track renewals, and FAQs.`
  );
  lines.push("");

  const seen = new Set<string>();
  for (const entry of subscriptions) {
    const cat = entry.category;
    if (!seen.has(cat)) {
      seen.add(cat);
      const label = categoryGuide(cat).label;
      lines.push(`### ${label}`);
      lines.push("");
    }
    const desc = entry.discontinued
      ? `${entry.name} is discontinued. ${entry.pricing}.`
      : `${entry.name} costs ${entry.pricing} (billed ${entry.billingCycle.toLowerCase()}) — price, renewal tips, and how to cancel.`;
    lines.push(`- [${entry.name} Price & How to Cancel](${site}/track/${entry.slug}): ${desc}`);
  }
  lines.push("");

  lines.push("## Blog articles");
  lines.push("");
  for (const post of blogPosts) {
    lines.push(`- [${post.title}](${site}/blog/${post.slug}): ${post.excerpt}`);
  }
  lines.push("");

  lines.push("## Free tools");
  lines.push("");
  for (const tool of tools) {
    lines.push(`- [${tool.title}](${site}/tools/${tool.slug}): ${tool.description}`);
  }
  lines.push("");

  lines.push("## Domain renewal guides");
  lines.push("");
  for (const d of domains) {
    lines.push(`- [${d.name}](${site}/domains/${d.slug}): ${d.description}`);
  }
  lines.push("");

  lines.push("## Comparisons");
  lines.push("");
  for (const c of comparisons) {
    lines.push(`- [${c.title}](${site}/compare/${c.slug}): ${c.description}`);
  }
  lines.push("");

  lines.push("## Technical");
  lines.push("");
  lines.push(`- Full text dump: ${site}/llms-full.txt`);
  lines.push(`- Sitemap: ${site}/sitemap-index.xml`);
  lines.push(`- Sitemap alias: ${site}/sitemap.xml`);
  lines.push(`- Contact: hello@renewtracker.net`);
  lines.push("");
  lines.push(`Categories: ${Object.values(categoryGuides).map((g) => g.label).join(", ")}`);
  lines.push("");
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
