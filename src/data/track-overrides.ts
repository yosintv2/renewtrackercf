export type PlanRow = { plan: string; price: string; notes: string };

export type TrackOverride = {
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  lead?: string;
  quickAnswer?: string;
  plans?: PlanRow[];
  plansNote?: string;
  freeTrial?: string;
  priceChange?: string;
  faq?: { q: string; a: string }[];
  renewalTips?: string[];
  cancellationTips?: string[];
  sourceUrl?: string;
  verified?: string;
};

export const trackOverrides: Record<string, TrackOverride> = {
  funimation: {
    metaTitle: "Funimation Price: $7.99/mo (Shut Down) — Crunchyroll Alternative 2027",
    metaDescription:
      "Funimation is discontinued. It cost $7.99/mo or $99.99/yr before shutting down in 2024. See what happened to Funimation, where its anime catalog moved, and what to use now.",
    h1: "Funimation Price: What It Cost & What to Use Instead",
    lead: "Funimation was a leading English-dubbed anime subscription with Premium at $7.99/month and Premium Plus at $99.99/year. The service has shut down and its library moved to Crunchyroll.",
    quickAnswer:
      "Funimation is no longer available. Its last standard pricing was $7.99/month (Premium) and $99.99/year (Premium Plus). The catalog and most subscriptions moved to Crunchyroll, which starts at $7.99/month.",
    plans: [
      { plan: "Free", price: "$0", notes: "Limited ad-supported streaming with a small catalog and standard definition." },
      { plan: "Premium (legacy)", price: "$7.99/month", notes: "Ad-free streaming, HD, two simultaneous streams and full catalog access before shutdown." },
      { plan: "Premium Plus (legacy)", price: "$7.99/month or $99.99/year", notes: "Offline downloads, five simultaneous streams, annual discount." },
    ],
    plansNote: "Historic pricing — Funimation stopped selling and renewing subscriptions after moving its catalog to Crunchyroll. Prices are shown for reference only.",
    freeTrial: "Funimation no longer offers a free trial. Crunchyroll occasionally offers a free trial or discounted first month for new subscribers; check its official pricing page before signing up.",
    priceChange: "Funimation's catalog moved to Crunchyroll after Sony consolidated its anime services. If you had a legacy Funimation subscription, check your app store or card statement for any leftover billing and cancel it there.",
    faq: [
      { q: "Can I still subscribe to Funimation in 2027?", a: "No. Funimation shut down and its library now lives on Crunchyroll. New subscriptions and renewals are no longer available." },
      { q: "How much did Funimation cost?", a: "Before shutting down, Funimation Premium cost $7.99/month and Premium Plus cost $7.99/month or $99.99/year. The free tier was ad-supported." },
      { q: "Where did my Funimation watchlist go?", a: "Crunchyroll has been migrating Funimation accounts, watchlists, and supported titles. Sign in to Crunchyroll with the same email or check its migration help pages." },
    ],
    renewalTips: [
      "Funimation is closed — there is nothing left to renew. Move any saved shows to a Crunchyroll watchlist instead.",
      "Check your card or app store subscriptions for old Funimation charges, especially if you joined through Apple or Google billing.",
      "If you want offline anime downloads and multiple streams, compare Crunchyroll Premium plans before subscribing annually.",
    ],
    cancellationTips: [
      "Funimation shut down in 2024 and no longer accepts cancellations or renewals through its website.",
      "If a legacy Funimation charge still appears, cancel it in your Apple App Store or Google Play subscriptions, or contact your card issuer.",
      "For current anime streaming, manage your Crunchyroll plan under Account Settings > Subscription.",
    ],
    sourceUrl: "https://www.crunchyroll.com",
    verified: "December 2026",
  },
  deezer: {
    metaTitle: "Deezer Price 2027: $10.99/mo — Plans, Free Trial & How to Cancel",
    metaDescription:
      "Deezer costs $10.99/month for Premium or $17.99/month for Family. Compare Deezer Free, Premium, Family and Student plans, check free-trial terms, and cancel before renewal.",
    h1: "Deezer Price 2027",
    lead: "Deezer is a music streaming service with an ad-supported free tier, a $10.99/month Premium plan, and a $17.99/month Family plan for up to six people.",
    quickAnswer:
      "Deezer Premium costs $10.99/month and Deezer Family costs $17.99/month for up to six accounts. A free ad-supported tier is still available, and new subscribers are often offered a one-month Premium free trial.",
    plans: [
      { plan: "Deezer Free", price: "$0", notes: "Ad-supported music on mobile and desktop with limited skips and no offline downloads." },
      { plan: "Premium", price: "$10.99/month", notes: "Ad-free listening, offline downloads, unlimited skips, high-quality audio and Flow personalization." },
      { plan: "Family", price: "$17.99/month", notes: "Six separate Premium accounts at $3 per person, with explicit-content filtering." },
      { plan: "Student", price: "Discounted monthly rate", notes: "Eligible students can get Premium at a lower monthly price; verification is required." },
    ],
    plansNote: "Standard US list prices checked December 2026. Deezer pricing varies by country, currency, tax and promotional offers. Annual plans are available in some regions.",
    freeTrial: "Deezer usually offers new Premium subscribers a one-month free trial. Availability depends on your country and whether you have used a trial before, and the plan renews at $10.99/month unless you cancel before the trial ends.",
    priceChange: "Deezer has raised prices in several markets as it adds features and bundles. Older discounted plans can renew at the standard rate, so check your account's renewal price before your billing date.",
    faq: [
      { q: "Is Deezer free?", a: "Yes. Deezer Free is ad-supported and lets you stream music without paying, but it has ads, limited skips and no offline listening. Premium removes ads and adds downloads for $10.99/month." },
      { q: "Does Deezer have a free trial?", a: "Deezer commonly offers a one-month free trial for new Premium or Family subscribers. Check the offer shown at signup, and cancel at least 24 hours before it ends to avoid the paid renewal." },
      { q: "How many people can share Deezer Family?", a: "Deezer Family supports up to six separate accounts on one $17.99/month plan, with a separate profile and recommendations for each person." },
      { q: "Can I switch from Spotify to Deezer and keep my playlists?", a: "Yes. Deezer has a playlist transfer tool and third-party services can migrate Spotify, Apple Music or YouTube Music playlists. Expect some tracks to be missing due to licensing." },
    ],
    sourceUrl: "https://www.deezer.com/en/offers",
    verified: "December 2026",
  },
  mubi: {
    metaTitle: "MUBI Price 2027: $13.99/mo — Cost, Free Trial & Cancel Guide",
    metaDescription:
      "MUBI costs $13.99/month or $95.99/year in 2027. See MUBI subscription cost, the 7-day free trial, student discount options, how to cancel, and alternatives.",
    h1: "MUBI Price 2027",
    lead: "MUBI is a curated arthouse film streaming service with a rotating library of 30 hand-picked titles, MUBI GO cinema tickets in select cities, and plans starting at $13.99/month.",
    quickAnswer:
      "MUBI costs $13.99/month or $95.99/year in the US. Annual billing saves about $72 compared with monthly. New subscribers can usually try MUBI free for 7 days, and student pricing is available in some regions.",
    plans: [
      { plan: "Monthly", price: "$13.99/month", notes: "Cancel anytime. Full rotating film library, MUBI Notebook editorial and community features." },
      { plan: "Annual", price: "$95.99/year", notes: "About $8/month — saves around 43% versus 12 monthly payments." },
      { plan: "Student", price: "Discounted rate", notes: "Available in select countries with student verification; price varies by region." },
      { plan: "MUBI GO", price: "Included where available", notes: "One free cinema ticket each week at partner cinemas in participating cities." },
    ],
    plansNote: "US pricing checked December 2026. MUBI changes catalogue licenses regularly, so titles rotate off the platform each month; pricing varies by country and currency.",
    freeTrial: "MUBI typically offers a 7-day free trial for new subscribers. You get full access during the trial, and the plan converts to a paid monthly or annual subscription unless you cancel before the trial ends.",
    priceChange: "MUBI has moved to a higher monthly price in several markets while adding MUBI GO and editorial features. If you joined at a lower promotional rate, check your account page for the price that applies at your next renewal.",
    faq: [
      { q: "How much is MUBI per month?", a: "MUBI costs $13.99 per month in the US. An annual plan is $95.99, which works out to about $8 per month and saves roughly $72 per year." },
      { q: "Does MUBI offer a free trial?", a: "Yes, MUBI usually offers a 7-day free trial to new subscribers. Cancel through Account > Subscription before the trial ends if you do not want to be charged." },
      { q: "Can I download films on MUBI?", a: "The MUBI mobile apps let subscribers download films for offline viewing on iOS and Android. Downloaded titles expire when they rotate out of the catalogue." },
      { q: "Is MUBI worth it compared with Netflix or Criterion?", a: "MUBI is best if you want hand-picked world cinema rather than a large blockbuster library. For classic film fans, The Criterion Channel is the main alternative; for mainstream variety, Netflix or Max may be better value." },
    ],
    sourceUrl: "https://mubi.com/en/subscribe",
    verified: "December 2026",
  },
  "myfitnesspal-premium": {
    metaTitle: "MyFitnessPal Premium Price 2027: $19.99/mo or $79.99/yr — Worth It?",
    metaDescription:
      "MyFitnessPal Premium costs $19.99/month or $79.99/year. Compare Free vs Premium vs Premium+, check free-trial and discount terms, and decide whether it is worth paying for.",
    h1: "MyFitnessPal Premium Price 2027",
    lead: "MyFitnessPal Premium is the paid tier of the calorie-tracking app, adding barcode scanning, macro goals, meal breakdowns, ad-free use and detailed food insights for $19.99/month or $79.99/year.",
    quickAnswer:
      "MyFitnessPal Premium costs $19.99/month or $79.99/year, which is about $6.67/month. The free version still tracks calories and exercise, but barcode scanning, custom macro targets and advanced reports require Premium.",
    plans: [
      { plan: "Free", price: "$0", notes: "Food and exercise logging, basic calorie goals, community features and limited barcode scanning in some regions." },
      { plan: "Premium", price: "$19.99/month or $79.99/year", notes: "Barcode scanner, custom macro goals, meal timing analysis, food insights, ad-free experience and priority support." },
      { plan: "Premium+", price: "Higher monthly rate", notes: "Adds advanced meal planning and extra coaching features in supported markets; price shown in-app." },
    ],
    plansNote: "US pricing checked December 2026. Annual billing is roughly 67% cheaper than paying monthly. App Store and Google Play prices can include store fees and differ by country.",
    freeTrial: "MyFitnessPal often offers a free trial or a first-month/annual discount to new Premium subscribers. The exact offer changes frequently; check the price and renewal date shown on the checkout screen before confirming.",
    priceChange: "MyFitnessPal has raised Premium pricing repeatedly and moved barcode scanning behind the paywall. If you subscribed through an app store, the renewal price can differ from the website rate — check your store subscription settings.",
    faq: [
      { q: "Is MyFitnessPal Premium worth it in 2027?", a: "Premium is worth it if you scan barcodes daily, track macros, or want meal timing insights. If you mostly log basic calories and do not need barcode scanning, the free version or a cheaper tracker like Cronometer may be enough." },
      { q: "How much does MyFitnessPal Premium cost per year?", a: "MyFitnessPal Premium is $79.99 per year, compared with $19.99 per month ($239.88 if paid monthly). The annual plan is the cheaper option if you will keep tracking for more than four months." },
      { q: "Does MyFitnessPal offer a free trial or discount?", a: "Yes, promotional free trials and discounted first-month or first-year offers appear regularly, especially around New Year and in the app. Read the renewal price before starting a trial." },
      { q: "Can I use MyFitnessPal Premium without a subscription?", a: "MyFitnessPal's free tier is free but ad-supported and more limited. Cancel Premium in your MyFitnessPal account settings or through Apple/Google subscriptions to return to the free plan." },
    ],
    sourceUrl: "https://www.myfitnesspal.com/premium",
    verified: "December 2026",
  },
  "soundcloud-go": {
    metaTitle: "SoundCloud Go Price 2027: $4.99/mo — Go vs Go+ & How to Cancel",
    metaDescription:
      "SoundCloud Go costs $4.99/month and SoundCloud Go+ costs $9.99/month. Compare SoundCloud's free, Go, Go+ and artist plans, free-trial availability, and cancellation steps.",
    h1: "SoundCloud Go Price 2027",
    lead: "SoundCloud Go and Go+ are the listener subscriptions for SoundCloud. Go removes ads for $4.99/month, while Go+ unlocks the full catalogue, high-quality audio and offline downloads for $9.99/month.",
    quickAnswer:
      "SoundCloud Go costs $4.99/month and SoundCloud Go+ costs $9.99/month. Go removes ads and enables offline listening on a limited catalogue; Go+ adds the full SoundCloud catalogue, higher-quality audio and unlimited downloads.",
    plans: [
      { plan: "Free", price: "$0", notes: "Ad-supported streaming with limited skips on mobile and a limited number of tracks or hours." },
      { plan: "SoundCloud Go", price: "$4.99/month", notes: "Ad-free listening, offline downloads and unlimited skips on a limited catalogue; no high-quality audio." },
      { plan: "SoundCloud Go+", price: "$9.99/month", notes: "Full catalogue of 320 million+ tracks, high-quality audio, unlimited offline downloads and ad-free listening." },
      { plan: "Next Pro (artists)", price: "Paid artist plan", notes: "Distribution to Spotify, Apple Music and others, unlimited uploads and advanced stats. Separate from Go/Go+." },
    ],
    plansNote: "US listener pricing checked December 2026. Regional pricing varies and annual plans may be offered in some markets. SoundCloud Go/Go+ pricing can change with promos.",
    freeTrial: "SoundCloud often offers a 30-day free trial for Go or Go+ to new subscribers. The trial converts to a paid monthly subscription unless canceled at least 24 hours before renewal; check the offer shown in your account.",
    priceChange: "SoundCloud has raised Go/Go+ pricing in recent years and changed which features sit behind each tier. If you subscribed through the iOS or Android app, the store price may be higher than the web price.",
    faq: [
      { q: "What is the difference between SoundCloud Go and Go+?", a: "Go ($4.99/month) removes ads and allows offline listening on a limited catalogue. Go+ ($9.99/month) unlocks SoundCloud's full music catalogue, high-quality audio and unlimited offline downloads." },
      { q: "Does SoundCloud offer a free trial?", a: "SoundCloud frequently offers a 30-day free trial for Go or Go+. Check the current offer in Settings > Subscriptions, and set a reminder before the trial ends so it does not renew unexpectedly." },
      { q: "How do I cancel SoundCloud Go?", a: "Cancel on the SoundCloud website under Settings > Subscriptions, or through your Apple/Google Play subscriptions if you subscribed in the app. Access continues until the end of the paid period." },
      { q: "Is SoundCloud Go+ worth it for artists?", a: "Go+ is a listener plan. Artists who want distribution to Spotify and Apple Music, unlimited uploads and detailed stats should look at SoundCloud Next Pro instead." },
    ],
    sourceUrl: "https://soundcloud.com/go",
    verified: "December 2026",
  },
  "discovery-plus": {
    metaTitle: "Discovery+ Price 2027: $4.99/mo — Plans, Ad-Free Cost & Cancel",
    metaDescription:
      "Discovery+ costs $4.99/month with ads or $8.99/month ad-free. See Discovery+ plans, free-trial and bundle options, how to cancel before renewal, and whether it is worth it.",
    h1: "Discovery+ Price 2027",
    lead: "Discovery+ is a reality and nonfiction streaming service with HGTV, Food Network, TLC, Discovery Channel and Investigation Discovery shows. Plans start at $4.99/month with ads.",
    quickAnswer:
      "Discovery+ costs $4.99/month for the ad-supported plan and $8.99/month for the ad-free plan. Annual plans and bundles with Max are available in some regions and usually cost less per month.",
    plans: [
      { plan: "Ad-Lite", price: "$4.99/month", notes: "Full reality and nonfiction catalogue with ads, up to four concurrent streams and profiles." },
      { plan: "Ad-Free", price: "$8.99/month", notes: "Ad-free viewing across the catalogue, offline downloads on mobile and up to four streams." },
      { plan: "Annual", price: "Discounted yearly price", notes: "Save versus 12 monthly payments; availability and price vary by country." },
      { plan: "Max bundle", price: "Bundle pricing", notes: "In the US, some Max plans include Discovery+ content; compare the bundle before paying separately." },
    ],
    plansNote: "US pricing checked December 2026. Discovery+ catalogue and plan names differ between the US and international markets, and regional prices include local taxes.",
    freeTrial: "Discovery+ offers a free trial mainly through partner promotions or when bundled with another service; a standard standalone trial is not always available. Check the trial date on the signup page before subscribing.",
    priceChange: "Discovery+ pricing has changed as Warner Bros. Discovery has merged streaming products and bundles. If you are also paying for Max, check whether Discovery+ is already included before renewing both.",
    faq: [
      { q: "How much does Discovery+ cost?", a: "Discovery+ is $4.99/month with ads or $8.99/month ad-free in the US. Annual plans and bundles can lower the monthly cost." },
      { q: "Is Discovery+ free with Max?", a: "In the US, some Max subscription tiers include Discovery+ content or access. Check your Max plan details before paying for both services separately." },
      { q: "Can I watch Discovery+ without ads?", a: "Yes, the $8.99/month ad-free plan removes most advertising and adds offline downloads on mobile devices." },
      { q: "How do I cancel Discovery+?", a: "Cancel at discoveryplus.com under Account > Subscription, or through your Apple/Google Play subscription settings if you signed up in the app. You keep access until the end of the current billing period." },
    ],
    sourceUrl: "https://www.discoveryplus.com",
    verified: "December 2026",
  },
  peacock: {
    metaTitle: "Peacock Price 2027: $5.99/mo — Plans, Ads, Premium Plus & Cancel",
    metaDescription:
      "Peacock costs $5.99/month with ads or $11.99/month for Premium Plus. Compare Peacock plans, what is included, annual pricing, free-trial options, and how to cancel.",
    h1: "Peacock Price 2027",
    lead: "Peacock is NBCUniversal's streaming service with live sports, NBC shows, movies, and originals. The ad-supported Premium plan starts at $5.99/month, with an ad-free Premium Plus tier at $11.99/month.",
    quickAnswer:
      "Peacock Premium costs $5.99/month with ads and Peacock Premium Plus costs $11.99/month for ad-free viewing, downloads and local NBC channels. Peacock pricing changes often, and annual plans discount the monthly rate.",
    plans: [
      { plan: "Premium", price: "$5.99/month", notes: "Full catalogue and live events with ads; next-day NBC and Bravo shows; Premier League and WWE." },
      { plan: "Premium Plus", price: "$11.99/month", notes: "Ad-free on most on-demand content, offline downloads, local NBC live channels and no ads on most live events." },
      { plan: "Annual", price: "Discounted yearly price", notes: "Often around 16–17% cheaper than paying monthly; price changes frequently." },
      { plan: "Bundles", price: "Bundle pricing", notes: "Peacock is included in some Xfinity, Instacart+ and Walmart+ promotions and select bundles." },
    ],
    plansNote: "US pricing checked December 2026. Peacock has raised prices several times and adjusts annual and promotional rates; local taxes and regional store billing can add to the total.",
    freeTrial: "Peacock rarely offers a standard free trial for new subscribers; trials and discounted months are usually limited-time promotions or partner offers. Check the offer on the signup page before entering card details.",
    priceChange: "Peacock has increased prices repeatedly in recent years, including jumps for both Premium and Premium Plus. Existing subscribers are usually notified by email before a price increase takes effect.",
    faq: [
      { q: "How much is Peacock per month?", a: "Peacock Premium is $5.99/month with ads and Premium Plus is $11.99/month. Annual plans and bundles can reduce the effective monthly price." },
      { q: "What is the difference between Peacock Premium and Premium Plus?", a: "Premium Plus removes most ads, adds offline downloads and includes local NBC live channels. Premium is cheaper but includes ads on most content." },
      { q: "Can I cancel Peacock and keep access?", a: "Yes. After canceling you can keep watching until the end of the period you have already paid for. Cancel at peacocktv.com under Account > Plans or via your app store subscription." },
      { q: "Does Peacock include live sports?", a: "Peacock includes Premier League, WWE, Sunday Night Football, PGA Tour and other live events; some live sports have ads even on Premium Plus." },
    ],
    sourceUrl: "https://www.peacocktv.com/plans",
    verified: "December 2026",
  },
  "apple-music": {
    metaTitle: "Apple Music Price 2027: $10.99/mo — Plans, Family, Student & Free Trial",
    metaDescription:
      "Apple Music costs $10.99/month for Individual, $16.99/month for Family or $5.99/month for Students. Compare Apple Music plans, the free trial, Apple One bundle and cancellation.",
    h1: "Apple Music Price 2027",
    lead: "Apple Music costs $10.99/month for an Individual plan, $16.99/month for Family (up to six people), and $5.99/month for verified students, included in the Apple One bundle.",
    quickAnswer:
      "Apple Music Premium is $10.99/month for individuals, $16.99/month for Family sharing with up to six people, and $5.99/month for students. New subscribers generally get a one-month free trial, and Apple One bundles Music with iCloud+, TV+ and Arcade.",
    plans: [
      { plan: "Individual", price: "$10.99/month", notes: "Full catalogue, lossless audio, spatial audio and lyrics for one person." },
      { plan: "Family", price: "$16.99/month", notes: "Up to six accounts with separate libraries and recommendations; $2.83 per person at full capacity." },
      { plan: "Student", price: "$5.99/month", notes: "Discounted rate for verified students at eligible universities; limited verification period." },
      { plan: "Apple One", price: "From $19.95/month", notes: "Bundles Apple Music, iCloud+, Apple TV+ and Arcade; Premier adds News+ and Fitness+." },
    ],
    plansNote: "US pricing checked December 2026. Apple Music prices vary by country, include local taxes, and may be higher when billed through the App Store depending on your region.",
    freeTrial: "Apple typically offers new Apple Music subscribers a one-month free trial (sometimes longer during promotions). The trial converts to the selected plan unless you cancel at least 24 hours before it ends.",
    priceChange: "Apple Music raised Individual and Family pricing in the US and several other markets to fund royalty increases. Existing subscribers were notified ahead of the change, and the new price applies at renewal.",
    faq: [
      { q: "How much does Apple Music cost?", a: "Apple Music is $10.99/month for Individual, $16.99/month for Family and $5.99/month for Students in the US. It is also included in Apple One bundles starting at $19.95/month." },
      { q: "Does Apple Music have a free trial?", a: "Yes. New subscribers generally receive a one-month free trial, and some promotions extend it to two or three months. Cancel in your Apple ID subscriptions before the trial ends to avoid the charge." },
      { q: "Is Apple Music worth it over Spotify?", a: "Apple Music offers lossless and spatial audio and integrates deeply with Apple devices; Spotify has stronger social playlists and a free ad-supported tier. For iPhone users already paying for iCloud+, the Apple One bundle can make Apple Music cheaper overall." },
      { q: "How do I cancel Apple Music?", a: "On iPhone or iPad open Settings > Apple ID > Subscriptions > Apple Music > Cancel Subscription. On Android or the web, use your Apple account subscription settings. Access lasts until the end of the paid billing period." },
    ],
    sourceUrl: "https://www.apple.com/apple-music/",
    verified: "December 2026",
  },
  "amazon-music-unlimited": {
    metaTitle: "Amazon Music Unlimited Price 2027: $9.99/mo for Prime Members",
    metaDescription:
      "Amazon Music Unlimited costs $9.99/month for Prime members or $10.99/month without Prime, with Family, Student and Single-Device plans. Compare plans, free trial and cancellation.",
    h1: "Amazon Music Unlimited Price 2027",
    lead: "Amazon Music Unlimited is Amazon's full on-demand music streaming service, priced at $9.99/month for Prime members and $10.99/month for non-Prime customers.",
    quickAnswer:
      "Amazon Music Unlimited costs $9.99/month for Prime members and $10.99/month for non-Prime members in the US. Family plans cost about $16.99/month, students and single-device plans are cheaper, and new subscribers usually get a 30-day free trial.",
    plans: [
      { plan: "Single Device", price: "Discounted rate", notes: "Stream on one Echo or Fire device; no mobile or desktop app access." },
      { plan: "Individual — Prime", price: "$9.99/month", notes: "Full catalogue, ad-free, offline downloads and HD/Ultra HD audio on any device." },
      { plan: "Individual — non-Prime", price: "$10.99/month", notes: "Same features without an Amazon Prime membership." },
      { plan: "Family", price: "About $16.99/month", notes: "Up to six accounts with separate playlists and libraries; Prime pricing may be lower." },
      { plan: "Student", price: "Discounted monthly rate", notes: "Eligible students pay a lower rate with verification." },
    ],
    plansNote: "US list pricing checked December 2026. Amazon frequently runs promotional rates for new subscribers, and Prime member pricing requires an active Prime membership.",
    freeTrial: "Amazon Music Unlimited usually offers a 30-day free trial for new customers. Amazon Prime members may see longer promotional trials. The plan renews at the standard rate unless canceled before the trial ends.",
    priceChange: "Amazon last raised Music Unlimited prices in 2023 and regularly changes promotional pricing. If you joined on a discounted trial or Echo bundle, check your Music library settings for the renewal rate.",
    faq: [
      { q: "How much is Amazon Music Unlimited with Prime?", a: "Prime members pay $9.99/month for Amazon Music Unlimited in the US, compared with $10.99/month without Prime. Annual and promotional plans can reduce the monthly cost." },
      { q: "What is the difference between Amazon Music Free and Unlimited?", a: "Amazon Music Free is ad-supported with a limited catalogue. Unlimited unlocks millions of songs on demand, ad-free listening, offline downloads and HD audio." },
      { q: "Does Amazon Music Unlimited have a free trial?", a: "Yes, Amazon typically offers a 30-day free trial for new subscribers. Cancel in Your Account > Amazon Music Settings before the trial ends to avoid renewal." },
      { q: "Can I cancel Amazon Music Unlimited anytime?", a: "Yes. Cancel at amazon.com under Account & Lists > Your Memberships and Subscriptions, or through the Amazon Music app billing settings. Access continues until the end of the billing period." },
    ],
    sourceUrl: "https://www.amazon.com/music/unlimited",
    verified: "December 2026",
  },
  medium: {
    metaTitle: "Medium Price 2027: $5/mo or $50/yr — Is Medium Membership Worth It?",
    metaDescription:
      "Medium membership costs $5/month or $50/year. See what Medium's paid plan includes, whether there is a free trial, how to cancel, and whether it is worth it in 2027.",
    h1: "Medium Price 2027",
    lead: "Medium is a subscription-based publishing platform where members pay $5/month or $50/year for unlimited access to member-only stories, author updates and an ad-free reading experience.",
    quickAnswer:
      "Medium membership costs $5/month or $50/year. A free account can read a limited number of member stories each month, while paid members get unlimited access, offline reading, audio narration and member-only newsletters.",
    plans: [
      { plan: "Free", price: "$0", notes: "Limited access to member-only stories each month; you can publish stories and follow writers." },
      { plan: "Monthly", price: "$5/month", notes: "Unlimited member stories, offline reading, audio narration, highlighting and member-only newsletters." },
      { plan: "Annual", price: "$50/year", notes: "About $4.17/month — saves $10 compared with paying monthly." },
    ],
    plansNote: "US pricing checked December 2026. Medium localizes prices by country and taxes may apply; App Store billing can differ from the web rate.",
    freeTrial: "Medium does not always offer a standard free trial, though new readers occasionally receive a promotional trial or discounted first period. The free account is the easiest way to test the platform before paying.",
    priceChange: "Medium has kept its $5 monthly and $50 annual pricing stable in the US for several years, while adjusting prices in other currencies. Cancel or downgrade under Settings > Account > Billing.",
    faq: [
      { q: "How much does Medium cost?", a: "Medium membership is $5 per month or $50 per year in the US. The annual plan saves $10 compared with 12 monthly payments." },
      { q: "Does Medium have a free trial?", a: "Medium occasionally offers promotional trials to new readers, but there is no guaranteed standard trial. You can create a free account to read a limited number of member stories before subscribing." },
      { q: "What do you get with Medium membership?", a: "Members get unlimited access to paywalled stories, offline reading, audio versions, highlighting, and the ability to support writers through the Partner Program." },
      { q: "How do I cancel Medium membership?", a: "Open Medium Settings > Account > Billing and choose Cancel Membership, or cancel through your Apple/Google Play subscriptions if you signed up in the app. You keep access until the end of the paid period." },
    ],
    sourceUrl: "https://medium.com/membership",
    verified: "December 2026",
  },
  pandora: {
    metaTitle: "Pandora Price 2027: Plus $4.99/mo vs Premium $10.99/mo",
    metaDescription:
      "Pandora Plus costs $4.99/month and Pandora Premium costs $10.99/month. Compare Pandora's free, Plus and Premium plans, features, free-trial options and how to cancel.",
    h1: "Pandora Price 2027",
    lead: "Pandora offers a free ad-supported radio service plus two paid tiers: Pandora Plus at $4.99/month for ad-free radio and Pandora Premium at $10.99/month for full on-demand streaming.",
    quickAnswer:
      "Pandora Plus costs $4.99/month (ad-free radio, unlimited skips and offline listening) and Pandora Premium costs $10.99/month (full on-demand music, playlists and offline downloads). Both tiers are cheaper than most competing music plans.",
    plans: [
      { plan: "Free", price: "$0", notes: "Ad-supported personalized radio stations with limited skips; no on-demand playback." },
      { plan: "Pandora Plus", price: "$4.99/month", notes: "Ad-free radio, unlimited skips, offline listening and replay of songs on stations." },
      { plan: "Pandora Premium", price: "$10.99/month", notes: "On-demand access to full catalogue, custom playlists, albums, offline downloads and ad-free listening." },
    ],
    plansNote: "US pricing checked December 2026. Pandora is mainly available in the US; annual and student pricing may be offered in some accounts.",
    freeTrial: "Pandora Plus and Premium often offer a 30-day free trial for new subscribers. The trial converts to a paid monthly plan unless canceled before it ends; check your account's subscription page for the exact offer.",
    priceChange: "Pandora's Plus and Premium pricing has been stable in recent years, but promotional rates can expire and app store billing may differ. Check your subscription page for the renewal amount.",
    faq: [
      { q: "What is the difference between Pandora Plus and Premium?", a: "Pandora Plus is ad-free radio with unlimited skips and offline listening for $4.99/month. Pandora Premium adds full on-demand streaming and custom playlists for $10.99/month." },
      { q: "Is Pandora Premium worth it over Spotify?", a: "Pandora Premium matches the core price of Spotify Individual and includes personalized stations. Pandora's catalogue and social features are smaller, so choose it if you mainly listen to Pandora stations." },
      { q: "How do I cancel Pandora Plus or Premium?", a: "Sign in at pandora.com, open Settings > Subscription and choose Cancel, or cancel through Apple/Google Play if you subscribed in the app. Access continues until the end of the paid period." },
    ],
    sourceUrl: "https://www.pandora.com/plans",
    verified: "December 2026",
  },
  "youtube-music": {
    metaTitle: "YouTube Music Price 2027: $10.99/mo — Plans, Family & Free Trial",
    metaDescription:
      "YouTube Music costs $10.99/month for Individual, $16.99/month for Family or $5.99/month for Students. Compare plans, the free trial, YouTube Premium and cancellation steps.",
    h1: "YouTube Music Price 2027",
    lead: "YouTube Music is Google's music streaming service with official albums, live performances, remixes and YouTube exclusives. Plans start at $10.99/month, or $13.99/month with YouTube Premium.",
    quickAnswer:
      "YouTube Music Premium costs $10.99/month for individuals, $16.99/month for Family, and $5.99/month for students. YouTube Premium costs $13.99/month and includes YouTube Music plus ad-free YouTube video and background playback.",
    plans: [
      { plan: "Free", price: "$0", notes: "Ad-supported music with limited skips and no background or offline playback." },
      { plan: "Individual", price: "$10.99/month", notes: "Ad-free music, background playback, offline downloads and audio-only mode." },
      { plan: "Family", price: "$16.99/month", notes: "Up to six family members with separate libraries and recommendations." },
      { plan: "Student", price: "$5.99/month", notes: "Discounted rate with student verification, renewable annually." },
      { plan: "YouTube Premium", price: "$13.99/month", notes: "Includes YouTube Music Premium plus ad-free YouTube video, downloads and background video playback." },
    ],
    plansNote: "US pricing checked December 2026. Prices vary by country, include local taxes, and can differ when purchased through the iOS App Store.",
    freeTrial: "New subscribers usually get a one-month free trial of YouTube Music Premium or YouTube Premium. The subscription renews automatically unless you cancel at least 24 hours before the trial ends.",
    priceChange: "Google raised YouTube Premium and YouTube Music pricing in 2024–2025 in several markets. Existing subscribers received notice before the new price applied at renewal.",
    faq: [
      { q: "How much is YouTube Music per month?", a: "YouTube Music Premium is $10.99/month for individuals, $16.99/month for Family and $5.99/month for students in the US. YouTube Premium is $13.99/month and bundles both services." },
      { q: "Does YouTube Music have a free trial?", a: "Yes, Google usually offers a one-month free trial for new subscribers. Cancel in your Google Account subscriptions before the trial ends to avoid being charged." },
      { q: "What is the difference between YouTube Music and YouTube Premium?", a: "YouTube Music Premium covers music streaming only. YouTube Premium adds ad-free YouTube video, video downloads and background video playback for $3 more per month." },
      { q: "How do I cancel YouTube Music Premium?", a: "Go to youtube.com/account or pay.google.com > Subscriptions, select YouTube Music Premium and choose Cancel. Access remains until the end of the paid billing period." },
    ],
    sourceUrl: "https://music.youtube.com/premium",
    verified: "December 2026",
  },
  "the-economist": {
    metaTitle: "The Economist Subscription Price 2027: $15/mo or $195/yr — Worth It?",
    metaDescription:
      "The Economist digital subscription costs $15/month or $195/year. See what The Economist includes, free-trial and student offers, how to cancel, and whether it is worth subscribing.",
    h1: "The Economist Subscription Price 2027",
    lead: "The Economist is a weekly global affairs and business publication. Its digital subscription costs $15/month or $195/year and includes unlimited articles, the weekly edition, audio and archive access.",
    quickAnswer:
      "The Economist subscription costs $15/month or $195/year for digital access. Annual billing saves $15 compared with monthly payments. New subscribers often get discounted intro offers, and students can subscribe at a lower rate.",
    plans: [
      { plan: "Digital", price: "$15/month or $195/year", notes: "Unlimited Economist.com articles, weekly edition, app access, audio edition and full archive." },
      { plan: "Digital + Print", price: "Higher annual price", notes: "Adds the weekly print magazine delivered to your address." },
      { plan: "Student", price: "Discounted yearly rate", notes: "Available with student verification; significantly cheaper than the standard annual price." },
      { plan: "Group / Corporate", price: "Custom pricing", notes: "Multi-seat subscriptions and corporate licenses for teams and organisations." },
    ],
    plansNote: "US pricing checked December 2026. The Economist frequently runs first-year promotional rates; the price renews at the standard rate afterwards, so check your renewal notice.",
    freeTrial: "The Economist periodically offers a free trial or heavily discounted first-month or first-year offer. Promotional prices usually renew at the standard rate, so note the renewal date and price before subscribing.",
    priceChange: "The Economist's standard digital price has risen over time, and promotional subscriptions normally renew at the higher standard rate. Check your account's renewal terms about a month before the annual charge.",
    faq: [
      { q: "How much does The Economist subscription cost?", a: "The standard digital subscription is $15/month or $195/year. Promotional offers and student rates are often cheaper in the first year, but renew at the standard price." },
      { q: "Does The Economist offer a free trial or discount?", a: "Yes, The Economist regularly advertises discounted first-month or first-year offers and occasionally free trials. Always check the renewal price and date before signing up." },
      { q: "How do I cancel The Economist subscription?", a: "Sign in at economist.com, open My Account > Subscriptions and follow the cancel or contact options. If you subscribed through an app store, cancel there. Access continues until the end of the paid period." },
      { q: "Is The Economist worth it in 2027?", a: "It is worth it if you want a weekly global macro and political briefing with audio and archive access. If you only read occasional articles, the metered free access or a library subscription may be enough." },
    ],
    sourceUrl: "https://www.economist.com/subscribe",
    verified: "December 2026",
  },
  "ea-play": {
    metaTitle: "EA Play Price 2027: $4.99/mo Basic vs $14.99/mo Pro",
    metaDescription:
      "EA Play costs $4.99/month (Basic) and EA Play Pro costs $14.99/month. Compare EA Play plans, annual pricing, 10-hour game trials, Game Pass Ultimate bundle and how to cancel.",
    h1: "EA Play Price 2027",
    lead: "EA Play is Electronic Arts' game subscription with a library of EA titles such as FIFA/EA FC, Battlefield, The Sims 4, Madden and Star Wars. EA Play Basic costs $4.99/month; Pro costs $14.99/month on PC.",
    quickAnswer:
      "EA Play Basic costs $4.99/month or $29.99/year and EA Play Pro costs $14.99/month or $99.99/year. Basic adds EA games and 10-hour trials to your existing library; Pro gives full access to new EA releases on PC. EA Play Basic is also included with Xbox Game Pass Ultimate.",
    plans: [
      { plan: "EA Play Basic", price: "$4.99/month or $29.99/year", notes: "Play EA library, 10-hour trials of new releases, 10% discount on EA digital purchases, on console and PC." },
      { plan: "EA Play Pro", price: "$14.99/month or $99.99/year", notes: "PC only — full access to new EA games at launch, premium editions and all DLC." },
      { plan: "Xbox Game Pass Ultimate", price: "$19.99/month", notes: "Includes EA Play Basic on Xbox consoles and PC, plus the full Game Pass library and cloud gaming." },
    ],
    plansNote: "US pricing checked December 2026. EA Play Pro is available on PC only; console players only have EA Play Basic. Annual pricing and local currencies vary by region.",
    freeTrial: "EA Play does not normally offer a free trial. EA Play Basic includes 10-hour trials of selected new EA releases, and Xbox Game Pass Ultimate subscribers get EA Play Basic included.",
    priceChange: "EA Play and EA Play Pro pricing has changed in some markets and EA Play Pro annual pricing varies by region. Check your platform store (Steam, EA app, PlayStation Store or Xbox) for renewal amounts.",
    faq: [
      { q: "What is the difference between EA Play and EA Play Pro?", a: "EA Play Basic ($4.99/month) gives access to the EA library, 10-hour trials and a 10% discount on consoles and PC. EA Play Pro ($14.99/month) is PC-only and includes full access to new EA releases at launch with premium editions." },
      { q: "Is EA Play included in Xbox Game Pass Ultimate?", a: "Yes. Xbox Game Pass Ultimate includes EA Play Basic on Xbox and PC at no extra cost, so check your Game Pass plan before subscribing separately." },
      { q: "Can I get EA Play on PlayStation?", a: "Yes, EA Play Basic is available on PlayStation 4 and 5. EA Play Pro is not available on PlayStation consoles." },
      { q: "How do I cancel EA Play?", a: "Cancel through the store where you subscribed: Xbox, PlayStation, Steam, the EA app, or your Apple/Google Play account. Cancellation takes effect at the end of the current billing cycle." },
    ],
    sourceUrl: "https://www.ea.com/ea-play",
    verified: "December 2026",
  },
  "disney-plus": {
    metaTitle: "Disney+ Price 2027: $7.99/mo With Ads or $13.99/mo Ad-Free",
    metaDescription:
      "Disney+ costs $7.99/month with ads or $13.99/month ad-free. Compare Disney+ plans, annual pricing, bundle options with Hulu and Max, free-trial availability and cancellation steps.",
    h1: "Disney+ Price 2027",
    lead: "Disney+ streams Disney, Pixar, Marvel, Star Wars, National Geographic and general entertainment titles. In the US, the ad-supported Basic plan is $7.99/month and Premium ad-free is $13.99/month.",
    quickAnswer:
      "Disney+ costs $7.99/month for Basic with ads and $13.99/month for Premium ad-free. Annual plans are cheaper per month, and bundles with Hulu, ESPN+ or Max can reduce the combined cost. Disney+ generally does not offer a standard free trial.",
    plans: [
      { plan: "Basic (with ads)", price: "$7.99/month", notes: "Ad-supported streaming, 4K not included, two simultaneous streams." },
      { plan: "Premium (ad-free)", price: "$13.99/month", notes: "Ad-free streaming, 4K/HDR on supported titles, downloads and four simultaneous streams." },
      { plan: "Annual", price: "Discounted yearly price", notes: "Stackable discount compared with 12 monthly payments; availability varies by region." },
      { plan: "Bundle", price: "Bundle pricing", notes: "Disney Bundle with Hulu and ESPN+ or Max; often cheaper than separate subscriptions." },
    ],
    plansNote: "US pricing checked December 2026. Disney+ prices vary by country, and Disney has raised prices repeatedly as it adds features and bundles. Regional plan names and catalogue rights differ.",
    freeTrial: "Disney+ no longer offers a standard free trial for most new subscribers; occasional promotions or partner offers may appear. Check the plan and price on the signup page before subscribing.",
    priceChange: "Disney+ has increased prices multiple times after its 2019 launch, with the latest increases affecting both ad-supported and ad-free tiers. Existing subscribers are notified before the new price applies.",
    faq: [
      { q: "How much is Disney+ per month?", a: "Disney+ Basic with ads is $7.99/month and Disney+ Premium ad-free is $13.99/month in the US. Annual plans and bundles can lower the effective monthly cost." },
      { q: "Does Disney+ have a free trial?", a: "Disney+ rarely offers a standard free trial. Some bundles or partner promotions include discounted months, so check the current signup page before entering payment details." },
      { q: "What is included in Disney+ Premium?", a: "Premium removes most ads, enables 4K and HDR on supported titles, adds offline downloads and allows up to four simultaneous streams." },
      { q: "How do I cancel Disney+?", a: "Cancel at disneyplus.com under Account > Subscription, or through your Apple, Google Play or Roku subscription settings if you signed up there. You keep access until the end of the current billing period." },
    ],
    sourceUrl: "https://www.disneyplus.com",
    verified: "December 2026",
  },
};
