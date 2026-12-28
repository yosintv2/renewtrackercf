"use client";

import { useMemo, useState } from "react";
import { CURRENCIES, money, num, type CurrencyCode } from "./calc";

const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5";
const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

export default function CostPerUseCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [price, setPrice] = useState("15.49");
  const [cycle, setCycle] = useState("monthly");
  const [uses, setUses] = useState("8");

  const result = useMemo(() => {
    const cost = Math.max(num(price), 0);
    const monthlyCost = cycle === "monthly" ? cost : cost / 12;
    const yearlyCost = monthlyCost * 12;
    const monthlyUses = Math.max(num(uses), 0);
    const yearlyUses = monthlyUses * 12;
    const costPerUse = yearlyUses > 0 ? yearlyCost / yearlyUses : 0;
    return { monthlyCost, yearlyCost, costPerUse, yearlyUses };
  }, [price, cycle, uses]);

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="cpu-currency">Currency</label>
          <select id="cpu-currency" className={selectClass} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="cpu-cycle">Billing cycle</label>
          <select id="cpu-cycle" className={selectClass} value={cycle} onChange={(e) => setCycle(e.target.value)}>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="cpu-price">Subscription price</label>
          <input id="cpu-price" type="number" min="0" step="0.01" className={inputClass} value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cpu-uses">Times used per month</label>
          <input id="cpu-uses" type="number" min="0" step="1" className={inputClass} value={uses} onChange={(e) => setUses(e.target.value)} />
        </div>
      </div>

      <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6 text-center">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Cost per use</p>
        {result.yearlyUses > 0 ? (
          <>
            <p className="text-4xl font-bold text-gray-900">{money(result.costPerUse, currency)}</p>
            <p className="text-sm text-gray-500 mt-2">
              Based on {result.yearlyUses} uses per year and {money(result.yearlyCost, currency)} annual cost.
            </p>
          </>
        ) : (
          <p className="text-lg font-semibold text-gray-900">Enter how many times you use it each month to calculate cost per use.</p>
        )}
      </div>

      <div className="mt-4 grid sm:grid-cols-2 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Monthly cost</p>
          <p className="text-xl font-bold text-gray-900">{money(result.monthlyCost, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Yearly cost</p>
          <p className="text-xl font-bold text-gray-900">{money(result.yearlyCost, currency)}</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-gray-500">
        Use this to judge whether a subscription earns its price. A high cost per use is a signal to downgrade, use a cheaper plan, or cancel.
      </p>
    </div>
  );
}
