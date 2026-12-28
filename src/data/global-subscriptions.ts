import { make, type ExtraInput } from "./extra-subscriptions";

const globalExtras: ExtraInput[] = [
  {
    "slug": "snapchat-plus",
    "name": "Snapchat+",
    "category": "communication",
    "description": "Snapchat+ is Snap's paid membership with exclusive features like pinned conversations, custom app icons, story rewatching, and priority replies.",
    "pricing": "$3.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "meta-verified",
    "name": "Meta Verified",
    "category": "communication",
    "description": "Meta Verified is a paid subscription for Facebook and Instagram that adds a verified badge, impersonation protection, and direct account support.",
    "pricing": "$11.99/month (web) or $14.99/month (iOS)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "x-premium",
    "name": "X Premium",
    "category": "communication",
    "description": "X Premium (formerly Twitter Blue) adds a verified checkmark, edit posts, longer posts, reduced ads, and priority ranking on X.",
    "pricing": "$8/month (web) or $11/month (iOS)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "truecaller-premium",
    "name": "Truecaller Premium",
    "category": "communication",
    "description": "Truecaller Premium is a caller ID and spam blocking subscription popular in India, Africa, and the Middle East, removing ads and adding incognito mode.",
    "pricing": "$2.99/month or $29.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "openphone",
    "name": "OpenPhone",
    "category": "communication",
    "description": "OpenPhone is a business phone and messaging app for US and Canadian teams with shared numbers, call recording, and automations.",
    "pricing": "$15/user/month (Starter) to $23/user/month (Business)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "grasshopper",
    "name": "Grasshopper",
    "category": "communication",
    "description": "Grasshopper is a virtual phone system for small businesses in the US and Canada with toll-free numbers, call forwarding, and voicemail transcription.",
    "pricing": "$14/month (Solo) to $80/month (Max)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "nextiva",
    "name": "Nextiva",
    "category": "communication",
    "description": "Nextiva is a cloud business communications platform offering phone, video, team chat, and customer management for US and international teams.",
    "pricing": "$20/user/month (Essential) to $40/user/month (Enterprise)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "weibo-vip",
    "name": "Weibo VIP",
    "category": "communication",
    "description": "Weibo VIP is the paid membership for the Chinese social media platform Weibo, adding badges, extra customization, and premium content access.",
    "pricing": "\u00a515/month to \u00a530/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "dingtalk",
    "name": "DingTalk",
    "category": "communication",
    "description": "DingTalk is Alibaba's workplace communication and collaboration platform popular in China and Asia, with paid tiers adding storage and admin features.",
    "pricing": "Free to \u00a550/user/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "voov-meeting",
    "name": "VooV Meeting",
    "category": "communication",
    "description": "VooV Meeting is the international version of Tencent Meeting, offering video conferencing with paid plans for longer meetings, cloud recording, and larger participant limits.",
    "pricing": "$9.99/month to $19.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "line-premium",
    "name": "LINE Premium",
    "category": "communication",
    "description": "LINE Premium is the optional paid membership for LINE messaging, adding larger uploads, themes, and sticker benefits in Japan, Taiwan, and Thailand.",
    "pricing": "\u00a5480/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "zalo-premium",
    "name": "Zalo Premium",
    "category": "communication",
    "description": "Zalo Premium is an optional paid tier of Vietnam's Zalo messaging app with cloud storage, larger file transfers, and enhanced account features.",
    "pricing": "VND 29,000/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "yandex-plus",
    "name": "Yandex Plus",
    "category": "entertainment",
    "description": "Yandex Plus is Russia's leading subscription bundling Yandex Music, Kinopoisk streaming, discounts on taxi and delivery, and partner services.",
    "pricing": "\u20bd299/month or \u20bd2,990/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "kinopoisk",
    "name": "Kinopoisk",
    "category": "entertainment",
    "description": "Kinopoisk is a Russian streaming service with films, series, and originals, included with Yandex Plus or available separately.",
    "pricing": "\u20bd299/month to \u20bd699/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "okko",
    "name": "Okko",
    "category": "entertainment",
    "description": "Okko is a Russian online cinema and streaming platform offering films, series, sports, and originals on smart TVs and mobile devices.",
    "pricing": "\u20bd399/month to \u20bd799/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "wink",
    "name": "Wink",
    "category": "entertainment",
    "description": "Wink is Rostelecom's Russian streaming service with movies, series, kids content, and TV channels.",
    "pricing": "\u20bd299/month to \u20bd699/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "ivi",
    "name": "IVI",
    "category": "entertainment",
    "description": "IVI is one of Russia's largest online cinema services, offering films, series, and children's content with an ad-free subscription.",
    "pricing": "\u20bd299/month to \u20bd599/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "more-tv",
    "name": "More.tv",
    "category": "entertainment",
    "description": "More.tv is a Russian streaming service focused on original series, movies, and TV shows from Russian producers.",
    "pricing": "\u20bd299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "start-ru",
    "name": "START",
    "category": "entertainment",
    "description": "START is a Russian streaming service known for original series and films, available by subscription in Russia and CIS countries.",
    "pricing": "\u20bd399/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "kion",
    "name": "Kion",
    "category": "entertainment",
    "description": "Kion is MTS's Russian streaming service with films, series, and originals included in some MTS tariff bundles.",
    "pricing": "\u20bd299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "premier-ru",
    "name": "Premier",
    "category": "entertainment",
    "description": "Premier is a Russian streaming platform with original series, films, and exclusives from Gazprom-Media.",
    "pricing": "\u20bd299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "yandex-music",
    "name": "Yandex Music",
    "category": "entertainment",
    "description": "Yandex Music is a Russian music streaming service with a large Russian and international catalog, podcasts, and offline listening.",
    "pricing": "\u20bd199/month or included with Yandex Plus",
    "billingCycle": "Monthly"
  },
  {
    "slug": "vk-music",
    "name": "VK Music",
    "category": "entertainment",
    "description": "VK Music is the music streaming service from VK with playlists, podcasts, and a subscription for ad-free listening and offline downloads.",
    "pricing": "\u20bd149/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "zvuk",
    "name": "Zvuk",
    "category": "entertainment",
    "description": "Zvuk is a Russian music streaming service from Sber with hi-fi audio options and curated recommendations.",
    "pricing": "\u20bd199/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "bookmate",
    "name": "Bookmate",
    "category": "entertainment",
    "description": "Bookmate is an ebook and audiobook subscription service popular in Russia and CIS, with a large library of Russian and foreign titles.",
    "pricing": "\u20bd299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "litres",
    "name": "Litres",
    "category": "entertainment",
    "description": "Litres is a leading Russian ebook and audiobook store with a subscription for unlimited reading and listening.",
    "pricing": "\u20bd299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "mybook",
    "name": "MyBook",
    "category": "entertainment",
    "description": "MyBook is a Russian ebook and audiobook subscription with unlimited access to popular books and exclusive originals.",
    "pricing": "\u20bd299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "vk-combo",
    "name": "VK Combo",
    "category": "entertainment",
    "description": "VK Combo is a Russian bundle subscription combining VK Music, VK Video, and partner benefits for one monthly price.",
    "pricing": "\u20bd149/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "sberprime",
    "name": "SberPrime",
    "category": "entertainment",
    "description": "SberPrime is a Sber subscription bundling Zvuk music, Okko streaming, delivery perks, and banking benefits in Russia.",
    "pricing": "\u20bd199/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "mts-premium",
    "name": "MTS Premium",
    "category": "entertainment",
    "description": "MTS Premium is a Russian telecom subscription bundling streaming services, music, cloud storage, and priority support for MTS customers.",
    "pricing": "\u20bd299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "jiosaavn-pro",
    "name": "JioSaavn Pro",
    "category": "entertainment",
    "description": "JioSaavn Pro is an ad-free Indian music streaming subscription with offline downloads, high-quality audio, and Bollywood and regional catalogs.",
    "pricing": "\u20b999/month or \u20b9399/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "gaana-plus",
    "name": "Gaana Plus",
    "category": "entertainment",
    "description": "Gaana Plus is the ad-free paid tier of Gaana, an Indian music streaming service with offline downloads and regional playlists.",
    "pricing": "\u20b999/month or \u20b9299/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "jiohotstar",
    "name": "JioHotstar",
    "category": "entertainment",
    "description": "JioHotstar is India's streaming platform combining Disney+ Hotstar and JioCinema content, with paid plans for films, series, live sport, and originals.",
    "pricing": "\u20b9149/month to \u20b9899/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "zee5-premium",
    "name": "ZEE5 Premium",
    "category": "entertainment",
    "description": "ZEE5 Premium is an Indian streaming subscription with films, series, originals, and live TV in Hindi and regional languages.",
    "pricing": "\u20b9299/quarter to \u20b9999/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "sonyliv-premium",
    "name": "SonyLIV Premium",
    "category": "entertainment",
    "description": "SonyLIV Premium offers Indian series, films, WWE, and live sports including cricket with ad-free viewing and downloads.",
    "pricing": "\u20b9299/quarter to \u20b9999/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "sun-nxt",
    "name": "Sun NXT",
    "category": "entertainment",
    "description": "Sun NXT is a South Indian streaming service with films and series in Tamil, Telugu, Kannada, and Malayalam.",
    "pricing": "\u20b949/month to \u20b9499/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "aha",
    "name": "aha",
    "category": "entertainment",
    "description": "aha is a Telugu and Tamil streaming platform with films, web series, and exclusives from Telugu and Tamil cinema.",
    "pricing": "\u20b999/month to \u20b9399/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "altbalaji",
    "name": "ALTBalaji",
    "category": "entertainment",
    "description": "ALTBalaji is an Indian streaming service known for original web series and dramas in Hindi.",
    "pricing": "\u20b9100/quarter to \u20b9300/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "airtel-xstream-premium",
    "name": "Airtel Xstream Premium",
    "category": "entertainment",
    "description": "Airtel Xstream Premium is an Indian bundle subscription combining OTT apps, movies, and live TV for Airtel broadband and mobile users.",
    "pricing": "\u20b9149/month to \u20b9599/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "tata-play-binge",
    "name": "Tata Play Binge",
    "category": "entertainment",
    "description": "Tata Play Binge is an Indian OTT bundle subscription bringing together multiple streaming apps in one plan.",
    "pricing": "\u20b9149/month to \u20b9649/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "hungama-music",
    "name": "Hungama Music",
    "category": "entertainment",
    "description": "Hungama Music is an Indian music streaming service offering Bollywood, regional, and international songs with a paid ad-free plan.",
    "pricing": "\u20b999/month or \u20b9299/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "wynk-music",
    "name": "Wynk Music",
    "category": "entertainment",
    "description": "Wynk Music is Airtel's Indian music streaming service with a premium tier for ad-free listening and downloads.",
    "pricing": "\u20b999/month or included with Airtel plans",
    "billingCycle": "Monthly"
  },
  {
    "slug": "times-prime",
    "name": "Times Prime",
    "category": "lifestyle",
    "description": "Times Prime is an Indian lifestyle membership bundling OTT subscriptions, food delivery, shopping, and travel benefits.",
    "pricing": "\u20b9999/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "et-prime",
    "name": "ET Prime",
    "category": "lifestyle",
    "description": "ET Prime is the subscription tier of The Economic Times with premium business news, market insights, and exclusive research.",
    "pricing": "\u20b91,999/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "moneycontrol-pro",
    "name": "Moneycontrol Pro",
    "category": "financial",
    "description": "Moneycontrol Pro is an Indian markets and investing subscription with research calls, portfolio tracking, and premium analysis.",
    "pricing": "\u20b9499/quarter to \u20b91,499/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "cult-fit",
    "name": "cult.fit",
    "category": "lifestyle",
    "description": "cult.fit is an Indian fitness subscription offering gym access, group workouts, and online fitness classes in major cities.",
    "pricing": "\u20b9999/month to \u20b914,999/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "healthifyme",
    "name": "HealthifyMe",
    "category": "lifestyle",
    "description": "HealthifyMe is an Indian health and fitness app subscription with calorie tracking, AI coaching, and human nutritionist plans.",
    "pricing": "\u20b9199/month to \u20b91,499/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "unacademy",
    "name": "Unacademy",
    "category": "lifestyle",
    "description": "Unacademy is an Indian online learning subscription for competitive exams and skills with live classes and educator-led courses.",
    "pricing": "\u20b92,499/year to \u20b924,999/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "physics-wallah",
    "name": "Physics Wallah",
    "category": "lifestyle",
    "description": "Physics Wallah is an Indian edtech subscription offering live courses and study material for school classes and competitive exams.",
    "pricing": "\u20b91,500/year to \u20b95,500/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "iqiyi-vip",
    "name": "iQIYI VIP",
    "category": "entertainment",
    "description": "iQIYI VIP is the paid membership for iQIYI, a major Chinese streaming platform with dramas, anime, films, and exclusives available in China and internationally.",
    "pricing": "$8.99/month to $14.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "tencent-video",
    "name": "Tencent Video",
    "category": "entertainment",
    "description": "Tencent Video is one of China's largest streaming platforms with dramas, films, anime, and original productions on a VIP membership.",
    "pricing": "\u00a525/month to \u00a5198/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "youku",
    "name": "Youku",
    "category": "entertainment",
    "description": "Youku is Alibaba's Chinese video streaming service with dramas, films, variety shows, and a VIP subscription for ad-free viewing.",
    "pricing": "\u00a519/month to \u00a5198/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "bilibili-premium",
    "name": "Bilibili Premium",
    "category": "entertainment",
    "description": "Bilibili Premium (Big Membership) adds exclusive anime, higher video quality, early access, and ad-free benefits to the Bilibili platform.",
    "pricing": "\u00a515/month to \u00a5148/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "mango-tv",
    "name": "Mango TV",
    "category": "entertainment",
    "description": "Mango TV is a Chinese streaming platform known for variety shows and dramas, with an international paid membership.",
    "pricing": "$8.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "qq-music",
    "name": "QQ Music",
    "category": "entertainment",
    "description": "QQ Music is one of China's largest music streaming services with a VIP membership for ad-free listening, downloads, and exclusive tracks.",
    "pricing": "\u00a515/month to \u00a5118/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "netease-cloud-music",
    "name": "NetEase Cloud Music",
    "category": "entertainment",
    "description": "NetEase Cloud Music is a Chinese music streaming and community platform with a VIP subscription for higher quality and ad-free listening.",
    "pricing": "\u00a515/month to \u00a5178/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "baidu-netdisk",
    "name": "Baidu Netdisk",
    "category": "tech",
    "description": "Baidu Netdisk is China's most popular cloud storage service, with a paid membership for faster downloads and more storage.",
    "pricing": "\u00a530/month to \u00a5298/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "wps-office",
    "name": "WPS Office",
    "category": "tech",
    "description": "WPS Office is an office suite popular in China and globally, with WPS Premium/365 subscriptions adding PDF tools, cloud storage, and AI features.",
    "pricing": "\u00a589/year to \u00a5299/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "taobao-88vip",
    "name": "Taobao 88VIP",
    "category": "lifestyle",
    "description": "Taobao 88VIP is Alibaba's paid shopping membership bundling Taobao and Tmall discounts with Youku, Ele.me, and music benefits.",
    "pricing": "\u00a588/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "jd-plus",
    "name": "JD Plus",
    "category": "lifestyle",
    "description": "JD Plus is JD.com's membership in China with free shipping, exclusive prices, and partner entertainment benefits.",
    "pricing": "\u00a599/year to \u00a5299/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "ximalaya",
    "name": "Ximalaya",
    "category": "entertainment",
    "description": "Ximalaya is China's leading audio and podcast platform, with a VIP subscription for premium audiobooks, courses, and ad-free listening.",
    "pricing": "\u00a525/month to \u00a5238/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "qidian",
    "name": "Qidian",
    "category": "entertainment",
    "description": "Qidian is China's largest web novel platform, with a VIP subscription for unlocking premium chapters and early access.",
    "pricing": "\u00a515/month to \u00a599/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "kugou-music",
    "name": "Kugou Music",
    "category": "entertainment",
    "description": "Kugou Music is a popular Chinese music streaming app with a VIP plan for lossless audio, downloads, and ad-free listening.",
    "pricing": "\u00a515/month to \u00a5118/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "vidio-premier",
    "name": "Vidio Premier",
    "category": "entertainment",
    "description": "Vidio Premier is an Indonesian streaming service with international films, series, live football, and local originals on a paid subscription.",
    "pricing": "Rp39,000/month to Rp399,000/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "rcti-plus",
    "name": "RCTI+",
    "category": "entertainment",
    "description": "RCTI+ is an Indonesian streaming platform with TV shows, films, and originals, plus a VIP tier for premium content.",
    "pricing": "Rp29,000/month to Rp279,000/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "wetv",
    "name": "WeTV",
    "category": "entertainment",
    "description": "WeTV is a Tencent-owned streaming service in Southeast Asia and India with Asian dramas, variety shows, and originals.",
    "pricing": "$5.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "joox-premium",
    "name": "JOOX",
    "category": "entertainment",
    "description": "JOOX is a music streaming service popular in Southeast Asia and Africa, with a VIP subscription for ad-free listening and downloads.",
    "pricing": "$2.99/month to $4.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "gojek-plus",
    "name": "Gojek Plus",
    "category": "lifestyle",
    "description": "Gojek Plus is an Indonesian super-app membership bundling ride discounts, food delivery perks, and partner offers.",
    "pricing": "Rp29,000/month to Rp99,000/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "grabunlimited",
    "name": "GrabUnlimited",
    "category": "lifestyle",
    "description": "GrabUnlimited is Grab's subscription in Southeast Asia with discounted rides, free food delivery, and partner perks across the Grab app.",
    "pricing": "$4.99/month to $9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "shopee-vip",
    "name": "Shopee VIP",
    "category": "lifestyle",
    "description": "Shopee VIP is a shopping membership in Southeast Asia with free shipping vouchers, exclusive deals, and cashback.",
    "pricing": "$3.99/month to $29.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "pandapro",
    "name": "foodpanda Pro",
    "category": "lifestyle",
    "description": "foodpanda Pro (pandapro) is a food delivery membership in Asia, Europe, and Pakistan with free delivery and exclusive discounts.",
    "pricing": "$3.99/month to $9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "disney-plus-hotstar",
    "name": "Disney+ Hotstar",
    "category": "entertainment",
    "description": "Disney+ Hotstar is a streaming service in Indonesia, Malaysia, Thailand, and India with Disney, Pixar, Marvel, sports, and local content.",
    "pricing": "$2.99/month to $8.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "mobile-legends-diamond-pass",
    "name": "Mobile Legends Diamond Pass",
    "category": "gaming",
    "description": "Mobile Legends: Bang Bang Diamond Pass is a monthly gaming subscription in Southeast Asia and South Asia with diamonds, skins, and rewards.",
    "pricing": "$9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "genshin-welkin-moon",
    "name": "Genshin Impact Welkin Moon",
    "category": "gaming",
    "description": "Welkin Moon is a monthly subscription in Genshin Impact that grants Genesis Crystals and daily Primogems on login.",
    "pricing": "$4.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "viusasa",
    "name": "Viusasa",
    "category": "entertainment",
    "description": "Viusasa is a Kenyan streaming and video-on-demand service with local content, movies, and educational videos on a paid subscription.",
    "pricing": "KES 50/day to KES 1,000/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "globoplay",
    "name": "Globoplay",
    "category": "entertainment",
    "description": "Globoplay is Brazil's leading streaming service from TV Globo with novelas, series, films, reality shows, and live channels.",
    "pricing": "R$19.90/month to R$59.90/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "telecine",
    "name": "Telecine",
    "category": "entertainment",
    "description": "Telecine is a Brazilian streaming service focused on Hollywood and Brazilian movies across multiple channels and on demand.",
    "pricing": "R$29.90/month to R$69.90/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "looke",
    "name": "Looke",
    "category": "entertainment",
    "description": "Looke is a Brazilian streaming service with movies, series, and children's content, often bundled with broadband or partner services.",
    "pricing": "R$16.90/month to R$39.90/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "premiere-brasil",
    "name": "Premiere",
    "category": "entertainment",
    "description": "Premiere is a Brazilian pay-per-view and streaming service for Brazilian football championships with monthly subscription options.",
    "pricing": "R$39.90/month to R$99.90/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "vix-premium",
    "name": "ViX Premium",
    "category": "entertainment",
    "description": "ViX Premium is a Spanish-language streaming service from TelevisaUnivision with telenovelas, films, and live channels for US Hispanic and Latin American audiences.",
    "pricing": "$6.99/month or $49.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "rappi-prime",
    "name": "Rappi Prime",
    "category": "lifestyle",
    "description": "Rappi Prime is a Latin American delivery membership with free delivery, discounts on rides, and partner benefits across Mexico, Brazil, Colombia, and more.",
    "pricing": "$4.99/month to $9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "meli-plus",
    "name": "Meli+",
    "category": "lifestyle",
    "description": "Meli+ is Mercado Livre's membership in Brazil and Latin America bundling free shipping, Disney+ and Deezer, and exclusive discounts.",
    "pricing": "R$19.90/month to R$49.90/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "nubank-ultravioleta",
    "name": "Nubank Ultravioleta",
    "category": "financial",
    "description": "Nubank Ultravioleta is the premium tier of Brazil's Nubank with cashback, higher limits, and exclusive benefits for a monthly fee.",
    "pricing": "R$49/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "claro-video",
    "name": "Claro Video",
    "category": "entertainment",
    "description": "Claro Video is a Latin American streaming service with movies, series, and live TV for Claro customers and standalone subscribers.",
    "pricing": "MXN 99/month to MXN 199/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "watch-it",
    "name": "Watch iT",
    "category": "entertainment",
    "description": "Watch iT is an Egyptian video-on-demand streaming service with Arabic films, series, and exclusives.",
    "pricing": "EGP 100/month to EGP 800/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "weyyak",
    "name": "Weyyak",
    "category": "entertainment",
    "description": "Weyyak is a Middle Eastern streaming platform focused on Arabic series, films, and originals, especially Khaleeji and Egyptian content.",
    "pricing": "$4.99/month to $39.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "iroko-tv",
    "name": "IrokoTV",
    "category": "entertainment",
    "description": "IrokoTV is a Nigerian streaming service dedicated to Nollywood films and African series with subscription and mobile plans.",
    "pricing": "$2.99/month to $7.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "afroland-tv",
    "name": "AfroLandTV",
    "category": "entertainment",
    "description": "AfroLandTV is a streaming service for African movies, series, and Nollywood content available in the US, UK, and Africa.",
    "pricing": "$3.99/month to $34.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "azam-tv",
    "name": "Azam TV",
    "category": "entertainment",
    "description": "Azam TV is a pay-TV and streaming service in East Africa offering local channels, sports, movies, and religious programming.",
    "pricing": "TZS 10,000/month to TZS 45,000/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "m-kopa",
    "name": "M-KOPA",
    "category": "financial",
    "description": "M-KOPA is an African pay-as-you-go financing service for smartphones, solar systems, and appliances paid off through flexible mobile installments.",
    "pricing": "Weekly or monthly mobile payments",
    "billingCycle": "Weekly & Monthly"
  },
  {
    "slug": "sun-king",
    "name": "Sun King",
    "category": "financial",
    "description": "Sun King provides pay-as-you-go solar home systems and appliances across Africa with flexible mobile money payments.",
    "pricing": "Daily, weekly, or monthly payments",
    "billingCycle": "Flexible"
  },
  {
    "slug": "storytel",
    "name": "Storytel",
    "category": "entertainment",
    "description": "Storytel is an audiobook and ebook subscription service available across Europe, the Middle East, and Asia with unlimited listening plans.",
    "pricing": "$9.99/month to $14.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "blinkist",
    "name": "Blinkist",
    "category": "lifestyle",
    "description": "Blinkist is a nonfiction book summary subscription with short summaries of thousands of books in text and audio.",
    "pricing": "$15.99/month or $99.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "perlego",
    "name": "Perlego",
    "category": "lifestyle",
    "description": "Perlego is an online textbook and academic ebook subscription used by students in the UK, US, Australia, and Europe.",
    "pricing": "$12/month to $18/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "audiomack",
    "name": "Audiomack",
    "category": "entertainment",
    "description": "Audiomack is a free music streaming and discovery platform popular in Africa and the US, with a paid Premium tier for ad-free listening and offline downloads.",
    "pricing": "$4.99/month to $9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "hulu-japan",
    "name": "Hulu Japan",
    "category": "entertainment",
    "description": "Hulu Japan is a separate streaming service from Disney+ with international films, Japanese dramas, and live TV on monthly plans.",
    "pricing": "\u00a51,026/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "u-next",
    "name": "U-NEXT",
    "category": "entertainment",
    "description": "U-NEXT is a major Japanese streaming service with films, anime, dramas, live TV, and monthly points for rentals.",
    "pricing": "\u00a52,189/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "abema-premium",
    "name": "ABEMA Premium",
    "category": "entertainment",
    "description": "ABEMA Premium is the paid tier of Japan's ABEMA streaming platform with ad-free viewing, exclusive channels, and downloads.",
    "pricing": "\u00a51,300/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "niconico-premium",
    "name": "Niconico Premium",
    "category": "entertainment",
    "description": "Niconico Premium is the paid membership of Japan's Niconico video platform, adding higher quality, ad-free viewing, and extra storage.",
    "pricing": "\u00a5550/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "d-anime-store",
    "name": "d Anime Store",
    "category": "entertainment",
    "description": "d Anime Store is a Japanese anime streaming subscription with simulcasts, unlimited viewing, and offline downloads.",
    "pricing": "\u00a5550/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "line-music",
    "name": "LINE Music",
    "category": "entertainment",
    "description": "LINE Music is a Japanese music streaming service with a premium subscription for ad-free listening and downloads.",
    "pricing": "\u00a5980/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "awa",
    "name": "AWA",
    "category": "entertainment",
    "description": "AWA is a Japanese music streaming subscription with a large catalog, offline playback, and high-quality audio.",
    "pricing": "\u00a5980/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "cookpad-premium",
    "name": "Cookpad Premium",
    "category": "lifestyle",
    "description": "Cookpad Premium is a recipe subscription popular in Japan and globally, removing ads and unlocking premium recipes and features.",
    "pricing": "\u00a5480/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "coupang-wow",
    "name": "Coupang WOW",
    "category": "lifestyle",
    "description": "Coupang WOW is the membership for South Korea's Coupang e-commerce platform, offering free next-day delivery, returns, and streaming perks.",
    "pricing": "\u20a97,890/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "melon",
    "name": "Melon",
    "category": "entertainment",
    "description": "Melon is a major South Korean music streaming service with a monthly subscription for unlimited streaming and downloads.",
    "pricing": "\u20a910,900/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "genie-music",
    "name": "Genie Music",
    "category": "entertainment",
    "description": "Genie Music is a South Korean music streaming platform with monthly subscription plans for ad-free listening and downloads.",
    "pricing": "\u20a910,500/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "flo-music",
    "name": "FLO Music",
    "category": "entertainment",
    "description": "FLO is a South Korean music streaming service from SK Telecom with high-quality audio and monthly subscription plans.",
    "pricing": "\u20a99,900/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "wavve",
    "name": "Wavve",
    "category": "entertainment",
    "description": "Wavve is a South Korean streaming service from SK Telecom, KBS, MBC, and SBS with dramas, variety shows, and live TV.",
    "pricing": "\u20a99,900/month to \u20a913,900/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "tving",
    "name": "TVING",
    "category": "entertainment",
    "description": "TVING is a South Korean streaming platform with dramas, variety shows, sports, and originals from CJ ENM.",
    "pricing": "\u20a97,900/month to \u20a913,900/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "watcha",
    "name": "Watcha",
    "category": "entertainment",
    "description": "Watcha is a South Korean streaming service with films, series, and original content on monthly subscriptions.",
    "pricing": "\u20a97,900/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "naver-plus",
    "name": "Naver Plus Membership",
    "category": "lifestyle",
    "description": "Naver Plus Membership is a South Korean subscription bundling Naver services, Webtoon, VIBE music, and shopping benefits.",
    "pricing": "\u20a94,900/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "wow-tv-de",
    "name": "WOW (Germany)",
    "category": "entertainment",
    "description": "WOW is Sky Deutschland's streaming service with films, series, sport, and live TV on flexible monthly subscriptions.",
    "pricing": "\u20ac9.99/month to \u20ac39.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "rtl-plus",
    "name": "RTL+",
    "category": "entertainment",
    "description": "RTL+ is Germany's streaming service with TV shows, films, originals, and music on paid subscription tiers.",
    "pricing": "\u20ac6.99/month to \u20ac19.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "joyn-plus",
    "name": "Joyn Plus+",
    "category": "entertainment",
    "description": "Joyn Plus+ is the paid tier of Germany's Joyn streaming platform, adding ad-free viewing, more channels, and exclusives.",
    "pricing": "\u20ac6.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "spiegel-plus",
    "name": "DER SPIEGEL+",
    "category": "lifestyle",
    "description": "DER SPIEGEL+ is the paid digital subscription to Germany's Der Spiegel news magazine with unlimited articles and app access.",
    "pricing": "\u20ac24.99/month or \u20ac199/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "zeit-online",
    "name": "DIE ZEIT",
    "category": "lifestyle",
    "description": "DIE ZEIT digital subscription provides access to Germany's weekly newspaper, archive, and premium content.",
    "pricing": "\u20ac7.99/month to \u20ac12.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "faz-plus",
    "name": "FAZ+",
    "category": "lifestyle",
    "description": "FAZ+ is the paid subscription to Germany's Frankfurter Allgemeine Zeitung with unlimited news, analysis, and apps.",
    "pricing": "\u20ac12.99/month to \u20ac49.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "bild-plus",
    "name": "Bild+",
    "category": "lifestyle",
    "description": "Bild+ is the paid subscription to Bild, Germany's largest news brand, adding ad-free reading and premium content.",
    "pricing": "\u20ac4.99/month to \u20ac14.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "bahncard-25",
    "name": "BahnCard 25",
    "category": "lifestyle",
    "description": "BahnCard 25 is Deutsche Bahn's discount card giving 25% off train tickets in Germany for a year or three months.",
    "pricing": "\u20ac59.90/year (2nd class) to \u20ac124/year (1st class)",
    "billingCycle": "Annual"
  },
  {
    "slug": "deutschlandticket",
    "name": "Deutschlandticket",
    "category": "lifestyle",
    "description": "The Deutschlandticket is a monthly public transport pass valid on regional trains and local transit across Germany.",
    "pricing": "\u20ac58/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "tf1-plus",
    "name": "TF1+ Premium",
    "category": "entertainment",
    "description": "TF1+ Premium is the ad-free paid tier of France's TF1 streaming service with films, series, and replay content.",
    "pricing": "\u20ac5.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "m6-plus",
    "name": "M6+ Extra",
    "category": "entertainment",
    "description": "M6+ Extra is the paid ad-free tier of France's M6 streaming platform with replays, series, and exclusives.",
    "pricing": "\u20ac4.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "le-monde",
    "name": "Le Monde",
    "category": "lifestyle",
    "description": "Le Monde digital subscription gives unlimited access to the French daily newspaper, analysis, and apps.",
    "pricing": "\u20ac11.99/month to \u20ac19.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "le-figaro",
    "name": "Le Figaro",
    "category": "lifestyle",
    "description": "Le Figaro premium subscription provides unlimited access to French news, opinion, and Figaro apps.",
    "pricing": "\u20ac9.90/month to \u20ac19.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "mediapart",
    "name": "Mediapart",
    "category": "lifestyle",
    "description": "Mediapart is an independent French investigative news subscription with no advertising and full archive access.",
    "pricing": "\u20ac11.99/month or \u20ac110/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "mediaset-infinity",
    "name": "Mediaset Infinity+",
    "category": "entertainment",
    "description": "Mediaset Infinity+ is the paid tier of Italy's Mediaset streaming service with films, series, and ad-free viewing.",
    "pricing": "\u20ac7.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "corriere-della-sera",
    "name": "Corriere della Sera",
    "category": "lifestyle",
    "description": "Corriere della Sera digital subscription provides unlimited Italian news, analysis, and the newspaper archive.",
    "pricing": "\u20ac9.99/month to \u20ac49.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "il-sole-24-ore",
    "name": "Il Sole 24 Ore",
    "category": "lifestyle",
    "description": "Il Sole 24 Ore subscription gives access to Italy's leading business and financial newspaper and digital tools.",
    "pricing": "\u20ac19.99/month to \u20ac199/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "movistar-plus",
    "name": "Movistar Plus+",
    "category": "entertainment",
    "description": "Movistar Plus+ is Spain's pay-TV and streaming service with football, films, series, and exclusive Spanish originals.",
    "pricing": "\u20ac9.99/month to \u20ac45/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "atresplayer-premium",
    "name": "Atresplayer Premium",
    "category": "entertainment",
    "description": "Atresplayer Premium is a Spanish streaming service with series, films, and originals from Atresmedia.",
    "pricing": "\u20ac4.99/month to \u20ac9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "mitele-plus",
    "name": "Mitele Plus",
    "category": "entertainment",
    "description": "Mitele Plus is the paid streaming tier from Spain's Mediaset with live channels, films, and exclusive content.",
    "pricing": "\u20ac4.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "el-pais-plus",
    "name": "El Pa\u00eds+",
    "category": "lifestyle",
    "description": "El Pa\u00eds+ is the digital subscription to Spain's leading newspaper with unlimited articles, analysis, and apps.",
    "pricing": "\u20ac1.99/month (intro) to \u20ac12/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "blutv",
    "name": "BluTV",
    "category": "entertainment",
    "description": "BluTV is a Turkish streaming service with original series, films, and exclusives on monthly plans.",
    "pricing": "\u20ba129/month to \u20ba299/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "exxen",
    "name": "Exxen",
    "category": "entertainment",
    "description": "Exxen is a Turkish streaming platform from Acun Medya with series, competition shows, and live content.",
    "pricing": "\u20ba89/month to \u20ba249/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "gain-turkey",
    "name": "Gain",
    "category": "entertainment",
    "description": "Gain is a Turkish digital streaming platform with original series and films on subscription plans.",
    "pricing": "\u20ba69/month to \u20ba199/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "tabii",
    "name": "tabii",
    "category": "entertainment",
    "description": "tabii is TRT's Turkish streaming platform with films, series, documentaries, and children's content.",
    "pricing": "\u20ba59/month to \u20ba199/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "player-poland",
    "name": "Player",
    "category": "entertainment",
    "description": "Player is a Polish streaming service with films, series, and originals from TVN and Warner Bros. Discovery.",
    "pricing": "PLN 29/month to PLN 49/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "tvp-vod",
    "name": "TVP VOD",
    "category": "entertainment",
    "description": "TVP VOD is the streaming service of Polish public broadcaster TVP with series, films, and live TV.",
    "pricing": "PLN 15/month to PLN 40/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "polsat-box-go",
    "name": "Polsat Box Go",
    "category": "entertainment",
    "description": "Polsat Box Go is a Polish streaming service with live TV, sports, films, and series on subscription plans.",
    "pricing": "PLN 30/month to PLN 60/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "allegro-smart",
    "name": "Allegro Smart!",
    "category": "lifestyle",
    "description": "Allegro Smart! is a Polish shopping membership with free delivery, free returns, and exclusive offers on Allegro.",
    "pricing": "PLN 10.99/month to PLN 59.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "empik-premium",
    "name": "Empik Premium",
    "category": "lifestyle",
    "description": "Empik Premium is a Polish subscription bundling ebooks, audiobooks, music, and discounts at Empik stores.",
    "pricing": "PLN 29.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "videoland",
    "name": "Videoland",
    "category": "entertainment",
    "description": "Videoland is a Dutch streaming service with films, series, and originals from RTL Nederland.",
    "pricing": "\u20ac9.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "nlziet",
    "name": "NLziet",
    "category": "entertainment",
    "description": "NLziet is a Dutch streaming bundle with TV shows and live channels from NPO, RTL, and SBS.",
    "pricing": "\u20ac8.95/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "npo-start-plus",
    "name": "NPO Start Plus",
    "category": "entertainment",
    "description": "NPO Start Plus is the paid tier of Dutch public broadcaster NPO's streaming service, adding extra series and offline viewing.",
    "pricing": "\u20ac2.95/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "bol-com-select",
    "name": "bol.com Select",
    "category": "lifestyle",
    "description": "bol.com Select is a Dutch and Belgian shopping membership with free delivery, same-day options, and exclusive deals.",
    "pricing": "\u20ac13.99/year",
    "billingCycle": "Annual"
  },
  {
    "slug": "viaplay",
    "name": "Viaplay",
    "category": "entertainment",
    "description": "Viaplay is a Nordic streaming service with films, series, and sports rights across the Nordics and select international markets.",
    "pricing": "\u20ac14.99/month to \u20ac44.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "apple-one",
    "name": "Apple One",
    "category": "entertainment",
    "description": "Apple One bundles Apple Music, iCloud+, Apple TV+, Apple Arcade, and more into one subscription at a lower combined price.",
    "pricing": "$19.95/month (Individual) to $37.95/month (Premier)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "qobuz",
    "name": "Qobuz",
    "category": "entertainment",
    "description": "Qobuz is a high-resolution music streaming service for audiophiles with lossless and hi-res audio and downloads.",
    "pricing": "$10.83/month to $14.99/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "oreilly-learning",
    "name": "O'Reilly Learning",
    "category": "tech",
    "description": "O'Reilly Learning is a tech and business learning subscription with ebooks, courses, and live training from industry experts.",
    "pricing": "$49/month",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "pluralsight",
    "name": "Pluralsight",
    "category": "tech",
    "description": "Pluralsight is a technology skills platform with courses, labs, and skill assessments for developers and IT teams.",
    "pricing": "$29/month (Starter) to $45/month (Standard)",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "tinder-gold",
    "name": "Tinder Gold",
    "category": "lifestyle",
    "description": "Tinder Gold is a dating app subscription that shows who likes you, adds unlimited swipes, and boosts your profile visibility.",
    "pricing": "$19.99/month to $39.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "bumble-premium",
    "name": "Bumble Premium",
    "category": "lifestyle",
    "description": "Bumble Premium adds unlimited swipes, advanced filters, and incognito mode for the Bumble dating app.",
    "pricing": "$24.99/month to $39.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "hinge-plus",
    "name": "Hinge+",
    "category": "lifestyle",
    "description": "Hinge+ is a dating app subscription with unlimited likes, advanced filters, and the ability to see who liked you.",
    "pricing": "$19.99/month to $39.99/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "reddit-premium",
    "name": "Reddit Premium",
    "category": "entertainment",
    "description": "Reddit Premium is a subscription that removes ads, gives monthly coins, and unlocks exclusive subreddit features.",
    "pricing": "$5.99/month or $49.99/year",
    "billingCycle": "Monthly & Annual"
  },
  {
    "slug": "hellofresh",
    "name": "HelloFresh",
    "category": "lifestyle",
    "description": "HelloFresh is a meal-kit subscription delivering pre-portioned ingredients and recipes in the US, UK, Australia, and Europe.",
    "pricing": "$9.99\u2013$12.99 per serving",
    "billingCycle": "Weekly"
  },
  {
    "slug": "gousto",
    "name": "Gousto",
    "category": "lifestyle",
    "description": "Gousto is a UK meal-kit subscription with recipe boxes delivered weekly, often with intro discounts that renew at full price.",
    "pricing": "\u00a32.99\u2013\u00a34.49 per serving",
    "billingCycle": "Weekly"
  },
  {
    "slug": "blue-apron",
    "name": "Blue Apron",
    "category": "lifestyle",
    "description": "Blue Apron is a US meal-kit subscription delivering recipes and ingredients for home cooking on weekly plans.",
    "pricing": "$9.99\u2013$12.99 per serving",
    "billingCycle": "Weekly"
  },
  {
    "slug": "factor-meals",
    "name": "Factor",
    "category": "lifestyle",
    "description": "Factor is a US and Canada prepared-meal delivery subscription with fresh or frozen meals delivered weekly.",
    "pricing": "$11\u2013$15 per meal",
    "billingCycle": "Weekly"
  },
  {
    "slug": "daily-harvest",
    "name": "Daily Harvest",
    "category": "lifestyle",
    "description": "Daily Harvest is a US subscription for frozen smoothies, bowls, and plant-based meals delivered on a flexible schedule.",
    "pricing": "$6\u2013$10 per item",
    "billingCycle": "Weekly & Monthly"
  },
  {
    "slug": "ag1",
    "name": "AG1",
    "category": "lifestyle",
    "description": "AG1 (Athletic Greens) is a daily nutrition supplement subscription delivering greens powder and other foundational health products.",
    "pricing": "$79/month or $99/month (with extras)",
    "billingCycle": "Monthly"
  },
  {
    "slug": "huel",
    "name": "Huel",
    "category": "lifestyle",
    "description": "Huel is a nutrition subscription for meal replacement powders, ready-to-drink meals, and snacks delivered monthly.",
    "pricing": "$30\u2013$60 per bag",
    "billingCycle": "Monthly"
  },
  {
    "slug": "harrys",
    "name": "Harry's",
    "category": "lifestyle",
    "description": "Harry's is a men's grooming subscription delivering razor blades, shaving products, and skincare on a recurring schedule.",
    "pricing": "$10\u2013$30 per delivery",
    "billingCycle": "Monthly & Quarterly"
  },
  {
    "slug": "dollar-shave-club",
    "name": "Dollar Shave Club",
    "category": "lifestyle",
    "description": "Dollar Shave Club is a grooming subscription with razor refills, grooming products, and flexible delivery intervals.",
    "pricing": "$10\u2013$30 per delivery",
    "billingCycle": "Monthly & Quarterly"
  },
  {
    "slug": "barkbox",
    "name": "BarkBox",
    "category": "lifestyle",
    "description": "BarkBox is a dog toy and treat subscription box delivered monthly with themed toys and treats for dogs.",
    "pricing": "$23/month to $35/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "kiwico",
    "name": "KiwiCo",
    "category": "lifestyle",
    "description": "KiwiCo is a subscription box service for kids with hands-on science, engineering, art, and craft projects by age.",
    "pricing": "$19.95/month to $39.95/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "ipsy",
    "name": "IPSY",
    "category": "lifestyle",
    "description": "IPSY is a beauty subscription box sending monthly makeup and skincare samples or full-size products.",
    "pricing": "$14/month to $30/month",
    "billingCycle": "Monthly"
  },
  {
    "slug": "fabfitfun",
    "name": "FabFitFun",
    "category": "lifestyle",
    "description": "FabFitFun is a quarterly lifestyle subscription box with beauty, fitness, home, and fashion products.",
    "pricing": "$54.99/quarter to $219.99/year",
    "billingCycle": "Quarterly & Annual"
  },
  {
    "slug": "misfits-market",
    "name": "Misfits Market",
    "category": "lifestyle",
    "description": "Misfits Market is a US grocery delivery subscription offering organic produce and pantry items at discount prices.",
    "pricing": "$30\u2013$80 per order",
    "billingCycle": "Weekly & Biweekly"
  },
  {
    "slug": "stitch-fix",
    "name": "Stitch Fix",
    "category": "lifestyle",
    "description": "Stitch Fix is a personal styling subscription delivering curated clothing and accessories to keep what you like.",
    "pricing": "$20 styling fee (credited to purchase)",
    "billingCycle": "Flexible"
  },
  {
    "slug": "iheartradio-all-access",
    "name": "iHeartRadio All Access",
    "category": "entertainment",
    "description": "iHeartRadio All Access is a US music streaming subscription with on-demand songs, playlists, and offline listening.",
    "pricing": "$9.99/month",
    "billingCycle": "Monthly"
  }
];

export const globalSubscriptions = globalExtras.map(make);
