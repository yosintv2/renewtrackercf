"use client";

import { useMemo, useState } from "react";
import { CURRENCIES, amortize, money, num, type CurrencyCode } from "./calc";

const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5";
const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

export default function LoanRepaymentCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [amount, setAmount] = useState("15000");
  const [rate, setRate] = useState("8.5");
  const [years, setYears] = useState("5");
  const [extra, setExtra] = useState("0");

  const result = useMemo(() => {
    const months = Math.max(Math.round(num(years) * 12), 1);
    return amortize(Math.max(num(amount), 0), num(rate), months, num(extra));
  }, [amount, rate, years, extra]);

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="lr-currency">Currency</label>
          <select id="lr-currency" className={selectClass} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="lr-amount">Loan amount</label>
          <input id="lr-amount" type="number" min="0" className={inputClass} value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="lr-rate">Annual interest rate (APR %)</label>
          <input id="lr-rate" type="number" min="0" step="0.01" className={inputClass} value={rate} onChange={(e) => setRate(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="lr-years">Term (years)</label>
          <input id="lr-years" type="number" min="1" max="40" className={inputClass} value={years} onChange={(e) => setYears(e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="lr-extra">Extra monthly payment (optional)</label>
          <input id="lr-extra" type="number" min="0" className={inputClass} value={extra} onChange={(e) => setExtra(e.target.value)} />
        </div>
      </div>

      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center sm:col-span-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Monthly payment</p>
          <p className="text-4xl font-bold text-gray-900">{money(result.basePayment, currency)}</p>
          {num(extra) > 0 && result.paidOff && (
            <p className="text-sm text-gray-500 mt-2">With extra payment: {money(result.payment, currency)}/mo · paid off in {result.monthsToPayoff} months</p>
          )}
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Total interest</p>
          <p className="text-xl font-bold text-gray-900">{Number.isFinite(result.totalInterest) ? money(result.totalInterest, currency) : "—"}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Total paid</p>
          <p className="text-xl font-bold text-gray-900">{Number.isFinite(result.totalPaid) ? money(result.totalPaid, currency) : "—"}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Payoff time</p>
          <p className="text-xl font-bold text-gray-900">{result.paidOff ? `${result.monthsToPayoff} mo` : "—"}</p>
        </div>
      </div>
    </div>
  );
}
