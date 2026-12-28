import type { SubscriptionEntry } from "../data/subscriptions";
import { trackOverrides } from "../data/track-overrides";

export const DISPLAY_YEAR = 2027;

export type CategoryGuide = {
  label: string;
  overview: string;
  worthIt: string;
  saving: string;
  tracking: string;
};

export const categoryGuides: Record<string, CategoryGuide> = {
  communication: {
    label: "Communication",
    overview:
      "Communication tools cover team chat, video meetings, and messaging plans. They are often billed per user or per workspace, so costs can climb quietly as more people join.",
    worthIt:
      "Communication subscriptions are worth paying for when your team or household relies on them every day. Paying for two tools that do the same job is one of the easiest places to cut costs.",
    saving:
      "Audit seats and add-ons before each renewal, remove inactive users, and compare annual billing against monthly billing. Annual plans usually lower the monthly rate but lock you in for a year.",
    tracking:
      "Per-user plans change price whenever your seat count changes. Track the renewal date and the number of seats so the reminder matches the real bill.",
  },
  entertainment: {
    label: "Entertainment",
    overview:
      "Entertainment subscriptions include streaming video, music, audiobooks, and live sport. Most run on monthly or annual plans with free trials that convert into paid renewals if you forget to cancel.",
    worthIt:
      "An entertainment subscription is worth it when you use it regularly and it replaces a more expensive habit. Rotating between services instead of paying for all of them at once is the simplest way to save.",
    saving:
      "Rotate streaming services month by month, switch to an annual plan only when you are confident you will keep it, and check whether a bundle or family plan is cheaper than separate subscriptions.",
    tracking:
      "Streaming services often raise prices quietly and bill through different stores. Track the service, the exact plan, and the next billing date so a price change never catches you off guard.",
  },
  financial: {
    label: "Financial",
    overview:
      "Financial subscriptions include credit monitoring, budgeting apps, tax tools, and money management services. Many renew annually and charge automatically, which makes them easy to overlook.",
    worthIt:
      "A financial subscription is worth it if it actively protects your money, saves you time, or replaces a paid service you would otherwise need. Check whether your bank already provides the same feature for free.",
    saving:
      "Compare what your bank or card already includes, downgrade to a lower tier if you only use one feature, and cancel before an annual renewal if you have not used the service in the last few months.",
    tracking:
      "Annual financial renewals are the most commonly forgotten charges. Track the exact annual date, the amount, and the card it bills to so you can review it before the payment goes through.",
  },
  gaming: {
    label: "Gaming",
    overview:
      "Gaming subscriptions include game passes, console online plans, and cloud gaming services. They are usually billed monthly or quarterly and can auto-renew even when you are not playing.",
    worthIt:
      "A gaming subscription is worth it when you play enough each month to get value from the included library or online features. Pausing or canceling during quieter months is normal and easy.",
    saving:
      "Prepay annual plans only if you play all year, watch for stacked promotional pricing, and check which games or features require a higher tier before upgrading.",
    tracking:
      "Game passes renew on fixed monthly or quarterly dates and sometimes change tiers. Track the plan name, price, and billing date so you can review it before the next charge.",
  },
  lifestyle: {
    label: "Lifestyle",
    overview:
      "Lifestyle subscriptions cover fitness, wellness, food, learning, and personal services. They are often monthly and rely on auto-renewal, so unused memberships keep charging long after motivation fades.",
    worthIt:
      "A lifestyle subscription is worth it when you use it consistently and it supports a goal you actually care about. If you have not used it in the last month, pause or cancel before the next renewal.",
    saving:
      "Look for pause options, seasonal discounts, and lower tiers. Many services offer the same core features on a cheaper monthly plan or let you switch to pay-as-you-go.",
    tracking:
      "Lifestyle plans often have separate signup and renewal terms, such as a discounted first month that renews at full price. Track the renewal date and the price after any introductory offer ends.",
  },
  tech: {
    label: "Tech & Tools",
    overview:
      "Tech and tool subscriptions include software, cloud storage, developer tools, and productivity apps. They are frequently billed per seat or per month and renew automatically on the date you signed up.",
    worthIt:
      "A software subscription is worth it when it saves you time or directly supports your work. Free tiers, one-time licences, and competing tools are worth checking before you renew.",
    saving:
      "Review seats, storage tiers, and add-ons before renewal. Drop to a free or lower tier when your usage is light, and ask about annual pricing only if you will keep using the tool all year.",
    tracking:
      "SaaS tools often change pricing or plan names at renewal. Track the plan, seat count, and billing date so you can compare the renewal invoice against what you expected.",
  },
};

export const fallbackCategoryGuide: CategoryGuide = {
  label: "Subscription",
  overview:
    "This subscription renews automatically on a fixed billing cycle. Reviewing the price and renewal date before each charge is the simplest way to avoid paying for something you no longer use.",
  worthIt:
    "A subscription is worth it when you use it regularly and the value you get is higher than the monthly cost. If you cannot remember the last time you used it, cancel before the next renewal.",
  saving:
    "Check lower tiers, annual pricing, and any overlapping services before you renew. Canceling unused add-ons is usually the fastest saving.",
  tracking:
    "Track the price, billing cycle, and next renewal date so you get a reminder before the charge goes through.",
};

export function categoryGuide(category: string): CategoryGuide {
  return categoryGuides[category] ?? fallbackCategoryGuide;
}

export function trackIntro(entry: SubscriptionEntry): string[] {
  const guide = categoryGuide(entry.category);
  return [
    entry.description,
    `${entry.name} is listed in our ${guide.label} directory. ${guide.overview}`,
  ];
}

export function trackPricingNote(entry: SubscriptionEntry): string {
  if (entry.discontinued) {
    return `${entry.name} is no longer available to subscribe to. Its last advertised pricing was ${entry.pricing}. If a legacy plan is still billing your account, review the cancellation steps below and switch to a current alternative.`;
  }
  return `${entry.name} is priced at ${entry.pricing}, billed ${entry.billingCycle.toLowerCase()}. The amount shown is the standard published rate — regional pricing, taxes, app-store fees, and promotional discounts can change what you actually pay. Check your account page or the official ${entry.name} site before renewing so you know the current price and plan.`;
}

export function trackValue(entry: SubscriptionEntry): string {
  const guide = categoryGuide(entry.category);
  if (entry.discontinued) {
    return `${entry.name} is not worth keeping as a legacy subscription because the service is no longer operating. Move any content you still need to a supported alternative and cancel any remaining billing. ${guide.worthIt}`;
  }
  return `Whether ${entry.name} is worth ${entry.pricing} depends on how often you use it and whether a cheaper plan covers what you need. ${guide.worthIt} If you are paying for a tier you no longer use, downgrade or cancel before your next billing date.`;
}

export function trackSavingAdvice(entry: SubscriptionEntry): string {
  const guide = categoryGuide(entry.category);
  return `${guide.saving} Use the renewal tips below to prepare for your next ${entry.name} billing date.`;
}

export function trackAfterCancel(entry: SubscriptionEntry): string {
  if (entry.discontinued) {
    return `Because ${entry.name} has shut down, canceling any remaining legacy billing should end future charges. Keep the cancellation confirmation email and check your next statement to make sure no further payment is taken.`;
  }
  return `After you cancel ${entry.name}, you normally keep access until the end of the billing period you already paid for, and the plan will not renew after that date. Save the cancellation confirmation email, check that the subscription shows as canceled in your account, and watch your next statement to confirm no further charge appears.`;
}

export function trackTrackingSteps(entry: SubscriptionEntry): string[] {
  const guide = categoryGuide(entry.category);
  return [
    `Create a free RenewTracker account and add ${entry.name} as a subscription with its price of ${entry.pricing}.`,
    `Set the billing cycle to ${entry.billingCycle.toLowerCase()} and enter your next renewal date.`,
    `Choose the ${guide.label} category so ${entry.name} appears in your spending breakdown.`,
    "Turn on email reminders 30, 15, 7, 3, and 1 day before the charge so you can review or cancel in time.",
    guide.tracking,
  ];
}

function hasMonthlyCycle(entry: SubscriptionEntry): boolean {
  return entry.billingCycle.toLowerCase().includes("monthly");
}

function hasAnnualCycle(entry: SubscriptionEntry): boolean {
  const c = entry.billingCycle.toLowerCase();
  return c.includes("annual") || c.includes("yearly");
}

export function trackFreeTrial(entry: SubscriptionEntry): string {
  if (entry.discontinued) {
    return `${entry.name} is discontinued, so there is no ${entry.name} free trial available. If you want a similar service, compare current free-trial offers on its replacement before signing up.`;
  }
  return `${entry.name} free-trial availability changes by country, plan, and signup channel. Many subscription services offer a free trial or a discounted first month, then renew at the standard price of ${entry.pricing}. Check the official ${entry.name} site for the current offer, note the exact end date, and cancel at least 24 hours before the trial converts to a paid ${entry.name} subscription if you do not want to continue.`;
}

export function trackBillingOptions(entry: SubscriptionEntry): string {
  if (entry.discontinued) {
    return `${entry.name} is no longer available, so a ${entry.name} monthly or annual subscription cannot be purchased today. Its last advertised pricing was ${entry.pricing}, billed ${entry.billingCycle.toLowerCase()}.`;
  }
  const monthly = hasMonthlyCycle(entry);
  const annual = hasAnnualCycle(entry);
  if (monthly && annual) {
    return `A ${entry.name} monthly subscription is billed every month, while annual billing charges once a year. Listed pricing is ${entry.pricing}, with billing cycles shown as ${entry.billingCycle.toLowerCase()}. Monthly billing is the flexible way to try ${entry.name} for one month and cancel before the next charge; annual billing usually lowers the effective monthly cost but only saves money if you keep the service for the full term.`;
  }
  if (monthly) {
    return `A ${entry.name} monthly subscription is billed every month at ${entry.pricing}. You can subscribe for one month and cancel before your next billing date to stop the renewal; access normally continues until the end of the month you already paid for. An annual plan is not listed in the standard pricing.`;
  }
  if (annual) {
    return `${entry.name} is billed annually at ${entry.pricing} (${entry.billingCycle.toLowerCase()}). A standard monthly subscription is not offered, so you pay for the full billing term; check the official site before buying if you only want short-term access.`;
  }
  return `${entry.name} is listed at ${entry.pricing}, billed ${entry.billingCycle.toLowerCase()}. A standard monthly or annual plan is not listed — confirm the available billing terms on the official ${entry.name} site before subscribing.`;
}

export function trackExtraFaqs(entry: SubscriptionEntry): { q: string; a: string }[] {
  const guide = categoryGuide(entry.category);
  return [
    {
      q: `Is ${entry.name} worth it in ${DISPLAY_YEAR}?`,
      a: trackValue(entry),
    },
    {
      q: `How do I avoid ${entry.name} auto-renewal?`,
      a: `Set a reminder before your next ${entry.name} billing date, then review the plan price and cancel or downgrade before the renewal goes through. ${guide.saving}`,
    },
    {
      q: `How do I track ${entry.name} renewals?`,
      a: `Add ${entry.name} to RenewTracker with its price and next billing date. RenewTracker sends free email reminders before every renewal so you never miss a payment or an unwanted auto-renewal.`,
    },
    {
      q: `How much does ${entry.name} subscription cost?`,
      a: `${entry.name} subscription pricing is listed at ${entry.pricing}, billed ${entry.billingCycle.toLowerCase()}. Plan prices can change with annual increases, regional pricing, taxes, and promotions, so confirm the current rate on the official ${entry.name} site before you subscribe or renew.`,
    },
    {
      q: `Does ${entry.name} subscription have a free trial?`,
      a: trackFreeTrial(entry),
    },
    {
      q: `How do I cancel my ${entry.name} subscription?`,
      a: `Open your ${entry.name} account settings and find the billing, plan, or subscription section, then choose cancel or downgrade before your renewal date. If you signed up through the Apple App Store or Google Play, cancel from your store subscriptions instead. ${trackAfterCancel(entry)}`,
    },
  ];
}

export function trackMarkdown(entry: SubscriptionEntry): string {
  const guide = categoryGuide(entry.category);
  const override = trackOverrides[entry.slug];
  const rawFaqs = [...(override?.faq || []), ...(entry.faq || []), ...trackExtraFaqs(entry)];
  const seen = new Set<string>();
  const faqs = rawFaqs.filter((f) => {
    const key = f.q.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const renewalTips = override?.renewalTips ?? entry.renewalTips;
  const cancellationTips = override?.cancellationTips ?? entry.cancellationTips;
  const lines: string[] = [];
  lines.push(`## ${override?.h1 ?? entry.name}`);
  lines.push("");
  lines.push(`- URL: https://www.renewtracker.net/track/${entry.slug}`);
  lines.push(`- Category: ${guide.label}`);
  lines.push(`- Price: ${entry.pricing}`);
  lines.push(`- Billing: ${entry.billingCycle}`);
  if (override?.sourceUrl || entry.url) lines.push(`- Official site: ${override?.sourceUrl ?? entry.url}`);
  if (entry.discontinued) lines.push(`- Status: Discontinued — ${entry.discontinued.message}`);
  if (override?.verified) lines.push(`- Price verified: ${override.verified}`);
  lines.push("");
  if (override?.quickAnswer) {
    lines.push("### Quick answer");
    lines.push(override.quickAnswer);
    lines.push("");
  }
  lines.push(`### What is ${entry.name}?`);
  lines.push((override?.lead ? [override.lead] : trackIntro(entry)).join("\n\n"));
  lines.push("");
  if (override?.plans && override.plans.length > 0) {
    lines.push(`### ${entry.name} plans and pricing`);
    lines.push("| Plan | Price | What you get |");
    lines.push("| --- | --- | --- |");
    override.plans.forEach((p) => lines.push(`| ${p.plan} | ${p.price} | ${p.notes} |`));
    lines.push("");
    if (override.plansNote) {
      lines.push(override.plansNote);
      lines.push("");
    }
  }
  lines.push(`### ${entry.name} subscription price`);
  lines.push(trackPricingNote(entry));
  lines.push("");
  lines.push(`### ${entry.name} subscription billing options`);
  lines.push(trackBillingOptions(entry));
  lines.push("");
  lines.push(`### ${entry.name} subscription free trial`);
  lines.push(override?.freeTrial ?? trackFreeTrial(entry));
  lines.push("");
  if (override?.priceChange) {
    lines.push(`### ${entry.name} subscription price increase and history`);
    lines.push(override.priceChange);
    lines.push("");
  }
  lines.push(`### Is ${entry.name} worth it?`);
  lines.push(trackValue(entry));
  lines.push("");
  lines.push(`### How to save money on ${entry.name}`);
  lines.push(trackSavingAdvice(entry));
  lines.push("");
  renewalTips.forEach((tip) => lines.push(`- ${tip}`));
  lines.push("");
  lines.push(`### ${entry.name} subscription cancel`);
  cancellationTips.forEach((tip, i) => lines.push(`${i + 1}. ${tip}`));
  lines.push("");
  lines.push(trackAfterCancel(entry));
  lines.push("");
  lines.push(`### How to track ${entry.name} renewals`);
  trackTrackingSteps(entry).forEach((step, i) => lines.push(`${i + 1}. ${step}`));
  lines.push("");
  lines.push(`### FAQ`);
  faqs.forEach((f) => {
    lines.push(`**Q: ${f.q}**`);
    lines.push(`A: ${f.a}`);
    lines.push("");
  });
  return lines.join("\n");
}
