"use client";

import { useMemo, useState } from "react";
import { CURRENCIES, money, num, type CurrencyCode } from "./calc";

const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5";
const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

export default function FamilyPlanSplitCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [planPrice, setPlanPrice] = useState("22.99");
  const [cycle, setCycle] = useState("monthly");
  const [members, setMembers] = useState("5");
  const [individualPrice, setIndividualPrice] = useState("15.99");

  const result = useMemo(() => {
    const planMonthly = cycle === "monthly" ? Math.max(num(planPrice), 0) : Math.max(num(planPrice), 0) / 12;
    const count = Math.max(Math.round(num(members)), 1);
    const perPersonMonthly = planMonthly / count;
    const individualMonthlyTotal = Math.max(num(individualPrice), 0) * count;
    const savingsMonthly = individualMonthlyTotal - planMonthly;
    return {
      planMonthly,
      planYearly: planMonthly * 12,
      count,
      perPersonMonthly,
      perPersonYearly: perPersonMonthly * 12,
      individualMonthlyTotal,
      savingsMonthly,
      savingsYearly: savingsMonthly * 12,
    };
  }, [planPrice, cycle, members, individualPrice]);

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="fp-currency">Currency</label>
          <select id="fp-currency" className={selectClass} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="fp-cycle">Family plan billing cycle</label>
          <select id="fp-cycle" className={selectClass} value={cycle} onChange={(e) => setCycle(e.target.value)}>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="fp-price">Family plan total price</label>
          <input id="fp-price" type="number" min="0" step="0.01" className={inputClass} value={planPrice} onChange={(e) => setPlanPrice(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="fp-members">People sharing the plan</label>
          <input id="fp-members" type="number" min="1" step="1" className={inputClass} value={members} onChange={(e) => setMembers(e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="fp-individual">Individual plan price per person (monthly)</label>
          <input id="fp-individual" type="number" min="0" step="0.01" className={inputClass} value={individualPrice} onChange={(e) => setIndividualPrice(e.target.value)} />
        </div>
      </div>

      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Cost per person</p>
          <p className="text-3xl font-bold text-gray-900">{money(result.perPersonMonthly, currency)}</p>
          <p className="text-xs text-gray-500 mt-1">per month</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Family plan yearly</p>
          <p className="text-3xl font-bold text-gray-900">{money(result.planYearly, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Savings vs individual</p>
          <p className="text-3xl font-bold text-gray-900">{money(result.savingsMonthly, currency)}</p>
          <p className="text-xs text-gray-500 mt-1">{money(result.savingsYearly, currency)} per year</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-gray-500">
        Compare family, duo, student, and individual plans on each service's track page before switching. Some plans limit simultaneous streams or locations.
      </p>
    </div>
  );
}
