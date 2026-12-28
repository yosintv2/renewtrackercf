"use client";

import { useMemo, useState } from "react";
import { CURRENCIES, money, num, type CurrencyCode } from "./calc";

const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5";
const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

export default function AnnualVsMonthlyCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [monthlyPrice, setMonthlyPrice] = useState("15.49");
  const [annualPrice, setAnnualPrice] = useState("149.99");

  const result = useMemo(() => {
    const monthly = Math.max(num(monthlyPrice), 0);
    const annual = Math.max(num(annualPrice), 0);
    const monthlyAnnualCost = monthly * 12;
    const savings = monthlyAnnualCost - annual;
    const savingsPct = monthlyAnnualCost > 0 ? (savings / monthlyAnnualCost) * 100 : 0;
    const monthlyEquivalent = annual / 12;
    const breakEvenMonths = monthly > 0 ? annual / monthly : 0;
    return { monthly, annual, monthlyAnnualCost, savings, savingsPct, monthlyEquivalent, breakEvenMonths };
  }, [monthlyPrice, annualPrice]);

  return (
    <div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className={labelClass} htmlFor="avm-currency">Currency</label>
          <select id="avm-currency" className={selectClass} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="avm-monthly">Monthly plan price</label>
          <input id="avm-monthly" type="number" min="0" step="0.01" className={inputClass} value={monthlyPrice} onChange={(e) => setMonthlyPrice(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="avm-annual">Annual plan price</label>
          <input id="avm-annual" type="number" min="0" step="0.01" className={inputClass} value={annualPrice} onChange={(e) => setAnnualPrice(e.target.value)} />
        </div>
      </div>

      <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6 text-center">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Annual plan savings</p>
        <p className="text-4xl font-bold text-gray-900">
          {result.savings >= 0 ? money(result.savings, currency) : `-${money(Math.abs(result.savings), currency)}`}
        </p>
        <p className="text-sm text-gray-500 mt-2">
          {result.savings >= 0
            ? `${result.savingsPct.toFixed(1)}% less than paying monthly (${money(result.monthlyAnnualCost, currency)}/year).`
            : `The annual plan costs ${money(Math.abs(result.savings), currency)} more per year than paying monthly.`}
        </p>
      </div>

      <div className="mt-4 grid sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Annual plan monthly equivalent</p>
          <p className="text-xl font-bold text-gray-900">{money(result.monthlyEquivalent, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Monthly plan yearly cost</p>
          <p className="text-xl font-bold text-gray-900">{money(result.monthlyAnnualCost, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Break-even point</p>
          <p className="text-xl font-bold text-gray-900">{result.monthly > 0 ? `${result.breakEvenMonths.toFixed(1)} months` : "—"}</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-gray-500">
        Annual plans only save money if you keep the service for the full year. If you may cancel sooner, monthly billing can cost less overall.
      </p>
    </div>
  );
}
