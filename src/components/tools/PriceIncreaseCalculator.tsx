"use client";

import { useMemo, useState } from "react";
import { CURRENCIES, money, num, type CurrencyCode } from "./calc";

const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5";
const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

export default function PriceIncreaseCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [current, setCurrent] = useState("12.99");
  const [next, setNext] = useState("15.99");
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");

  const result = useMemo(() => {
    const oldPrice = Math.max(num(current), 0);
    const newPrice = Math.max(num(next), 0);
    const diff = newPrice - oldPrice;
    const pct = oldPrice > 0 ? (diff / oldPrice) * 100 : 0;
    const perYearOld = cycle === "monthly" ? oldPrice * 12 : oldPrice;
    const perYearNew = cycle === "monthly" ? newPrice * 12 : newPrice;
    return { oldPrice, newPrice, diff, pct, perYearOld, perYearNew, extraPerYear: perYearNew - perYearOld };
  }, [current, next, cycle]);

  const isIncrease = result.diff > 0;
  const isSame = result.diff === 0;

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="pi-currency">Currency</label>
          <select id="pi-currency" className={selectClass} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="pi-cycle">Billing cycle</label>
          <select id="pi-cycle" className={selectClass} value={cycle} onChange={(e) => setCycle(e.target.value as "monthly" | "yearly")}>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="pi-current">Current price</label>
          <input id="pi-current" type="number" min="0" step="0.01" className={inputClass} value={current} onChange={(e) => setCurrent(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="pi-next">New price after renewal</label>
          <input id="pi-next" type="number" min="0" step="0.01" className={inputClass} value={next} onChange={(e) => setNext(e.target.value)} />
        </div>
      </div>

      <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6 text-center">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
          {isSame ? "Price change" : isIncrease ? "Price increase" : "Price decrease"}
        </p>
        <p className="text-4xl font-bold text-gray-900">
          {isSame ? "0%" : `${isIncrease ? "+" : "-"}${Math.abs(result.pct).toFixed(1)}%`}
        </p>
        <p className="text-sm text-gray-500 mt-2">
          {isSame
            ? `The price stays at ${money(result.oldPrice, currency)} per ${cycle === "monthly" ? "month" : "year"}.`
            : `${money(result.oldPrice, currency)} → ${money(result.newPrice, currency)} per ${cycle === "monthly" ? "month" : "year"} (${isIncrease ? "+" : "-"}${money(Math.abs(result.diff), currency)} each bill).`}
        </p>
      </div>

      <div className="mt-4 grid sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Old yearly cost</p>
          <p className="text-xl font-bold text-gray-900">{money(result.perYearOld, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">New yearly cost</p>
          <p className="text-xl font-bold text-gray-900">{money(result.perYearNew, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Extra per year</p>
          <p className="text-xl font-bold text-gray-900">{money(result.extraPerYear, currency)}</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-gray-500">
        Use this to check subscription, insurance, broadband, mobile, or software renewal notices. If the increase is large, compare alternatives before the renewal date.
      </p>
    </div>
  );
}
