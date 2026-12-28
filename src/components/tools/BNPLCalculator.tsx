"use client";

import { useMemo, useState } from "react";
import { CURRENCIES, money, num, type CurrencyCode } from "./calc";

const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5";
const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

export default function BNPLCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [purchase, setPurchase] = useState("600");
  const [down, setDown] = useState("150");
  const [count, setCount] = useState("4");
  const [fee, setFee] = useState("0");

  const result = useMemo(() => {
    const total = Math.max(num(purchase), 0);
    const deposit = Math.min(Math.max(num(down), 0), total);
    const financed = total - deposit;
    const installmentCount = Math.max(Math.round(num(count)), 1);
    const feeAmount = financed * (Math.max(num(fee), 0) / 100);
    const perPayment = (financed + feeAmount) / installmentCount;
    return { total, deposit, financed, installmentCount, feeAmount, perPayment, totalCost: total + feeAmount };
  }, [purchase, down, count, fee]);

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="bnpl-currency">Currency</label>
          <select id="bnpl-currency" className={selectClass} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="bnpl-purchase">Purchase amount</label>
          <input id="bnpl-purchase" type="number" min="0" className={inputClass} value={purchase} onChange={(e) => setPurchase(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="bnpl-down">Down payment today</label>
          <input id="bnpl-down" type="number" min="0" className={inputClass} value={down} onChange={(e) => setDown(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="bnpl-count">Number of instalments</label>
          <select id="bnpl-count" className={selectClass} value={count} onChange={(e) => setCount(e.target.value)}>
            {["2", "3", "4", "6", "12"].map((n) => <option key={n} value={n}>{n} payments</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="bnpl-fee">Interest or fee (%) — use 0 for interest-free BNPL</label>
          <input id="bnpl-fee" type="number" min="0" step="0.01" className={inputClass} value={fee} onChange={(e) => setFee(e.target.value)} />
        </div>
      </div>

      <div className="mt-8 grid sm:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center sm:col-span-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Each instalment</p>
          <p className="text-4xl font-bold text-gray-900">{money(result.perPayment, currency)}</p>
          <p className="text-sm text-gray-500 mt-2">
            {money(result.deposit, currency)} today, then {result.installmentCount} payment{result.installmentCount === 1 ? "" : "s"}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Amount financed</p>
          <p className="text-xl font-bold text-gray-900">{money(result.financed, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Fees</p>
          <p className="text-xl font-bold text-gray-900">{money(result.feeAmount, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Total cost</p>
          <p className="text-xl font-bold text-gray-900">{money(result.totalCost, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Extra cost vs paying now</p>
          <p className="text-xl font-bold text-gray-900">{money(result.feeAmount, currency)}</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-gray-500">Most BNPL plans like Klarna, Afterpay, and Clearpay are interest-free when paid on time. Late fees and missed-payment charges are not included.</p>
    </div>
  );
}
