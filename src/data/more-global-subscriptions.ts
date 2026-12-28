import { make, type ExtraInput } from "./extra-subscriptions";

const moreGlobalExtras: ExtraInput[] = [
  {
    "slug": "mgm-plus",
    "name": "MGM+",
    "category": "entertainment",
    "description": "MGM+ is a US premium streaming service with MGM films and series like Godfather of Harlem, Outlander, and classic movies.",
    "pricing": "$7.99/month or $69.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "skyshowtime",
    "name": "SkyShowtime",
    "category": "entertainment",
    "description": "SkyShowtime is a European streaming service bundling Peacock, Showtime, Paramount, and Sky content across 20+ markets.",
    "pricing": "\u20ac5.99/month or \u20ac59.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "rakuten-tv",
    "name": "Rakuten TV",
    "category": "entertainment",
    "description": "Rakuten TV is a European streaming and on-demand movie service with free ad-supported channels and paid rentals or subscriptions.",
    "pricing": "\u20ac4.99/month to \u20ac9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "hidive",
    "name": "HIDIVE",
    "category": "entertainment",
    "description": "HIDIVE is an anime streaming subscription with simulcasts, dubs, and a curated classic anime library in the US, UK, Australia, and more.",
    "pricing": "$4.99/month or $47.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "pbs-passport",
    "name": "PBS Passport",
    "category": "entertainment",
    "description": "PBS Passport is a member benefit for US PBS stations giving extended access to Masterpiece, NOVA, and PBS archives via the PBS app.",
    "pricing": "$60/year (station-dependent)",
    "billingCycle": "Annual"
  },
  {
    "slug": "mhz-choice",
    "name": "MHz Choice",
    "category": "entertainment",
    "description": "MHz Choice is a US streaming service for European TV dramas and mysteries from France, Germany, Italy, and Scandinavia.",
    "pricing": "$7.99/month or $79.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "tennis-tv",
    "name": "Tennis TV",
    "category": "entertainment",
    "description": "Tennis TV is the official ATP Tour streaming service with live matches, highlights, and full match replays worldwide.",
    "pricing": "$14.99/month or $119.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "motogp-videopass",
    "name": "MotoGP VideoPass",
    "category": "entertainment",
    "description": "MotoGP VideoPass streams every MotoGP, Moto2, and Moto3 session live with onboard cameras, timing, and archive races.",
    "pricing": "\u20ac19.99/month or \u20ac199.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "willow-tv",
    "name": "Willow TV",
    "category": "entertainment",
    "description": "Willow TV is a cricket streaming service for fans in the US, Canada, and UK with live international matches and highlights.",
    "pricing": "$9.99/month or $59.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "neon-nz",
    "name": "Neon",
    "category": "entertainment",
    "description": "Neon is a New Zealand streaming service with movies, TV series, and HBO content on monthly plans.",
    "pricing": "NZ$17.99/month to NZ$24.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "sky-sport-now",
    "name": "Sky Sport Now",
    "category": "entertainment",
    "description": "Sky Sport Now is New Zealand's sports streaming service with live Super Rugby, cricket, netball, and international sport.",
    "pricing": "NZ$29.99/month to NZ$44.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "new-yorker",
    "name": "The New Yorker",
    "category": "lifestyle",
    "description": "The New Yorker digital subscription gives unlimited access to essays, reporting, fiction, cartoons, and the full archive.",
    "pricing": "$11.99/month or $119.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "la-times",
    "name": "Los Angeles Times",
    "category": "lifestyle",
    "description": "The Los Angeles Times subscription provides unlimited California and world news, investigations, and the LA Times app.",
    "pricing": "$10/month to $98/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "boston-globe",
    "name": "The Boston Globe",
    "category": "lifestyle",
    "description": "The Boston Globe digital subscription covers Massachusetts, New England, and national news with unlimited articles and apps.",
    "pricing": "$10/month to $100/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "globe-and-mail",
    "name": "The Globe and Mail",
    "category": "lifestyle",
    "description": "The Globe and Mail is a Canadian national newspaper subscription with unlimited business, politics, and world news.",
    "pricing": "C$12/month to C$100/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "toronto-star",
    "name": "Toronto Star",
    "category": "lifestyle",
    "description": "The Toronto Star digital subscription gives unlimited Canadian and Toronto news, commentary, and the Star app.",
    "pricing": "C$12/month to C$99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "sydney-morning-herald",
    "name": "The Sydney Morning Herald",
    "category": "lifestyle",
    "description": "The Sydney Morning Herald digital subscription covers Australian and world news, business, sport, and lifestyle.",
    "pricing": "A$15/month to A$52/quarter",
    "billingCycle": "Monthly & Quarterly"
  },
  {
    "slug": "australian-financial-review",
    "name": "Australian Financial Review",
    "category": "lifestyle",
    "description": "The Australian Financial Review subscription provides business, markets, and political news for Australian professionals.",
    "pricing": "A$29/month to A$299/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "the-hindu",
    "name": "The Hindu",
    "category": "lifestyle",
    "description": "The Hindu digital subscription gives unlimited access to Indian national and international news and the e-paper.",
    "pricing": "\u20b9149/month to \u20b91,199/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "south-china-morning-post",
    "name": "South China Morning Post",
    "category": "lifestyle",
    "description": "South China Morning Post digital subscription covers China, Asia, business, and geopolitical news with full app access.",
    "pricing": "$18/month or $98/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "nikkei-asia",
    "name": "Nikkei Asia",
    "category": "lifestyle",
    "description": "Nikkei Asia subscription provides Asian business, markets, and technology news from Nikkei's global network.",
    "pricing": "$15/month or $120/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "straits-times",
    "name": "The Straits Times",
    "category": "lifestyle",
    "description": "The Straits Times digital subscription covers Singapore, Southeast Asia, and world news with unlimited articles and apps.",
    "pricing": "S$9.90/month to S$29.90/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "business-day",
    "name": "Business Day",
    "category": "lifestyle",
    "description": "Business Day is a South African business newspaper subscription with markets, economy, and company news.",
    "pricing": "R120/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "daily-maverick-insider",
    "name": "Daily Maverick Insider",
    "category": "lifestyle",
    "description": "Daily Maverick Insider is a South African reader membership supporting independent journalism with ad-free reading and events.",
    "pricing": "R150/month to R1,500/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "chatgpt-pro",
    "name": "ChatGPT Pro",
    "category": "tech",
    "description": "ChatGPT Pro is OpenAI's premium individual subscription with access to the most advanced models, higher limits, and priority features.",
    "pricing": "$200/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "claude-max",
    "name": "Claude Max",
    "category": "tech",
    "description": "Claude Max is Anthropic's top individual subscription with higher usage limits, priority access, and premium models for heavy users.",
    "pricing": "$100/month to $200/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "cursor-pro",
    "name": "Cursor Pro",
    "category": "tech",
    "description": "Cursor Pro is an AI code editor subscription with advanced completions, agent mode, and unlimited usage on select models.",
    "pricing": "$20/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "replit-core",
    "name": "Replit Core",
    "category": "tech",
    "description": "Replit Core is a subscription for the browser-based coding platform with faster development, AI features, and extra storage.",
    "pricing": "$25/month or $240/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "deepl-pro",
    "name": "DeepL Pro",
    "category": "tech",
    "description": "DeepL Pro is a machine translation subscription with unlimited text, document translation, and glossary customization.",
    "pricing": "$8.99/month (Starter) to $57.99/month (Advanced)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "otter-ai-pro",
    "name": "Otter.ai Pro",
    "category": "tech",
    "description": "Otter.ai Pro is an AI meeting transcription subscription with advanced search, longer recordings, and team collaboration.",
    "pricing": "$16.99/month (billed annually) to $30/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "suno-pro",
    "name": "Suno Pro",
    "category": "tech",
    "description": "Suno Pro is an AI music generation subscription with more credits, commercial use rights, and faster generation.",
    "pricing": "$10/month or $120/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "semrush",
    "name": "Semrush",
    "category": "tech",
    "description": "Semrush is an SEO and digital marketing platform with keyword research, site audits, rank tracking, and competitor analysis.",
    "pricing": "$139.95/month (Pro) to $499.95/month (Business)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "ahrefs",
    "name": "Ahrefs",
    "category": "tech",
    "description": "Ahrefs is an SEO toolset subscription with backlink analysis, keyword research, site audits, and rank tracking.",
    "pricing": "$129/month (Lite) to $449/month (Enterprise)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "surfer-seo",
    "name": "Surfer SEO",
    "category": "tech",
    "description": "Surfer SEO is a content optimization subscription with keyword research, content audits, and AI writing workflows.",
    "pricing": "$79/month (Essential) to $175/month (Scale)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "runway",
    "name": "Runway",
    "category": "tech",
    "description": "Runway is an AI video generation and editing platform subscription with text-to-video, image-to-video, and advanced creative tools.",
    "pricing": "$12/month (Standard) to $76/month (Unlimited)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "synthesia",
    "name": "Synthesia",
    "category": "tech",
    "description": "Synthesia is an AI video creation platform with avatars, voiceovers, and templates for training and marketing videos.",
    "pricing": "$29/month (Starter) to $89/month (Creator)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "descript",
    "name": "Descript",
    "category": "tech",
    "description": "Descript is an AI-powered audio and video editor with transcription, overdub voice cloning, and podcast editing tools.",
    "pricing": "$19/month (Hobbyist) to $35/month (Creator)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "artlist",
    "name": "Artlist",
    "category": "tech",
    "description": "Artlist is a royalty-free music, sound effects, and stock footage subscription for creators and businesses.",
    "pricing": "$14.99/month (Music) to $29.99/month (Max)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "coinbase-one",
    "name": "Coinbase One",
    "category": "financial",
    "description": "Coinbase One is a membership for the Coinbase crypto exchange with zero trading fees, priority support, and higher staking rewards.",
    "pricing": "$29.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "koinly",
    "name": "Koinly",
    "category": "financial",
    "description": "Koinly is a crypto tax and portfolio tracking subscription that generates tax reports for the US, UK, Australia, and other countries.",
    "pricing": "$49/year to $199/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "cointracker",
    "name": "CoinTracker",
    "category": "financial",
    "description": "CoinTracker is a crypto tax and portfolio tracking service with integrations for exchanges and wallets, used in the US, UK, and Australia.",
    "pricing": "$59/year to $199/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "sofi-plus",
    "name": "SoFi Plus",
    "category": "financial",
    "description": "SoFi Plus is a US membership for SoFi banking customers adding higher savings APY, investment perks, and rewards.",
    "pricing": "$10/month with direct deposit",
    "billingCycle": "Monthly"
  },
  {
    "slug": "n26-smart",
    "name": "N26 Smart",
    "category": "financial",
    "description": "N26 Smart is a European neobank plan with sub-accounts, spending insights, and insurance benefits.",
    "pricing": "\u20ac4.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "snoop-uk",
    "name": "Snoop",
    "category": "financial",
    "description": "Snoop is a UK money-saving app subscription that tracks bills, subscriptions, and energy costs with personalised savings tips.",
    "pricing": "\u00a34.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "emma-uk",
    "name": "Emma",
    "category": "financial",
    "description": "Emma is a UK budgeting and money management app with subscription tracking, bill detection, and savings insights.",
    "pricing": "\u00a33.99/month to \u00a39.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "hr-block",
    "name": "H&R Block",
    "category": "financial",
    "description": "H&R Block is a tax preparation service with DIY online filing and tax pro assistance in the US, Canada, and Australia.",
    "pricing": "$35 to $150+ per tax year",
    "billingCycle": "Annual"
  },
  {
    "slug": "taxfix",
    "name": "Taxfix",
    "category": "financial",
    "description": "Taxfix is a tax filing app popular in Germany and Europe with guided returns and maximum refund checks.",
    "pricing": "\u20ac39.99 per return",
    "billingCycle": "Annual"
  },
  {
    "slug": "gotv",
    "name": "GOtv",
    "category": "entertainment",
    "description": "GOtv is a lower-cost African digital terrestrial television service from MultiChoice offering sports, movies, and local channels.",
    "pricing": "from R29/month (GOtv Stream) to R299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "startimes",
    "name": "StarTimes",
    "category": "entertainment",
    "description": "StarTimes is a pay-TV and streaming service operating across Africa with local channels, sports, and affordable subscription tiers.",
    "pricing": "from US$3/month to US$15/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "ozon-premium",
    "name": "Ozon Premium",
    "category": "lifestyle",
    "description": "Ozon Premium is a Russian e-commerce membership with free delivery, exclusive prices, and Ozon Fresh benefits.",
    "pricing": "\u20bd199/month to \u20bd1,490/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "wb-club",
    "name": "WB Club",
    "category": "lifestyle",
    "description": "WB Club is a Wildberries shopping membership in Russia and CIS with free delivery, discounts, and bonus points.",
    "pricing": "\u20bd199/month to \u20bd1,490/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "yandex-360",
    "name": "Yandex 360",
    "category": "tech",
    "description": "Yandex 360 is a Russian cloud storage and productivity subscription bundling Yandex Disk, mail, and office tools.",
    "pricing": "\u20bd99/month to \u20bd299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "yandex-disk",
    "name": "Yandex Disk",
    "category": "tech",
    "description": "Yandex Disk is a cloud storage and file sharing service with paid plans for extra space, larger uploads, and family sharing.",
    "pricing": "\u20bd59/month to \u20bd299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "cloud-mail-ru",
    "name": "Cloud Mail.ru",
    "category": "tech",
    "description": "Cloud Mail.ru is a Russian cloud storage and productivity service with paid plans for storage, collaboration, and advanced security.",
    "pricing": "\u20bd149/month to \u20bd399/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "tinkoff-pro",
    "name": "Tinkoff Pro",
    "category": "financial",
    "description": "Tinkoff Pro is a Russian banking subscription with cashback, elevated savings rates, free transfers, and partner offers.",
    "pricing": "\u20bd199/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "alfa-smart",
    "name": "Alfa-Smart",
    "category": "financial",
    "description": "Alfa-Smart is an Alfa-Bank subscription in Russia bundling cashback, free transfers, insurance, and partner perks.",
    "pricing": "\u20bd199/month to \u20bd399/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "kaspersky-plus",
    "name": "Kaspersky Plus",
    "category": "tech",
    "description": "Kaspersky Plus is a cybersecurity subscription with antivirus, VPN, password manager, and data leak monitoring.",
    "pricing": "$49.99/year to $99.99/year (first year)",
    "billingCycle": "Annual"
  },
  {
    "slug": "planet-fitness-black-card",
    "name": "Planet Fitness Black Card",
    "category": "lifestyle",
    "description": "Planet Fitness Black Card is a US and Australia gym membership upgrade with access to all locations and guest passes.",
    "pricing": "$24.99/month (US) to A$19.95/month (AU)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "puregym",
    "name": "PureGym",
    "category": "lifestyle",
    "description": "PureGym is a UK gym membership with flexible monthly plans, multiple gym access, and off-peak options.",
    "pricing": "\u00a319.99/month to \u00a329.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "alo-moves",
    "name": "Alo Moves",
    "category": "lifestyle",
    "description": "Alo Moves is an on-demand yoga, pilates, and fitness subscription from Alo Yoga with classes across devices.",
    "pricing": "$14.99/month or $119.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "beachbody-on-demand",
    "name": "Beachbody On Demand",
    "category": "lifestyle",
    "description": "Beachbody On Demand is a fitness streaming subscription with P90X, Insanity, and other workout programs plus nutrition plans.",
    "pricing": "$14.99/month (billed quarterly) to $179/year",
    "billingCycle": "Quarterly & Annual"
  },
  {
    "slug": "insight-timer-premium",
    "name": "Insight Timer Premium",
    "category": "lifestyle",
    "description": "Insight Timer Premium is a meditation subscription with unlimited courses, offline listening, and advanced meditation tools.",
    "pricing": "$59.99/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "balance-app",
    "name": "Balance",
    "category": "lifestyle",
    "description": "Balance is a personalised meditation and sleep app subscription with a tailored program and expert-led guided sessions.",
    "pricing": "$9.99/month or $49.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "8fit",
    "name": "8fit",
    "category": "lifestyle",
    "description": "8fit is a fitness and meal planning subscription with custom workouts, nutrition plans, and habit coaching.",
    "pricing": "$9.99/month to $59.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "equinox-plus",
    "name": "Equinox+",
    "category": "lifestyle",
    "description": "Equinox+ is the digital subscription to Equinox's boutique fitness brands and on-demand classes.",
    "pricing": "$39.99/month",
    "billingCycle": "Monthly"
  }
];

export const moreGlobalSubscriptions = moreGlobalExtras.map(make);
