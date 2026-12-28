"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { CURRENCIES, money, num, type CurrencyCode } from "./calc";

type Preset = { name: string; slug: string; category: string; monthly: number };

const PRESETS: Preset[] = [
  { name: "Netflix", slug: "netflix", category: "Entertainment", monthly: 15.49 },
  { name: "Spotify", slug: "spotify", category: "Entertainment", monthly: 11.99 },
  { name: "Disney+", slug: "disney-plus", category: "Entertainment", monthly: 9.99 },
  { name: "YouTube Premium", slug: "youtube-premium", category: "Entertainment", monthly: 13.99 },
  { name: "Amazon Prime", slug: "amazon-prime", category: "Entertainment", monthly: 14.99 },
  { name: "Apple One", slug: "apple-one", category: "Entertainment", monthly: 19.95 },
  { name: "HBO Max", slug: "hbo-max", category: "Entertainment", monthly: 16.99 },
  { name: "Hulu", slug: "hulu", category: "Entertainment", monthly: 9.99 },
  { name: "Audible", slug: "audible", category: "Entertainment", monthly: 14.95 },
  { name: "Kindle Unlimited", slug: "kindle-unlimited", category: "Entertainment", monthly: 11.99 },
  { name: "ChatGPT Plus", slug: "chatgpt-plus", category: "Tech & Tools", monthly: 20 },
  { name: "Claude Pro", slug: "claude-pro", category: "Tech & Tools", monthly: 20 },
  { name: "Microsoft 365", slug: "microsoft-365", category: "Tech & Tools", monthly: 9.99 },
  { name: "Google One", slug: "google-one", category: "Tech & Tools", monthly: 2.99 },
  { name: "iCloud+", slug: "icloud-plus", category: "Tech & Tools", monthly: 2.99 },
  { name: "Adobe Creative Cloud", slug: "adobe-creative-cloud", category: "Tech & Tools", monthly: 59.99 },
  { name: "Canva Pro", slug: "canva-pro", category: "Tech & Tools", monthly: 15 },
  { name: "Notion", slug: "notion", category: "Tech & Tools", monthly: 10 },
  { name: "Dropbox", slug: "dropbox", category: "Tech & Tools", monthly: 11.99 },
  { name: "NordVPN", slug: "nordvpn", category: "Tech & Tools", monthly: 12.99 },
  { name: "1Password", slug: "1password", category: "Tech & Tools", monthly: 7.99 },
  { name: "Duolingo", slug: "duolingo-plus", category: "Lifestyle", monthly: 12.99 },
  { name: "MyFitnessPal", slug: "myfitnesspal-premium", category: "Lifestyle", monthly: 19.99 },
  { name: "Strava", slug: "strava", category: "Lifestyle", monthly: 11.99 },
  { name: "Calm", slug: "calm", category: "Lifestyle", monthly: 14.99 },
  { name: "Xbox Game Pass Ultimate", slug: "xbox-game-pass-ultimate", category: "Gaming", monthly: 19.99 },
  { name: "PlayStation Plus Extra", slug: "playstation-plus-extra", category: "Gaming", monthly: 14.99 },
  { name: "Nintendo Switch Online", slug: "nintendo-switch-online", category: "Gaming", monthly: 3.99 },
  { name: "EA Play", slug: "ea-play", category: "Gaming", monthly: 5.99 },
  { name: "DoorDash DashPass", slug: "doordash-dashpass", category: "Lifestyle", monthly: 9.99 },
  { name: "Uber One", slug: "uber-one", category: "Lifestyle", monthly: 9.99 },
  { name: "Walmart+", slug: "walmart-plus", category: "Lifestyle", monthly: 12.95 },
  { name: "Costco Gold Star", slug: "costco-membership", category: "Lifestyle", monthly: 5.42 },
  { name: "JioHotstar", slug: "jiohotstar", category: "Entertainment", monthly: 2.99 },
  { name: "Yandex Plus", slug: "yandex-plus", category: "Entertainment", monthly: 3.49 },
  { name: "Shahid VIP", slug: "shahid-vip", category: "Entertainment", monthly: 9.99 },
  { name: "Showmax", slug: "showmax", category: "Entertainment", monthly: 2.5 },
  { name: "Slack Pro", slug: "slack", category: "Communication", monthly: 7.25 },
  { name: "Zoom Pro", slug: "zoom", category: "Communication", monthly: 14.99 },
];

export default function SubscriptionStackCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [selected, setSelected] = useState<string[]>(["netflix", "spotify", "chatgpt-plus"]);
  const [custom, setCustom] = useState<{ id: string; name: string; amount: string }[]>([]);
  const [customName, setCustomName] = useState("");
  const [customAmount, setCustomAmount] = useState("");

  function toggle(slug: string) {
    setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }

  function addCustom() {
    if (!customName.trim() || !num(customAmount)) return;
    setCustom((prev) => [...prev, { id: crypto.randomUUID(), name: customName.trim(), amount: customAmount }]);
    setCustomName("");
    setCustomAmount("");
  }

  const activePresets = PRESETS.filter((p) => selected.includes(p.slug));
  const presetMonthly = activePresets.reduce((sum, p) => sum + p.monthly, 0);
  const customMonthly = custom.reduce((sum, c) => sum + num(c.amount), 0);
  const monthly = presetMonthly + customMonthly;
  const yearly = monthly * 12;

  const byCategory = useMemo(() => {
    const map = new Map<string, number>();
    activePresets.forEach((p) => map.set(p.category, (map.get(p.category) || 0) + p.monthly));
    if (customMonthly > 0) map.set("Custom / Other", (map.get("Custom / Other") || 0) + customMonthly);
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [activePresets, customMonthly]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <p className="text-sm text-gray-600">Select the services you pay for, or add a custom subscription.</p>
        <select
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={currency}
          onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
          aria-label="Currency"
        >
          {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-5">
        {PRESETS.map((p) => {
          const on = selected.includes(p.slug);
          return (
            <button
              key={p.slug}
              type="button"
              onClick={() => toggle(p.slug)}
              aria-pressed={on}
              className={`text-left flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                on ? "border-blue-500 bg-blue-50 text-blue-800" : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
              }`}
            >
              <span>
                <strong className="block font-semibold text-gray-900">{p.name}</strong>
                <span className="text-xs text-gray-500">{p.category}</span>
              </span>
              <span className="text-xs font-semibold whitespace-nowrap">{money(p.monthly, currency)}/mo</span>
            </button>
          );
        })}
      </div>

      <div className="border-t border-gray-200 pt-4 mb-4">
        <p className="text-sm font-semibold text-gray-900 mb-2">Add a custom subscription</p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Service name"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="Monthly price"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            className="sm:w-40 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="button"
            onClick={addCustom}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={15} /> Add
          </button>
        </div>
        {custom.length > 0 && (
          <div className="mt-3 space-y-2">
            {custom.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm">
                <span className="font-medium text-gray-900">{c.name}</span>
                <span className="flex items-center gap-3">
                  <span className="text-gray-600">{money(num(c.amount), currency)}/mo</span>
                  <button
                    type="button"
                    aria-label={`Remove ${c.name}`}
                    onClick={() => setCustom((prev) => prev.filter((x) => x.id !== c.id))}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <Trash2 size={15} />
                  </button>
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Monthly total</p>
          <p className="text-3xl font-bold text-gray-900">{money(monthly, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Yearly total</p>
          <p className="text-3xl font-bold text-gray-900">{money(yearly, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Services selected</p>
          <p className="text-3xl font-bold text-gray-900">{activePresets.length + custom.length}</p>
        </div>
      </div>

      {byCategory.length > 0 && (
        <div className="mt-4 bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm font-semibold text-gray-900 mb-3">Monthly spend by category</p>
          <div className="space-y-2">
            {byCategory.map(([cat, amount]) => (
              <div key={cat} className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{cat}</span>
                <span className="font-semibold text-gray-900">{money(amount, currency)}/mo</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <p className="mt-4 text-xs text-gray-500">
        Preset prices are typical US monthly rates for illustration. For exact pricing and plan details, open the matching track guide.
      </p>
    </div>
  );
}
