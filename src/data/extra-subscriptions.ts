import type { SubscriptionEntry } from "./subscriptions";

export type ExtraInput = {
  slug: string;
  name: string;
  category: string;
  description: string;
  pricing: string;
  billingCycle: string;
};

const CATEGORY_NOTES: Record<string, { renewal: string; save: string; cancel: string }> = {
  communication: {
    renewal: "Review active seats and workspace add-ons before renewal — per-user plans charge for every licensed member.",
    save: "Downgrade to a smaller plan or remove inactive users before the next billing date.",
    cancel: "Open your account billing settings as the workspace owner and choose cancel or downgrade.",
  },
  entertainment: {
    renewal: "Check the current plan and price before renewal — streaming and membership prices change often.",
    save: "Compare monthly vs annual pricing and rotate services instead of paying for everything at once.",
    cancel: "Go to your account subscription or membership page and follow the cancel prompts before the renewal date.",
  },
  financial: {
    renewal: "Review the renewal amount and any annual fee before it bills automatically.",
    save: "Check whether a lower tier or a free alternative covers the features you actually use.",
    cancel: "Open billing settings in your account and turn off auto-renewal or cancel before the renewal date.",
  },
  gaming: {
    renewal: "Confirm your plan tier and renewal date — game subscriptions often change libraries and pricing.",
    save: "Pause or cancel during months when you are not playing, and compare annual vs monthly pricing.",
    cancel: "Manage the subscription in your console, game account, or billing settings and turn off auto-renewal.",
  },
  lifestyle: {
    renewal: "Review the renewal price after any introductory discount ends before the next charge.",
    save: "Use pause options or lower tiers when your usage is light, and compare annual pricing carefully.",
    cancel: "Open the membership or subscription page in your account settings and cancel or pause before renewal.",
  },
  tech: {
    renewal: "Check seat counts, storage tiers, and add-ons before the renewal invoice is generated.",
    save: "Drop to a free or lower tier when usage is light, and review overlapping tools before renewing.",
    cancel: "Open billing or plan settings in your account and cancel or downgrade before your renewal date.",
  },
};

export function make(e: ExtraInput): SubscriptionEntry {
  const notes = CATEGORY_NOTES[e.category] ?? CATEGORY_NOTES.tech;
  return {
    ...e,
    renewalTips: [
      e.billingCycle.toLowerCase().includes("annual")
        ? `${e.name} offers annual billing — confirm the renewal date and price in advance so the yearly charge is not a surprise.`
        : `${e.name} renews automatically on its billing cycle — check the renewal date and current price before it charges.`,
      `${e.name} is priced at ${e.pricing}. Providers can change pricing, fees, or plan names at renewal, so review your invoice or account page first.`,
      notes.renewal,
    ],
    cancellationTips: [
      `Sign in to your ${e.name} account and open the billing, plan, or subscription settings.`,
      `Choose cancel or downgrade and follow the prompts. If you subscribed through the Apple App Store or Google Play, cancel from your store subscriptions instead.`,
      "Save the cancellation confirmation email and check your next statement. Access normally continues until the end of the period you already paid for.",
    ],
    faq: [
      {
        q: `How much does ${e.name} cost?`,
        a: `${e.name} costs ${e.pricing}, billed ${e.billingCycle.toLowerCase()}. Prices can vary by region, taxes, plan tier, and promotional offers — check the official ${e.name} site for current pricing.`,
      },
      {
        q: `Does ${e.name} offer a free trial?`,
        a: `Many services offer a free trial or discounted first billing period. If ${e.name} offers one, set a reminder before the trial ends so it does not convert into a paid renewal you did not plan for.`,
      },
      {
        q: `How do I cancel ${e.name}?`,
        a: notes.cancel + " Cancel before your renewal date to avoid the next charge, and keep the confirmation for your records.",
      },
    ],
  };
}

const extras: ExtraInput[] = [
  {
    "slug": "viber-plus",
    "name": "Viber Plus",
    "category": "communication",
    "description": "Viber Plus is the paid tier of Viber messaging, adding HD voice calls, larger file sharing, and an ad-free experience for people who call internationally across the Middle East, Africa, and Europe.",
    "pricing": "$3.99/month or $34.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "vonage",
    "name": "Vonage",
    "category": "communication",
    "description": "Vonage provides cloud business phone systems with voice, SMS, video, and call analytics, widely used by small businesses in the US, UK, and Australia.",
    "pricing": "$15/user/month (Premium) to $25/user/month (Advanced)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "ringcentral",
    "name": "RingCentral",
    "category": "communication",
    "description": "RingCentral is a cloud communications platform combining business phone, video meetings, team messaging, and contact center tools for hybrid teams.",
    "pricing": "$20/user/month (Core) to $35/user/month (Ultimate)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "dialpad",
    "name": "Dialpad",
    "category": "communication",
    "description": "Dialpad is an AI-powered business phone and contact center platform offering calling, messaging, and meeting transcription across desktop and mobile.",
    "pricing": "$15/user/month (Standard) to $27/user/month (Premium)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "aircall",
    "name": "Aircall",
    "category": "communication",
    "description": "Aircall is a cloud call center phone system for sales and support teams, with call routing, recording, analytics, and CRM integrations.",
    "pricing": "$30/user/month (Essentials) to $50/user/month (Team)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "botim-premium",
    "name": "Botim Premium",
    "category": "communication",
    "description": "Botim is a popular calling and messaging app in the UAE and wider Middle East, and Botim Premium adds international calling minutes, larger video calls, and extra features.",
    "pricing": "AED 15/month to AED 50/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "ringcentral-au",
    "name": "RingCentral Australia",
    "category": "communication",
    "description": "RingCentral Australia offers local phone numbers, cloud PBX, video meetings, and messaging for Australian businesses with local support.",
    "pricing": "A$33/user/month to A$53/user/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "8x8",
    "name": "8x8",
    "category": "communication",
    "description": "8x8 is a business communications platform providing cloud phone, video meetings, team chat, and contact center tools for growing companies.",
    "pricing": "$15/user/month (X2) to $28/user/month (X6)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "youtube-premium",
    "name": "YouTube Premium",
    "category": "entertainment",
    "description": "YouTube Premium removes ads from YouTube, allows background and offline playback, and includes YouTube Music Premium for ad-free music streaming.",
    "pricing": "$13.99/month or $139.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "audible",
    "name": "Audible",
    "category": "entertainment",
    "description": "Audible is Amazon's audiobook subscription service, offering monthly credits for audiobooks, Audible Originals, and access to the Premium Plus catalog.",
    "pricing": "$14.95/month (Premium Plus) or $7.95/month (Plus)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "kindle-unlimited",
    "name": "Kindle Unlimited",
    "category": "entertainment",
    "description": "Kindle Unlimited gives readers access to millions of ebooks and audiobooks on Kindle devices and the Kindle app for a flat monthly fee.",
    "pricing": "$11.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "amazon-prime",
    "name": "Amazon Prime Membership",
    "category": "entertainment",
    "description": "Amazon Prime bundles fast delivery, Prime Video, Prime Music, reading benefits, and pharmacy perks in one membership, used heavily in the US, UK, Australia, and many African and Middle Eastern markets.",
    "pricing": "$139/year (US) or \u00a395/year (UK) or A$79/year (AU)",
    "billingCycle": "Annual & Monthly"
  },
  {
    "slug": "amc-plus",
    "name": "AMC+",
    "category": "entertainment",
    "description": "AMC+ is a streaming service bundling AMC shows like The Walking Dead, Shudder horror, IFC Films, Sundance Now, and BBC America.",
    "pricing": "$9.99/month (with ads) or $7.99/month (Essential)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "bet-plus",
    "name": "BET+",
    "category": "entertainment",
    "description": "BET+ is a streaming service from BET offering movies, series, and live events focused on Black culture and entertainment.",
    "pricing": "$9.99/month or $94.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "siriusxm",
    "name": "SiriusXM",
    "category": "entertainment",
    "description": "SiriusXM is a satellite and streaming radio service with music, sports, news, and talk channels, popular in the US and Canada.",
    "pricing": "$9.99/month to $24.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "itvx-premium",
    "name": "ITVX Premium",
    "category": "entertainment",
    "description": "ITVX Premium is the ad-free paid tier of ITV's UK streaming service, adding BritBox shows, downloads, and live channel streaming.",
    "pricing": "\u00a35.99/month or \u00a359.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "channel-4-plus",
    "name": "Channel 4+",
    "category": "entertainment",
    "description": "Channel 4+ is the paid ad-free tier of Channel 4's UK streaming service, including early access and offline downloads.",
    "pricing": "\u00a33.99/month or \u00a339.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "now-tv",
    "name": "NOW",
    "category": "entertainment",
    "description": "NOW is Sky's UK streaming service offering entertainment, cinema, sport, and broadband bundles without a long-term satellite contract.",
    "pricing": "\u00a39.99/month (Entertainment) to \u00a334.99/month (Sport)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "sky-sports",
    "name": "Sky Sports",
    "category": "entertainment",
    "description": "Sky Sports is the UK and Ireland pay-TV sports service covering Premier League football, cricket, rugby, golf, Formula 1, and more.",
    "pricing": "\u00a324.99/month (rolling) to \u00a330/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "sky-cinema",
    "name": "Sky Cinema",
    "category": "entertainment",
    "description": "Sky Cinema is Sky's UK movie subscription with premieres, on-demand films, and Sky Store access across satellite, streaming, and mobile.",
    "pricing": "\u00a313.99/month (rolling)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "hayu",
    "name": "Hayu",
    "category": "entertainment",
    "description": "Hayu is a reality TV streaming service offering Keeping Up with the Kardashians and thousands of US reality shows in the UK, Australia, and Canada.",
    "pricing": "\u00a34.99/month or A$6.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "stan",
    "name": "Stan",
    "category": "entertainment",
    "description": "Stan is an Australian streaming service with local and international TV shows, movies, and Stan Originals, including sports add-ons.",
    "pricing": "A$12/month (Basic) to A$21/month (Premium)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "binge",
    "name": "Binge",
    "category": "entertainment",
    "description": "Binge is an Australian streaming service from Foxtel with movies, HBO shows, and original series across three streaming tiers.",
    "pricing": "A$10/month (Basic) to A$18/month (Standard)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "kayo-sports",
    "name": "Kayo Sports",
    "category": "entertainment",
    "description": "Kayo Sports is an Australian sports streaming service with live and on-demand AFL, NRL, cricket, Formula 1, and US sports coverage.",
    "pricing": "A$25/month (Basic) to A$35/month (Premium)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "foxtel-now",
    "name": "Foxtel Now",
    "category": "entertainment",
    "description": "Foxtel Now is a streaming version of Foxtel in Australia, offering entertainment, movie, drama, and sport packs without a lock-in contract.",
    "pricing": "A$25/month (Essentials) to A$54/month (Platinum)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "optus-sport",
    "name": "Optus Sport",
    "category": "entertainment",
    "description": "Optus Sport is an Australian streaming service focused on Premier League football, UEFA competitions, and selected international football.",
    "pricing": "A$6.99/month or included with eligible Optus plans",
    "billingCycle": "Monthly"
  },
  {
    "slug": "shahid-vip",
    "name": "Shahid VIP",
    "category": "entertainment",
    "description": "Shahid VIP is the premium tier of Shahid, the leading Arabic streaming service with Middle Eastern films, series, sports, and exclusive originals.",
    "pricing": "$9.99/month (VIP) or $79.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "osn-plus",
    "name": "OSN+",
    "category": "entertainment",
    "description": "OSN+ is a Middle East streaming service offering HBO shows, Hollywood movies, Arabic content, and live linear channels.",
    "pricing": "AED 35/month or AED 299/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "tod-tv",
    "name": "TOD TV",
    "category": "entertainment",
    "description": "TOD is a Middle East streaming platform covering beIN Sports, movies, and series with local payment options across Arabic countries.",
    "pricing": "AED 39/month to AED 89/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "anghami",
    "name": "Anghami",
    "category": "entertainment",
    "description": "Anghami is a leading Arabic music streaming platform popular in the Middle East and North Africa, offering ad-free listening, offline downloads, and localized music.",
    "pricing": "$4.99/month (Plus) or $7.99/month (Premium)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "showmax",
    "name": "Showmax",
    "category": "entertainment",
    "description": "Showmax is an African streaming service offering African originals, Nollywood movies, live Premier League football, and international TV.",
    "pricing": "R39/month (Entertainment) to R99/month (Premier League)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "dstv",
    "name": "DStv",
    "category": "entertainment",
    "description": "DStv is a leading African satellite and streaming television service providing sports, movies, news, and local channels across sub-Saharan Africa.",
    "pricing": "from R99/month (Stream) to R1,099/month (Premium)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "boomplay",
    "name": "Boomplay",
    "category": "entertainment",
    "description": "Boomplay is Africa's largest music streaming platform, with millions of songs, offline downloads, and an ad-free subscription tier.",
    "pricing": "$2.99/month or local pricing",
    "billingCycle": "Monthly"
  },
  {
    "slug": "canal-plus",
    "name": "Canal+",
    "category": "entertainment",
    "description": "Canal+ is a premium pay-TV and streaming service widely used in Francophone Africa, offering sports, movies, and local channels.",
    "pricing": "from \u20ac19.99/month or local pricing",
    "billingCycle": "Monthly"
  },
  {
    "slug": "viu",
    "name": "Viu",
    "category": "entertainment",
    "description": "Viu is a streaming service offering Asian dramas, movies, and variety shows in the Middle East, Africa, and Asia, with an ad-free Premium tier.",
    "pricing": "$2.99/month (Premium)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "everand",
    "name": "Everand",
    "category": "entertainment",
    "description": "Everand (formerly Scribd) is a subscription service for ebooks, audiobooks, magazines, podcasts, and sheet music across devices.",
    "pricing": "$11.99/month or $119.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "substack",
    "name": "Substack",
    "category": "entertainment",
    "description": "Substack lets readers subscribe to paid newsletters and independent publications, with monthly or annual payments to writers.",
    "pricing": "$5/month to $30/month per publication",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "patreon",
    "name": "Patreon",
    "category": "entertainment",
    "description": "Patreon is a membership platform where fans pay creators monthly for exclusive posts, videos, podcasts, and community perks.",
    "pricing": "$3/month to $25/month per membership",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "ufc-fight-pass",
    "name": "UFC Fight Pass",
    "category": "entertainment",
    "description": "UFC Fight Pass is a streaming service with live UFC events, the full fight library, original shows, and early prelims in select regions.",
    "pricing": "$11.99/month or $99.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "f1-tv-pro",
    "name": "F1 TV Pro",
    "category": "entertainment",
    "description": "F1 TV Pro streams every Formula 1 session live with onboard cameras, team radio, live timing, and archive races in supported countries.",
    "pricing": "$9.99/month or $79.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "revolut-premium",
    "name": "Revolut Premium",
    "category": "financial",
    "description": "Revolut Premium is a paid UK and Australia plan with higher fee-free spending, travel insurance, virtual cards, and priority support.",
    "pricing": "\u00a36.99/month or A$9.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "monzo-plus",
    "name": "Monzo Plus",
    "category": "financial",
    "description": "Monzo Plus is a UK bank add-on with custom categories, advanced budgeting, virtual cards, and credit score insights.",
    "pricing": "\u00a35/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "chime-plus",
    "name": "Chime+",
    "category": "financial",
    "description": "Chime+ is the paid membership of US neobank Chime, adding higher savings rates, fee-free overdraft features, and cash-back offers.",
    "pricing": "$0 to $9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "betterment",
    "name": "Betterment",
    "category": "financial",
    "description": "Betterment is a US robo-advisor and cash management platform charging an annual advice fee on invested balances.",
    "pricing": "0.25%/year (Digital) or 0.40%/year (Premium)",
    "billingCycle": "Annual"
  },
  {
    "slug": "wealthfront",
    "name": "Wealthfront",
    "category": "financial",
    "description": "Wealthfront is a US automated investing and cash account platform with a 0.25% annual advisory fee for managed portfolios.",
    "pricing": "0.25%/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "acorns",
    "name": "Acorns",
    "category": "financial",
    "description": "Acorns is a US micro-investing and saving app that invests spare change and round-ups into diversified portfolios for a monthly fee.",
    "pricing": "$3/month (Bronze) to $12/month (Gold)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "robinhood-gold",
    "name": "Robinhood Gold",
    "category": "financial",
    "description": "Robinhood Gold is a US brokerage membership adding a margin account, higher interest on cash, and advanced trading data.",
    "pricing": "$5/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "copilot-money",
    "name": "Copilot Money",
    "category": "financial",
    "description": "Copilot Money is a US personal finance and subscription tracker app with smart categorization, budgets, and net-worth tracking.",
    "pricing": "$13/month or $95/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "monarch-money",
    "name": "Monarch Money",
    "category": "financial",
    "description": "Monarch Money is a personal finance and budgeting app for households, with account syncing, subscription tracking, and shared planning.",
    "pricing": "$14.99/month or $99.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "pocketsmith",
    "name": "PocketSmith",
    "category": "financial",
    "description": "PocketSmith is an Australian-founded budgeting and cash-flow forecasting app with net-worth tracking and subscription detection.",
    "pricing": "US$9.95/month (Starter) to US$19.95/month (Premium)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "cleo",
    "name": "Cleo",
    "category": "financial",
    "description": "Cleo is an AI money assistant popular in the UK and Australia, offering budgeting, savings challenges, and bill tracking on a subscription.",
    "pricing": "\u00a35.49/month or A$8.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "clearscore",
    "name": "ClearScore",
    "category": "financial",
    "description": "ClearScore is a UK credit score and report service offering free credit monitoring plus paid features for score tracking and identity protection.",
    "pricing": "Free to \u00a314.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "transunion",
    "name": "TransUnion",
    "category": "financial",
    "description": "TransUnion is a global credit bureau offering credit report subscriptions and identity protection in the US, UK, and Africa.",
    "pricing": "$9.95/month to $29.95/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "lifelock",
    "name": "LifeLock",
    "category": "financial",
    "description": "LifeLock by Norton is a US identity theft protection service with credit monitoring, dark web alerts, and restoration support.",
    "pricing": "$11.99/month (Standard) to $34.99/month (Ultimate Plus)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "turbotax",
    "name": "TurboTax",
    "category": "financial",
    "description": "TurboTax is US tax preparation software with federal and state filing, guided interviews, and audit support.",
    "pricing": "$0 to $129+ per tax year",
    "billingCycle": "Annual"
  },
  {
    "slug": "quickbooks-online",
    "name": "QuickBooks Online",
    "category": "financial",
    "description": "QuickBooks Online is an accounting and invoicing platform for small businesses in the US, UK, Australia, and Africa.",
    "pricing": "$38/month (Simple Start) to $115/month (Advanced)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "xero",
    "name": "Xero",
    "category": "financial",
    "description": "Xero is cloud accounting software for small businesses and accountants, widely used in Australia, New Zealand, the UK, and South Africa.",
    "pricing": "A$35/month to A$85/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "freshbooks",
    "name": "FreshBooks",
    "category": "financial",
    "description": "FreshBooks is accounting and invoicing software for freelancers and small businesses with expense tracking and client portals.",
    "pricing": "$19/month (Lite) to $60/month (Premium)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "sage-accounting",
    "name": "Sage Accounting",
    "category": "financial",
    "description": "Sage Accounting is cloud accounting and payroll software used by small businesses in the UK, Australia, and South Africa.",
    "pricing": "\u00a320/month to \u00a345/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "myob",
    "name": "MYOB",
    "category": "financial",
    "description": "MYOB is Australian accounting, payroll, and business management software for small and medium businesses.",
    "pricing": "A$30/month to A$130/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "tabby",
    "name": "Tabby",
    "category": "financial",
    "description": "Tabby is a leading BNPL provider in the UAE and Saudi Arabia, splitting purchases into four interest-free payments or monthly instalments.",
    "pricing": "0% interest; late fees may apply",
    "billingCycle": "Instalments"
  },
  {
    "slug": "tamara",
    "name": "Tamara",
    "category": "financial",
    "description": "Tamara is a Saudi fintech BNPL service offering split payments and instalment plans at major Gulf retailers.",
    "pricing": "0% interest; late fees may apply",
    "billingCycle": "Instalments"
  },
  {
    "slug": "piggyvest",
    "name": "PiggyVest",
    "category": "financial",
    "description": "PiggyVest is a Nigerian savings and investment app with automated savings plans, lock savings, and target savings.",
    "pricing": "0% to 1% fees on savings plans",
    "billingCycle": "Monthly"
  },
  {
    "slug": "cowrywise",
    "name": "Cowrywise",
    "category": "financial",
    "description": "Cowrywise is a Nigerian digital savings and investment platform offering automated savings, mutual funds, and dollar savings.",
    "pricing": "0.5%\u20131% management fee",
    "billingCycle": "Monthly"
  },
  {
    "slug": "pc-game-pass",
    "name": "PC Game Pass",
    "category": "gaming",
    "description": "PC Game Pass is Microsoft's subscription for Windows PC players with hundreds of games, day-one releases, and EA Play included.",
    "pricing": "$11.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "playstation-plus-extra",
    "name": "PlayStation Plus Extra",
    "category": "gaming",
    "description": "PlayStation Plus Extra adds a large catalog of PS4 and PS5 games to online multiplayer, monthly games, and cloud saves.",
    "pricing": "$14.99/month or $99.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "playstation-plus-premium",
    "name": "PlayStation Plus Premium",
    "category": "gaming",
    "description": "PlayStation Plus Premium is the top PS Plus tier with classic games, cloud streaming, game trials, and the Extra catalog.",
    "pricing": "$17.99/month or $139.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "nintendo-switch-online-expansion",
    "name": "Nintendo Switch Online + Expansion Pack",
    "category": "gaming",
    "description": "The Expansion Pack adds Nintendo 64, Sega Genesis, and Game Boy libraries plus DLC for popular games to Nintendo Switch Online.",
    "pricing": "$49.99/year (Individual) or $79.99/year (Family)",
    "billingCycle": "Annual"
  },
  {
    "slug": "amazon-luna",
    "name": "Amazon Luna",
    "category": "gaming",
    "description": "Amazon Luna is a cloud gaming service that streams games to Fire TV, PC, Mac, and mobile devices via a monthly channel subscription.",
    "pricing": "$9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "shadow-pc",
    "name": "Shadow PC",
    "category": "gaming",
    "description": "Shadow PC is a cloud gaming PC service that streams a full Windows desktop to any device for gaming and creative work.",
    "pricing": "$29.99/month (Essential) to $49.99/month (Power)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "boosteroid",
    "name": "Boosteroid",
    "category": "gaming",
    "description": "Boosteroid is a cloud gaming platform available in the UK, US, and Europe, streaming PC games from libraries you already own.",
    "pricing": "$9.99/month or $89.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "gamefly",
    "name": "GameFly",
    "category": "gaming",
    "description": "GameFly is a US video game rental subscription service that mails physical games for consoles and lets you keep pre-owned games at a discount.",
    "pricing": "$17.95/month to $26.95/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "wow-subscription",
    "name": "World of Warcraft Subscription",
    "category": "gaming",
    "description": "World of Warcraft requires a monthly subscription to access the full game, expansions, character levels, and multiplayer realms.",
    "pricing": "$14.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "ffxiv-subscription",
    "name": "Final Fantasy XIV Subscription",
    "category": "gaming",
    "description": "Final Fantasy XIV charges a monthly subscription after the free trial, with Entry and Standard tiers depending on characters and retainers.",
    "pricing": "$12.99/month (Entry) to $14.99/month (Standard)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "runescape-membership",
    "name": "RuneScape Membership",
    "category": "gaming",
    "description": "RuneScape Membership unlocks the full member world, quests, skills, and content for the long-running MMORPG.",
    "pricing": "$12.49/month or $99.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "old-school-runescape-membership",
    "name": "Old School RuneScape Membership",
    "category": "gaming",
    "description": "Old School RuneScape Membership unlocks member-only areas, skills, quests, and the full economy of OSRS.",
    "pricing": "$12.49/month or $99.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "fortnite-crew",
    "name": "Fortnite Crew",
    "category": "gaming",
    "description": "Fortnite Crew is Epic's monthly subscription giving 1,000 V-Bucks, a Crew Pack outfit, and the battle pass.",
    "pricing": "$11.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "roblox-premium",
    "name": "Roblox Premium",
    "category": "gaming",
    "description": "Roblox Premium gives monthly Robux, trading access, and marketplace perks in the Roblox platform.",
    "pricing": "$4.99/month to $19.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "minecraft-realms-plus",
    "name": "Minecraft Realms Plus",
    "category": "gaming",
    "description": "Minecraft Realms Plus hosts a private multiplayer server with included content, backups, and room for up to 11 players.",
    "pricing": "$9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "walmart-plus",
    "name": "Walmart+",
    "category": "lifestyle",
    "description": "Walmart+ is a US membership with free delivery, fuel discounts, free returns, and Paramount+ streaming included.",
    "pricing": "$12.95/month or $98/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "target-circle-360",
    "name": "Target Circle 360",
    "category": "lifestyle",
    "description": "Target Circle 360 is a US membership offering free same-day delivery, free returns, and exclusive sale access.",
    "pricing": "$99/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "instacart-plus",
    "name": "Instacart+",
    "category": "lifestyle",
    "description": "Instacart+ is a US and Canada grocery delivery membership with free delivery over a minimum order, reduced service fees, and credit back.",
    "pricing": "$9.99/month or $99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "doordash-dashpass",
    "name": "DoorDash DashPass",
    "category": "lifestyle",
    "description": "DashPass is DoorDash's US, Canada, and Australia membership with $0 delivery fees on eligible orders and reduced service fees.",
    "pricing": "$9.99/month or $96/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "uber-one",
    "name": "Uber One",
    "category": "lifestyle",
    "description": "Uber One is a membership offering rides and delivery perks across Uber and Uber Eats in the US, UK, Australia, and many other markets.",
    "pricing": "$9.99/month or $96/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "deliveroo-plus",
    "name": "Deliveroo Plus",
    "category": "lifestyle",
    "description": "Deliveroo Plus is a UK and Australia food delivery membership with free delivery on eligible orders above a minimum spend.",
    "pricing": "\u00a35.99/month or A$14.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "careem-plus",
    "name": "Careem Plus",
    "category": "lifestyle",
    "description": "Careem Plus is a Middle East membership bundling ride discounts, free food delivery, and partner perks across the Careem super app.",
    "pricing": "AED 19/month to AED 39/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "talabat-pro",
    "name": "Talabat Pro",
    "category": "lifestyle",
    "description": "Talabat Pro is a food delivery membership in the UAE, Saudi Arabia, and wider Middle East with free delivery and exclusive discounts.",
    "pricing": "AED 19/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "noon-vip",
    "name": "noon VIP",
    "category": "lifestyle",
    "description": "noon VIP is a Middle East e-commerce and grocery membership with free delivery, faster shipping, and exclusive offers.",
    "pricing": "AED 99/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "jumia-prime",
    "name": "Jumia Prime",
    "category": "lifestyle",
    "description": "Jumia Prime is an African e-commerce membership offering free shipping, priority delivery, and exclusive deals on Jumia.",
    "pricing": "\u20a62,500/month or local pricing",
    "billingCycle": "Monthly"
  },
  {
    "slug": "takealot-more",
    "name": "Takealot More",
    "category": "lifestyle",
    "description": "Takealot More is a South African shopping membership with free delivery on eligible orders and early access to sales.",
    "pricing": "R99/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "costco-membership",
    "name": "Costco Gold Star Membership",
    "category": "lifestyle",
    "description": "Costco Gold Star is an annual warehouse club membership giving access to discounted groceries, electronics, and fuel in the US, UK, Australia, and more.",
    "pricing": "$65/year (US) or \u00a342/year (UK) or A$65/year (AU)",
    "billingCycle": "Annual"
  },
  {
    "slug": "sams-club-plus",
    "name": "Sam's Club Plus",
    "category": "lifestyle",
    "description": "Sam's Club Plus is a US warehouse club membership with free shipping, early shopping hours, and bonus cash-back.",
    "pricing": "$110/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "whoop",
    "name": "WHOOP",
    "category": "lifestyle",
    "description": "WHOOP is a fitness wearable subscription with recovery, strain, and sleep analytics plus a hardware upgrade plan.",
    "pricing": "$24/month or $199/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "oura-membership",
    "name": "Oura Ring Membership",
    "category": "lifestyle",
    "description": "Oura Membership unlocks full sleep, readiness, and activity insights from the Oura Ring smart ring.",
    "pricing": "$5.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "betterhelp",
    "name": "BetterHelp",
    "category": "lifestyle",
    "description": "BetterHelp is an online therapy subscription connecting users in the US, UK, Australia, and elsewhere with licensed therapists by chat, phone, or video.",
    "pricing": "$60\u2013$90/week (billed monthly)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "talkspace",
    "name": "Talkspace",
    "category": "lifestyle",
    "description": "Talkspace is an online therapy and psychiatry platform available in the US and UK with text, video, and audio sessions.",
    "pricing": "$69/week (therapy) or $299/month (psychiatry)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "hers",
    "name": "Hers",
    "category": "lifestyle",
    "description": "Hers is a US telehealth subscription for women's health treatments, including hair loss, mental health, and weight management, delivered monthly.",
    "pricing": "$49/month to $99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "hims",
    "name": "Hims",
    "category": "lifestyle",
    "description": "Hims is a US men's telehealth subscription covering hair loss, ED, skincare, and weight loss treatments delivered to your door.",
    "pricing": "$25/month to $99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "gympass-wellhub",
    "name": "Wellhub (Gympass)",
    "category": "lifestyle",
    "description": "Wellhub, formerly Gympass, is a corporate wellness subscription that gives employees access to gyms, classes, and wellness apps in the US, UK, Australia, and beyond.",
    "pricing": "Employer-paid; plans from $9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "les-mills-plus",
    "name": "Les Mills+",
    "category": "lifestyle",
    "description": "Les Mills+ is an on-demand group fitness subscription with BodyPump, BodyCombat, RPM, and yoga workouts streaming to your home.",
    "pricing": "$14.99/month or $119/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "sweat",
    "name": "Sweat",
    "category": "lifestyle",
    "description": "Sweat is an Australian-founded fitness app subscription with trainer-led workout programs, meal plans, and challenges.",
    "pricing": "A$19.99/month or A$119.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "centr",
    "name": "Centr",
    "category": "lifestyle",
    "description": "Centr is an Australian fitness, nutrition, and mindfulness subscription built by Chris Hemsworth's team with workout programs and meal plans.",
    "pricing": "$19.99/month or $119.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "future",
    "name": "Future",
    "category": "lifestyle",
    "description": "Future is a US digital personal training subscription pairing you with a coach and custom workout plans through your phone and Apple Watch.",
    "pricing": "$149\u2013$199/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "yousician",
    "name": "Yousician",
    "category": "lifestyle",
    "description": "Yousician teaches guitar, piano, bass, ukulele, and singing with interactive lessons and real-time feedback on a monthly or annual subscription.",
    "pricing": "$19.99/month or $119.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "simply-piano",
    "name": "Simply Piano",
    "category": "lifestyle",
    "description": "Simply Piano by JoyTunes teaches piano with step-by-step lessons, song libraries, and real-time listening feedback.",
    "pricing": "$19.99/month or $119.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "flo-premium",
    "name": "Flo Premium",
    "category": "lifestyle",
    "description": "Flo Premium is the paid tier of the Flo period and ovulation tracker, adding detailed health insights, custom programs, and unlimited profiles.",
    "pricing": "$9.99/month or $49.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "coursera-plus",
    "name": "Coursera Plus",
    "category": "lifestyle",
    "description": "Coursera Plus is a subscription giving unlimited access to thousands of courses, professional certificates, and Specializations from top universities.",
    "pricing": "$59/month or $399/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "udemy-personal-plan",
    "name": "Udemy Personal Plan",
    "category": "lifestyle",
    "description": "Udemy Personal Plan is a subscription for access to a curated library of thousands of online courses with offline viewing.",
    "pricing": "$16.58/month (billed annually)",
    "billingCycle": "Annual"
  },
  {
    "slug": "linkedin-premium",
    "name": "LinkedIn Premium",
    "category": "lifestyle",
    "description": "LinkedIn Premium adds InMail credits, applicant insights, learning courses, and profile visibility features for job seekers and professionals.",
    "pricing": "$29.99/month (Career) to $99.99/month (Business)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "codecademy-pro",
    "name": "Codecademy Pro",
    "category": "lifestyle",
    "description": "Codecademy Pro is a coding education subscription with interactive lessons, projects, quizzes, and career paths in web development and data science.",
    "pricing": "$19.99/month or $119.88/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "datacamp",
    "name": "DataCamp",
    "category": "lifestyle",
    "description": "DataCamp is an online learning subscription for data science, analytics, Python, R, SQL, and AI skills with hands-on coding exercises.",
    "pricing": "$25/month (billed annually) to $39/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "brilliant",
    "name": "Brilliant",
    "category": "lifestyle",
    "description": "Brilliant is an interactive learning subscription for maths, science, computer science, and critical thinking with bite-sized visual lessons.",
    "pricing": "$12.99/month or $149.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "memrise-pro",
    "name": "Memrise Pro",
    "category": "lifestyle",
    "description": "Memrise Pro is a language learning subscription with AI conversation practice, native-speaker videos, and offline lessons.",
    "pricing": "$8.99/month or $59.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "busuu-premium",
    "name": "Busuu Premium",
    "category": "lifestyle",
    "description": "Busuu Premium is a language learning subscription with lessons, corrections from native speakers, and personalized study plans.",
    "pricing": "$13.99/month or $69.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "almentor",
    "name": "Almentor",
    "category": "lifestyle",
    "description": "Almentor is a leading Arabic online learning platform with courses, certificates, and career paths in business, tech, and personal development.",
    "pricing": "$9.99/month or $69.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "the-times",
    "name": "The Times",
    "category": "lifestyle",
    "description": "The Times and The Sunday Times digital subscription gives access to UK and world news, analysis, puzzles, and the Times app.",
    "pricing": "\u00a326/month or \u00a352/year (intro offers vary)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "the-guardian",
    "name": "The Guardian Membership",
    "category": "lifestyle",
    "description": "The Guardian's reader membership supports independent journalism and adds ad-free reading, the daily edition, and supporter benefits.",
    "pricing": "\u00a36/month to \u00a320/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "the-telegraph",
    "name": "The Telegraph",
    "category": "lifestyle",
    "description": "The Telegraph digital subscription provides UK news, business, sport, opinion, and puzzles with unlimited article access.",
    "pricing": "\u00a310/month or \u00a3100/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "financial-times",
    "name": "Financial Times",
    "category": "lifestyle",
    "description": "The Financial Times subscription gives global business, markets, and political news with full access to FT.com and the FT app.",
    "pricing": "$39/month or $449/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "wall-street-journal",
    "name": "The Wall Street Journal",
    "category": "lifestyle",
    "description": "The Wall Street Journal digital subscription covers business, markets, tech, and world news with WSJ apps and newsletters.",
    "pricing": "$38.99/month or $249/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "washington-post",
    "name": "The Washington Post",
    "category": "lifestyle",
    "description": "The Washington Post digital subscription provides unlimited access to US politics, world news, investigations, and opinion.",
    "pricing": "$10/month or $100/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "the-atlantic",
    "name": "The Atlantic",
    "category": "lifestyle",
    "description": "The Atlantic subscription gives unlimited access to long-form essays, politics, culture, and the full magazine archive.",
    "pricing": "$7.99/month or $59.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "ancestry",
    "name": "Ancestry",
    "category": "lifestyle",
    "description": "Ancestry is a family history subscription with access to billions of historical records, DNA matches, and family tree tools in the US, UK, and Australia.",
    "pricing": "$24.99/month or $199/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "23andme",
    "name": "23andMe",
    "category": "lifestyle",
    "description": "23andMe offers DNA testing and optional health and ancestry membership subscriptions for ongoing reports and updates.",
    "pricing": "$99/year (Total Health)",
    "billingCycle": "Annual"
  },
  {
    "slug": "goodrx-gold",
    "name": "GoodRx Gold",
    "category": "lifestyle",
    "description": "GoodRx Gold is a US prescription discount membership offering lower drug prices, telehealth visits, and lab discounts.",
    "pricing": "$9.99/month or $99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "zoe",
    "name": "ZOE",
    "category": "lifestyle",
    "description": "ZOE is a UK personalized nutrition program combining at-home blood and gut tests with an app subscription and expert support.",
    "pricing": "\u00a325/month to \u00a359/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "lose-it-premium",
    "name": "Lose It! Premium",
    "category": "lifestyle",
    "description": "Lose It! Premium is a calorie tracking subscription with barcode scanning, meal planning, and behavioral coaching.",
    "pricing": "$9.99/month or $59.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "sleep-cycle",
    "name": "Sleep Cycle",
    "category": "lifestyle",
    "description": "Sleep Cycle is a sleep tracking subscription that analyzes snoring, sleep quality, and smart alarms using your phone or wearable.",
    "pricing": "$9.99/month or $59.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "perplexity-pro",
    "name": "Perplexity Pro",
    "category": "tech",
    "description": "Perplexity Pro is an AI answer engine subscription with advanced models, unlimited searches, file uploads, and deeper research features.",
    "pricing": "$20/month or $200/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "google-ai-pro",
    "name": "Google AI Pro",
    "category": "tech",
    "description": "Google AI Pro (formerly Google One AI Premium) bundles Gemini Advanced, 2TB storage, and AI features across Gmail, Docs, and Workspace.",
    "pricing": "$19.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "microsoft-copilot-pro",
    "name": "Microsoft Copilot Pro",
    "category": "tech",
    "description": "Microsoft Copilot Pro adds priority AI access, Office app integration, and image creation for individuals using Microsoft 365.",
    "pricing": "$20/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "grammarly-premium",
    "name": "Grammarly Premium",
    "category": "tech",
    "description": "Grammarly Premium is a writing assistant subscription with advanced grammar checks, tone suggestions, plagiarism detection, and AI rewriting.",
    "pricing": "$12/month (billed annually) to $30/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "quillbot-premium",
    "name": "QuillBot Premium",
    "category": "tech",
    "description": "QuillBot Premium offers advanced paraphrasing modes, longer text limits, grammar checking, and AI writing tools.",
    "pricing": "$9.95/month or $99.95/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "elevenlabs",
    "name": "ElevenLabs",
    "category": "tech",
    "description": "ElevenLabs is an AI voice generation subscription for text-to-speech, voice cloning, dubbing, and audiobook narration.",
    "pricing": "$5/month (Starter) to $22/month (Creator)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "capcut-pro",
    "name": "CapCut Pro",
    "category": "tech",
    "description": "CapCut Pro unlocks premium video effects, cloud storage, and advanced editing tools for social media creators.",
    "pricing": "$9.99/month or $89.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "epidemic-sound",
    "name": "Epidemic Sound",
    "category": "tech",
    "description": "Epidemic Sound is a royalty-free music and sound effects subscription for YouTube, podcast, and social media creators.",
    "pricing": "$11.99/month (creator) to $14.99/month (pro)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "envato-elements",
    "name": "Envato Elements",
    "category": "tech",
    "description": "Envato Elements is an unlimited subscription for stock photos, videos, music, templates, graphics, and fonts for creative projects.",
    "pricing": "$16.50/month or $198/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "shutterstock",
    "name": "Shutterstock",
    "category": "tech",
    "description": "Shutterstock is a stock photo, video, and music subscription with monthly download plans for businesses and creators.",
    "pricing": "$29/month (10 images) to $199/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "framer",
    "name": "Framer",
    "category": "tech",
    "description": "Framer is a no-code website builder subscription with hosting, CMS, analytics, and AI site generation for designers and startups.",
    "pricing": "$5/month (Basic) to $20/month (Pro)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "carrd-pro",
    "name": "Carrd Pro",
    "category": "tech",
    "description": "Carrd Pro unlocks custom domains, forms, and widgets for simple one-page websites built with Carrd.",
    "pricing": "$19/year (Pro Standard) to $49/year (Pro Plus)",
    "billingCycle": "Annual"
  },
  {
    "slug": "wix-premium",
    "name": "Wix Premium",
    "category": "tech",
    "description": "Wix Premium plans add a custom domain, ad-free hosting, online storage, and business tools to Wix websites.",
    "pricing": "$17/month (Light) to $159/month (Business Elite)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "shopify",
    "name": "Shopify",
    "category": "tech",
    "description": "Shopify is an e-commerce platform subscription with storefronts, payments, inventory, and marketing tools for online businesses in the US, UK, Australia, and Africa.",
    "pricing": "$39/month (Basic) to $399/month (Advanced)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "zoho-one",
    "name": "Zoho One",
    "category": "tech",
    "description": "Zoho One is an all-in-one business software suite bundling CRM, email, accounting, HR, and productivity apps for one price per employee.",
    "pricing": "$37/employee/month (flexible) or $45/employee/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "salesforce",
    "name": "Salesforce",
    "category": "tech",
    "description": "Salesforce is a leading cloud CRM subscription for sales, service, marketing, and analytics used by businesses worldwide.",
    "pricing": "$25/user/month (Starter) to $165/user/month (Enterprise)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "klaviyo",
    "name": "Klaviyo",
    "category": "tech",
    "description": "Klaviyo is an email and SMS marketing platform for e-commerce brands with automation and customer data tools.",
    "pricing": "$20/month to $45/month+ (scales with contacts)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "activecampaign",
    "name": "ActiveCampaign",
    "category": "tech",
    "description": "ActiveCampaign is an email marketing and automation platform for small businesses with CRM, landing pages, and segmentation.",
    "pricing": "$29/month (Starter) to $149/month (Pro)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "buffer",
    "name": "Buffer",
    "category": "tech",
    "description": "Buffer is a social media management subscription for scheduling posts, analyzing engagement, and managing multiple channels.",
    "pricing": "$6/channel/month (Essentials) to $12/channel/month (Team)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "hootsuite",
    "name": "Hootsuite",
    "category": "tech",
    "description": "Hootsuite is a social media management platform for scheduling, monitoring, analytics, and team collaboration across major networks.",
    "pricing": "$99/month (Standard) to $249/month (Team)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "zapier",
    "name": "Zapier",
    "category": "tech",
    "description": "Zapier connects thousands of apps with no-code automations, with paid plans for more tasks, premium apps, and team features.",
    "pricing": "$19.99/month (Starter) to $103.50/month (Team)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "make",
    "name": "Make",
    "category": "tech",
    "description": "Make (formerly Integromat) is a visual automation platform for connecting apps and building multi-step workflows.",
    "pricing": "$9/month (Core) to $29/month (Pro)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "airtable",
    "name": "Airtable",
    "category": "tech",
    "description": "Airtable is a flexible database and workflow app with views, forms, automations, and AI features on paid team plans.",
    "pricing": "$20/seat/month (Team) to $45/seat/month (Business)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "clickup",
    "name": "ClickUp",
    "category": "tech",
    "description": "ClickUp is a project management and productivity platform with tasks, docs, goals, chat, and dashboards on free and paid plans.",
    "pricing": "$7/user/month (Unlimited) to $12/user/month (Business)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "trello",
    "name": "Trello",
    "category": "tech",
    "description": "Trello is a visual kanban project management tool with paid plans adding automation, advanced checklists, and views.",
    "pricing": "$5/user/month (Standard) to $10/user/month (Premium)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "evernote",
    "name": "Evernote Premium",
    "category": "tech",
    "description": "Evernote Premium adds larger uploads, offline access, advanced search, and AI features to Evernote note-taking.",
    "pricing": "$10.83/month (billed annually) or $14.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "todoist-pro",
    "name": "Todoist Pro",
    "category": "tech",
    "description": "Todoist Pro is a task management subscription with reminders, duration estimates, filters, and calendar layouts.",
    "pricing": "$4/month (billed annually) or $5/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "obsidian-sync",
    "name": "Obsidian Sync",
    "category": "tech",
    "description": "Obsidian Sync keeps your notes encrypted and synchronized across devices, with version history and shared vaults.",
    "pricing": "$4/month (billed annually) or $10/month for Plus",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "lastpass-premium",
    "name": "LastPass Premium",
    "category": "tech",
    "description": "LastPass Premium is a password manager subscription with unlimited device sync, encrypted file storage, and dark web monitoring.",
    "pricing": "$3/month (billed annually) to $4/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "keeper-security",
    "name": "Keeper Security",
    "category": "tech",
    "description": "Keeper Security is a password management and encrypted storage subscription for individuals and families.",
    "pricing": "$2.49/month (billed annually) to $4.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "norton-360",
    "name": "Norton 360",
    "category": "tech",
    "description": "Norton 360 is an antivirus and identity protection suite with VPN, cloud backup, and dark web monitoring on annual plans.",
    "pricing": "$19.99/year to $99.99/year (first year, renews higher)",
    "billingCycle": "Annual"
  },
  {
    "slug": "mcafee-total-protection",
    "name": "McAfee Total Protection",
    "category": "tech",
    "description": "McAfee Total Protection bundles antivirus, VPN, password manager, and identity monitoring across devices.",
    "pricing": "$29.99/year to $89.99/year (first year)",
    "billingCycle": "Annual"
  },
  {
    "slug": "surfshark-vpn",
    "name": "Surfshark VPN",
    "category": "tech",
    "description": "Surfshark is a VPN subscription with unlimited devices, ad blocking, and multi-hop security across regions.",
    "pricing": "$2.49/month (billed 24 months) to $15.45/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "proton-vpn-plus",
    "name": "Proton VPN Plus",
    "category": "tech",
    "description": "Proton VPN Plus is a privacy-focused VPN subscription with high-speed servers, streaming support, and NetShield blocking.",
    "pricing": "$4.99/month (billed annually) to $12.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "fastmail",
    "name": "Fastmail",
    "category": "tech",
    "description": "Fastmail is an independent, privacy-focused email hosting service with custom domains, calendars, and masked email.",
    "pricing": "$5/month (billed annually) to $14/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "mullvad-vpn",
    "name": "Mullvad VPN",
    "category": "tech",
    "description": "Mullvad VPN is a privacy-first VPN with fixed monthly pricing, no account email required, and anonymous account numbers.",
    "pricing": "\u20ac5/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "mega-pro",
    "name": "MEGA Pro",
    "category": "tech",
    "description": "MEGA Pro is encrypted cloud storage with secure transfer links, generous storage tiers, and end-to-end encryption.",
    "pricing": "\u20ac9.99/month (Pro I) to \u20ac19.99/month (Pro II)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "sync-com",
    "name": "Sync.com",
    "category": "tech",
    "description": "Sync.com is an end-to-end encrypted cloud storage and file sharing service with personal and business plans.",
    "pricing": "$5/month (billed annually) to $15/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "idrive",
    "name": "IDrive",
    "category": "tech",
    "description": "IDrive is a cloud backup subscription that backs up multiple computers, phones, and servers with versioning and encryption.",
    "pricing": "$2.95/year (5GB free) or $79.50/year (5TB)",
    "billingCycle": "Annual"
  },
  {
    "slug": "bitdefender-premium",
    "name": "Bitdefender Premium Security",
    "category": "tech",
    "description": "Bitdefender Premium Security bundles antivirus, unlimited VPN, password manager, and priority support for families.",
    "pricing": "$59.99/year to $99.99/year (first year)",
    "billingCycle": "Annual"
  },
  {
    "slug": "eset-home-security",
    "name": "ESET Home Security",
    "category": "tech",
    "description": "ESET Home Security provides antivirus, phishing protection, and privacy tools for households on annual subscriptions.",
    "pricing": "$49.99/year to $89.99/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "vercel-pro",
    "name": "Vercel Pro",
    "category": "tech",
    "description": "Vercel Pro is a hosting platform subscription for frontend developers with team collaboration, analytics, and faster builds.",
    "pricing": "$20/user/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "netlify-pro",
    "name": "Netlify Pro",
    "category": "tech",
    "description": "Netlify Pro adds team roles, more build minutes, analytics, and priority support for Jamstack websites on Netlify.",
    "pricing": "$19/user/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "cloudflare-pro",
    "name": "Cloudflare Pro",
    "category": "tech",
    "description": "Cloudflare Pro adds advanced WAF rules, image optimization, and faster support to Cloudflare website protection.",
    "pricing": "$20/month per domain",
    "billingCycle": "Monthly"
  },
  {
    "slug": "supabase-pro",
    "name": "Supabase Pro",
    "category": "tech",
    "description": "Supabase Pro is a managed Postgres and backend subscription with daily backups, more storage, and team access.",
    "pricing": "$25/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "github-pro",
    "name": "GitHub Pro",
    "category": "tech",
    "description": "GitHub Pro adds unlimited private repositories, advanced code review tools, and higher Actions minutes for individual developers.",
    "pricing": "$4/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "jetbrains-all-products",
    "name": "JetBrains All Products Pack",
    "category": "tech",
    "description": "The JetBrains All Products Pack gives developers access to IntelliJ IDEA, PyCharm, WebStorm, and all other JetBrains IDEs and tools.",
    "pricing": "$29.90/month (billed annually) or $249/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "loom-business",
    "name": "Loom Business",
    "category": "tech",
    "description": "Loom Business is a video messaging subscription with longer recordings, viewer analytics, and team workflows.",
    "pricing": "$12.50/month (billed annually) or $15/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "calendly-premium",
    "name": "Calendly Premium",
    "category": "tech",
    "description": "Calendly Premium is a scheduling subscription with unlimited event types, workflows, reminders, and integrations.",
    "pricing": "$10/month (billed annually) to $16/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "typeform",
    "name": "Typeform",
    "category": "tech",
    "description": "Typeform is an online form and survey builder with logic, payment collection, and integrations on paid plans.",
    "pricing": "$25/month (Basic) to $58/month (Growth)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "surveymonkey",
    "name": "SurveyMonkey",
    "category": "tech",
    "description": "SurveyMonkey is a survey platform for feedback and market research with paid plans adding logic, exports, and team features.",
    "pricing": "$25/month (Standard) to $99/month (Advantage)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "docusign",
    "name": "DocuSign",
    "category": "tech",
    "description": "DocuSign is an electronic signature subscription for sending, signing, and managing contracts and agreements.",
    "pricing": "$15/month (Personal) to $45/user/month (Business Pro)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "gusto",
    "name": "Gusto",
    "category": "tech",
    "description": "Gusto is a US payroll and HR platform with monthly fees per employee, plus benefits and hiring tools.",
    "pricing": "$49/month base + $6/employee/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "zendesk",
    "name": "Zendesk",
    "category": "tech",
    "description": "Zendesk is a customer service and helpdesk platform with ticketing, chat, and AI agents on per-agent monthly plans.",
    "pricing": "$55/agent/month (Suite Team) to $169/agent/month (Enterprise)",
    "billingCycle": "Monthly & Annual"
  }
];

export const extraSubscriptions: SubscriptionEntry[] = extras.map(make);
