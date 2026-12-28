import { make, type ExtraInput } from "./extra-subscriptions";

const remaining: ExtraInput[] = [
  {
    "slug": "crave",
    "name": "Crave",
    "category": "entertainment",
    "description": "Crave is a Canadian streaming service with HBO, Showtime, Hollywood films, and Crave originals on monthly plans.",
    "pricing": "C$9.99/month to C$22.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "criterion-channel",
    "name": "The Criterion Channel",
    "category": "entertainment",
    "description": "The Criterion Channel is a streaming service for classic and arthouse cinema with curated collections, commentaries, and restored films.",
    "pricing": "$10.99/month or $99.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "plex-pass",
    "name": "Plex Pass",
    "category": "entertainment",
    "description": "Plex Pass is a premium subscription for the Plex media server with live TV, DVR, mobile sync, and streaming features.",
    "pricing": "$4.99/month or $39.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "rakuten-viki",
    "name": "Rakuten Viki",
    "category": "entertainment",
    "description": "Rakuten Viki is a streaming service for Asian dramas, films, and variety shows with fan subtitles in many languages.",
    "pricing": "$9.99/month or $99.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "kocowa",
    "name": "Kocowa",
    "category": "entertainment",
    "description": "Kocowa is a Korean TV streaming service with K-dramas, variety shows, and K-pop content from Korea's top broadcasters.",
    "pricing": "$6.99/month or $69.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "gaia",
    "name": "Gaia",
    "category": "entertainment",
    "description": "Gaia is a streaming subscription for yoga, meditation, and personal transformation documentaries and classes.",
    "pricing": "$11.99/month or $99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "magellantv",
    "name": "MagellanTV",
    "category": "entertainment",
    "description": "MagellanTV is a documentary streaming service with history, science, true crime, and nature series.",
    "pricing": "$4.99/month or $39.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "wondrium",
    "name": "Wondrium",
    "category": "lifestyle",
    "description": "Wondrium (The Great Courses) is a learning subscription with thousands of university-level video lectures and documentaries.",
    "pricing": "$20/month or $150/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "kobo-plus",
    "name": "Kobo Plus",
    "category": "lifestyle",
    "description": "Kobo Plus is an ebook and audiobook subscription for Kobo readers with unlimited reading and listening.",
    "pricing": "$7.99/month to $9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "amazon-kids-plus",
    "name": "Amazon Kids+",
    "category": "entertainment",
    "description": "Amazon Kids+ is a subscription for kid-friendly books, movies, TV shows, games, and educational content on Fire devices and apps.",
    "pricing": "$4.99/month (Prime) to $7.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "the-athletic",
    "name": "The Athletic",
    "category": "lifestyle",
    "description": "The Athletic is a sports journalism subscription with in-depth coverage of major leagues and teams in the US, UK, and Australia.",
    "pricing": "$7.99/month or $71.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "forbes",
    "name": "Forbes",
    "category": "lifestyle",
    "description": "Forbes digital membership gives unlimited access to business, investing, and leadership journalism and premium newsletters.",
    "pricing": "$6.99/month to $59.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "fortune",
    "name": "Fortune",
    "category": "lifestyle",
    "description": "Fortune digital subscription provides business, finance, and leadership news plus access to Fortune Connect and newsletters.",
    "pricing": "$11.99/month to $99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "business-insider",
    "name": "Business Insider",
    "category": "lifestyle",
    "description": "Business Insider subscription provides premium business, tech, and finance news with ad-free reading and exclusive reports.",
    "pricing": "$10/month to $99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "the-independent",
    "name": "The Independent",
    "category": "lifestyle",
    "description": "The Independent digital subscription offers unlimited UK and world news, opinion, and ad-free reading.",
    "pricing": "\u00a35.99/month to \u00a369/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "irish-times",
    "name": "The Irish Times",
    "category": "lifestyle",
    "description": "The Irish Times digital subscription gives unlimited Irish and international news, opinion, and archive access.",
    "pricing": "\u20ac12/month to \u20ac120/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "japan-times",
    "name": "The Japan Times",
    "category": "lifestyle",
    "description": "The Japan Times digital subscription provides English-language Japanese and Asian news, analysis, and business coverage.",
    "pricing": "\u00a51,500/month to \u00a515,000/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "times-of-india",
    "name": "The Times of India+",
    "category": "lifestyle",
    "description": "Times of India+ is the premium digital subscription to India's largest English newspaper with ad-free reading and exclusive stories.",
    "pricing": "\u20b999/month to \u20b9799/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "jasper-ai",
    "name": "Jasper",
    "category": "tech",
    "description": "Jasper is an AI content and marketing platform subscription with brand voice tools, templates, and team workflows.",
    "pricing": "$39/month (Creator) to $99/month (Pro)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "heygen",
    "name": "HeyGen",
    "category": "tech",
    "description": "HeyGen is an AI video avatar and translation platform with realistic avatars, voice cloning, and video localization.",
    "pricing": "$24/month (Creator) to $72/month (Team)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "windsurf-pro",
    "name": "Windsurf Pro",
    "category": "tech",
    "description": "Windsurf Pro is an AI coding editor subscription with advanced agent capabilities and higher usage limits.",
    "pricing": "$15/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "lovable-pro",
    "name": "Lovable Pro",
    "category": "tech",
    "description": "Lovable Pro is an AI app builder subscription with more credits, custom domains, and GitHub export for generated apps.",
    "pricing": "$25/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "fireflies-ai",
    "name": "Fireflies.ai",
    "category": "tech",
    "description": "Fireflies.ai is an AI meeting notetaker subscription with transcription, search, and CRM integrations.",
    "pricing": "$18/user/month (Pro) to $29/user/month (Business)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "atlassian-cloud",
    "name": "Atlassian Cloud",
    "category": "tech",
    "description": "Atlassian Cloud includes Jira, Confluence, and Bitbucket subscriptions for software teams, with per-user monthly pricing.",
    "pricing": "$7.53/user/month (Standard) to $15.17/user/month (Premium)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "miro",
    "name": "Miro",
    "category": "tech",
    "description": "Miro is a visual collaboration whiteboard subscription with templates, workshops, and integrations for remote teams.",
    "pricing": "$8/user/month (Starter) to $16/user/month (Business)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "proton-mail-plus",
    "name": "Proton Mail Plus",
    "category": "tech",
    "description": "Proton Mail Plus is an encrypted email subscription with custom domains, more storage, and extra addresses.",
    "pricing": "$3.99/month (billed annually) to $4.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "cyberghost-vpn",
    "name": "CyberGhost VPN",
    "category": "tech",
    "description": "CyberGhost VPN is a VPN subscription with streaming-optimized servers, no-logs policies, and multi-device protection.",
    "pricing": "$2.19/month (billed 28 months) to $12.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "private-internet-access",
    "name": "Private Internet Access",
    "category": "tech",
    "description": "Private Internet Access is a VPN subscription with a large server network, split tunneling, and no-logs policy.",
    "pricing": "$2.03/month (billed 28 months) to $11.95/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "malwarebytes-premium",
    "name": "Malwarebytes Premium",
    "category": "tech",
    "description": "Malwarebytes Premium is an anti-malware and ransomware protection subscription for personal devices.",
    "pricing": "$4.17/month (billed annually) to $8.33/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "avast-one",
    "name": "Avast One",
    "category": "tech",
    "description": "Avast One is a cybersecurity suite with antivirus, VPN, and identity protection on annual plans.",
    "pricing": "$25.99/year to $59.99/year (first year)",
    "billingCycle": "Annual"
  },
  {
    "slug": "carbonite",
    "name": "Carbonite",
    "category": "tech",
    "description": "Carbonite is a cloud backup subscription for computers and external drives with unlimited or metered backup plans.",
    "pricing": "$71.99/year to $119.99/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "dropbox-sign",
    "name": "Dropbox Sign",
    "category": "tech",
    "description": "Dropbox Sign (formerly HelloSign) is an electronic signature subscription for sending, signing, and storing documents.",
    "pricing": "$15/month (Essentials) to $25/user/month (Standard)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "freshdesk",
    "name": "Freshdesk",
    "category": "tech",
    "description": "Freshdesk is a customer support helpdesk subscription with ticketing, automation, and AI features on per-agent plans.",
    "pricing": "$15/agent/month (Growth) to $49/agent/month (Pro)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "bigcommerce",
    "name": "BigCommerce",
    "category": "tech",
    "description": "BigCommerce is an e-commerce platform subscription for online stores with hosting, payments, and multi-channel selling.",
    "pricing": "$39/month (Standard) to $105/month (Plus)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "gitlab-premium",
    "name": "GitLab Premium",
    "category": "tech",
    "description": "GitLab Premium is a DevOps platform subscription adding faster code review, security scanning, and portfolio management.",
    "pricing": "$29/user/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "sketch",
    "name": "Sketch",
    "category": "tech",
    "description": "Sketch is a macOS interface design app with a subscription including cloud collaboration, prototyping, and developer handoff.",
    "pricing": "$12/month (billed annually) or $15/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "jotform",
    "name": "Jotform",
    "category": "tech",
    "description": "Jotform is an online form builder subscription with payments, automation, and integrations on tiered paid plans.",
    "pricing": "$34/month (Bronze) to $99/month (Silver)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "sprout-social",
    "name": "Sprout Social",
    "category": "tech",
    "description": "Sprout Social is a social media management subscription with publishing, analytics, listening, and team collaboration.",
    "pricing": "$199/user/month (Standard) to $399/user/month (Advanced)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "wasabi-cloud-storage",
    "name": "Wasabi Cloud Storage",
    "category": "tech",
    "description": "Wasabi is a hot cloud storage service for backups and archives with pay-as-you-go storage pricing.",
    "pricing": "$6.99/TB/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "vimeo-premium",
    "name": "Vimeo Premium",
    "category": "tech",
    "description": "Vimeo Premium is a video hosting subscription with custom players, analytics, live streaming, and team collaboration.",
    "pricing": "$20/month (Starter) to $75/month (Advanced)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "webex",
    "name": "Cisco Webex",
    "category": "communication",
    "description": "Cisco Webex is an enterprise video conferencing and calling platform with paid plans for meetings, webinars, and teams.",
    "pricing": "$16/user/month (Meet) to $26/user/month (Suite)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "goto-meeting",
    "name": "GoTo Meeting",
    "category": "communication",
    "description": "GoTo Meeting is a video conferencing subscription for small businesses with screen sharing, recording, and dial-in.",
    "pricing": "$14/user/month to $20/user/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "seeking-alpha-premium",
    "name": "Seeking Alpha Premium",
    "category": "financial",
    "description": "Seeking Alpha Premium is an investing research subscription with ratings, quant scores, and exclusive analysis.",
    "pricing": "$29.99/month or $239/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "motley-fool-stock-advisor",
    "name": "Motley Fool Stock Advisor",
    "category": "financial",
    "description": "Motley Fool Stock Advisor is a stock picking newsletter subscription with two monthly recommendations and model portfolios.",
    "pricing": "$19/month (intro) to $199/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "morningstar-investor",
    "name": "Morningstar Investor",
    "category": "financial",
    "description": "Morningstar Investor is a research subscription with independent fund and stock analysis and portfolio tools.",
    "pricing": "$34.95/month or $249/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "stash",
    "name": "Stash",
    "category": "financial",
    "description": "Stash is a US investing and banking app subscription with guided portfolios, stock investing, and financial education.",
    "pricing": "$3/month (Starter) to $12/month (Premium)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "myfico",
    "name": "myFICO",
    "category": "financial",
    "description": "myFICO is a US credit monitoring subscription with FICO scores from all three bureaus and identity protection options.",
    "pricing": "$19.95/month to $39.95/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "taxact",
    "name": "TaxAct",
    "category": "financial",
    "description": "TaxAct is US tax preparation software with online filing options and audit support.",
    "pricing": "$24.95 to $64.95 per tax year",
    "billingCycle": "Annual"
  },
  {
    "slug": "taxslayer",
    "name": "TaxSlayer",
    "category": "financial",
    "description": "TaxSlayer is US tax filing software with online and professional options for simple to complex returns.",
    "pricing": "$19.95 to $64.95 per tax year",
    "billingCycle": "Annual"
  },
  {
    "slug": "aura",
    "name": "Aura",
    "category": "financial",
    "description": "Aura is a digital security and identity protection subscription with credit monitoring, password manager, and VPN.",
    "pricing": "$12/month (Individual) to $60/month (Family)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "twitch-turbo",
    "name": "Twitch Turbo",
    "category": "gaming",
    "description": "Twitch Turbo is a subscription that removes ads from Twitch and adds custom chat colors, emotes, and extended broadcast storage.",
    "pricing": "$11.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "eso-plus",
    "name": "ESO Plus",
    "category": "gaming",
    "description": "ESO Plus is The Elder Scrolls Online membership with a crafting bag, monthly crowns, and access to DLC.",
    "pricing": "$14.99/month or $119.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "fallout-1st",
    "name": "Fallout 1st",
    "category": "gaming",
    "description": "Fallout 1st is a Fallout 76 membership with private worlds, scrap boxes, monthly Atoms, and survival tent access.",
    "pricing": "$12.99/month or $99.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "pokemon-home-premium",
    "name": "Pok\u00e9mon HOME Premium",
    "category": "gaming",
    "description": "Pok\u00e9mon HOME Premium is a subscription that expands cloud storage for Pok\u00e9mon and enables Bank transfers.",
    "pricing": "$2.99/month or $15.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "brawl-stars-brawl-pass",
    "name": "Brawl Stars Brawl Pass",
    "category": "gaming",
    "description": "Brawl Pass is the monthly progression subscription in Brawl Stars with rewards, skins, and extra progression.",
    "pricing": "$9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "clash-royale-pass-royale",
    "name": "Clash Royale Pass Royale",
    "category": "gaming",
    "description": "Pass Royale is Clash Royale's monthly season pass with rewards, chests, and exclusive cosmetics.",
    "pricing": "$4.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "garmin-connect-plus",
    "name": "Garmin Connect+",
    "category": "lifestyle",
    "description": "Garmin Connect+ is Garmin's premium fitness subscription with personalized insights, AI coaching, and advanced training features.",
    "pricing": "$6.99/month or $69.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "zwift",
    "name": "Zwift",
    "category": "lifestyle",
    "description": "Zwift is an indoor cycling and running subscription with virtual worlds, workouts, and multiplayer rides.",
    "pricing": "$19.99/month or $199.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "grindr-xtra",
    "name": "Grindr XTRA",
    "category": "lifestyle",
    "description": "Grindr XTRA is a premium dating app subscription with unlimited blocks, more favorites, and an ad-free experience.",
    "pricing": "$11.99/month to $39.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "grubhub-plus",
    "name": "Grubhub+",
    "category": "lifestyle",
    "description": "Grubhub+ is a US food delivery membership with $0 delivery fees on eligible orders and member-only discounts.",
    "pricing": "$9.99/month or $99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "glovo-prime",
    "name": "Glovo Prime",
    "category": "lifestyle",
    "description": "Glovo Prime is a delivery membership across Europe, Latin America, and Africa with free delivery and exclusive discounts.",
    "pricing": "\u20ac3.99/month to \u20ac9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "wolt-plus",
    "name": "Wolt+",
    "category": "lifestyle",
    "description": "Wolt+ is a food delivery membership in Europe and Japan with free delivery and reduced service fees on eligible orders.",
    "pricing": "\u20ac5.99/month to \u20ac9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "swiggy-one",
    "name": "Swiggy One",
    "category": "lifestyle",
    "description": "Swiggy One is an Indian super-app membership bundling food delivery, Instamart groceries, and Dineout discounts.",
    "pricing": "\u20b9149/month to \u20b9999/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "zomato-gold",
    "name": "Zomato Gold",
    "category": "lifestyle",
    "description": "Zomato Gold is an Indian dining and delivery membership with discounts on food delivery, dining out, and Zomato services.",
    "pricing": "\u20b9149/quarter to \u20b9599/year",
    "billingCycle": "Quarterly & Annual"
  },
  {
    "slug": "zepto-pass",
    "name": "Zepto Pass",
    "category": "lifestyle",
    "description": "Zepto Pass is an Indian quick-commerce membership with free delivery, discounts, and exclusive prices on Zepto.",
    "pricing": "\u20b999/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "bigbasket-bbstar",
    "name": "BigBasket bbStar",
    "category": "lifestyle",
    "description": "BigBasket bbStar is an Indian grocery membership with free delivery, cashback, and exclusive savings on BigBasket.",
    "pricing": "\u20b9299/quarter to \u20b9999/year",
    "billingCycle": "Quarterly & Annual"
  },
  {
    "slug": "flipkart-plus",
    "name": "Flipkart Plus",
    "category": "lifestyle",
    "description": "Flipkart Plus is an Indian shopping membership with free delivery, coins, and early access to sales.",
    "pricing": "Free with coins or \u20b9199/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "cronometer-gold",
    "name": "Cronometer Gold",
    "category": "lifestyle",
    "description": "Cronometer Gold is a nutrition tracking subscription with detailed micronutrient analysis, custom targets, and no ads.",
    "pricing": "$59.99/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "cerebral",
    "name": "Cerebral",
    "category": "lifestyle",
    "description": "Cerebral is a US online mental health subscription with therapy, medication management, and coaching plans.",
    "pricing": "$99/month to $510/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "ro-body",
    "name": "Ro Body",
    "category": "lifestyle",
    "description": "Ro Body is a US weight management telehealth subscription with GLP-1 medications and ongoing coaching.",
    "pricing": "$99/month to $299/month (plus medication)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "ring-protect",
    "name": "Ring Protect Plan",
    "category": "tech",
    "description": "Ring Protect is a monthly or annual subscription for Ring video doorbells and cameras with video recording, alerts, and cloud storage.",
    "pricing": "$4.99/month to $19.99/month per location",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "nest-aware",
    "name": "Google Nest Aware",
    "category": "tech",
    "description": "Nest Aware is a Google Nest camera subscription with event recording, familiar face detection, and cloud storage.",
    "pricing": "$8/month to $24/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "arlo-secure",
    "name": "Arlo Secure",
    "category": "tech",
    "description": "Arlo Secure is a subscription for Arlo security cameras adding cloud recording, smart alerts, and emergency response.",
    "pricing": "$7.99/month to $24.99/month per location",
    "billingCycle": "Monthly"
  },
  {
    "slug": "aaa-membership",
    "name": "AAA Membership",
    "category": "lifestyle",
    "description": "AAA is a US and Canada roadside assistance and travel membership with towing, battery service, and discounts.",
    "pricing": "$65/year (Classic) to $125/year (Plus)",
    "billingCycle": "Annual"
  },
  {
    "slug": "rac-breakdown-cover",
    "name": "RAC Breakdown Cover",
    "category": "lifestyle",
    "description": "RAC Breakdown Cover is a UK roadside assistance subscription with nationwide recovery, home start, and onward travel.",
    "pricing": "\u00a310/month to \u00a330/month",
    "billingCycle": "Monthly & Annual"
  }
];

export const globalRemainingSubscriptions = remaining.map(make);
