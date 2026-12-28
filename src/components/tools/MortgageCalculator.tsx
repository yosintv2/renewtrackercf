"use client";

import { useMemo, useState } from "react";
import { CURRENCIES, amortize, money, num, type CurrencyCode } from "./calc";

const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5";
const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

export default function MortgageCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [price, setPrice] = useState("450000");
  const [down, setDown] = useState("90000");
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState("30");
  const [extra, setExtra] = useState("0");

  const result = useMemo(() => {
    const p = Math.max(num(price) - num(down), 0);
    const termMonths = Math.max(Math.round(num(years) * 12), 1);
    const amortized = amortize(p, num(rate), termMonths, num(extra));
    const downPct = num(price) > 0 ? (num(down) / num(price)) * 100 : 0;
    return { principal: p, downPct, ...amortized };
  }, [price, down, rate, years, extra]);

  const yearsSaved = Math.max(0, Math.round(num(years) * 12 - result.monthsToPayoff));

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="mc-currency">Currency</label>
          <select id="mc-currency" className={selectClass} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="mc-price">Home price</label>
          <input id="mc-price" type="number" min="0" className={inputClass} value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="mc-down">Down payment</label>
          <input id="mc-down" type="number" min="0" className={inputClass} value={down} onChange={(e) => setDown(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="mc-rate">Interest rate (% per year)</label>
          <input id="mc-rate" type="number" min="0" step="0.01" className={inputClass} value={rate} onChange={(e) => setRate(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="mc-years">Loan term (years)</label>
          <input id="mc-years" type="number" min="1" max="40" className={inputClass} value={years} onChange={(e) => setYears(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="mc-extra">Extra monthly payment (optional)</label>
          <input id="mc-extra" type="number" min="0" className={inputClass} value={extra} onChange={(e) => setExtra(e.target.value)} />
        </div>
      </div>

      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center sm:col-span-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Estimated monthly payment</p>
          <p className="text-4xl font-bold text-gray-900">{money(result.basePayment, currency)}</p>
          <p className="text-sm text-gray-500 mt-2">
            {money(result.principal, currency)} loan · {result.downPct.toFixed(1)}% down · {years} year term
          </p>
          {num(extra) > 0 && result.paidOff && (
            <p className="text-sm font-medium text-blue-600 mt-2">
              With {money(num(extra), currency)} extra: {money(result.payment, currency)}/mo, paid off {yearsSaved} month{yearsSaved === 1 ? "" : "s"} early
            </p>
          )}
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Loan amount</p>
          <p className="text-2xl font-bold text-gray-900">{money(result.principal, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Total interest</p>
          <p className="text-2xl font-bold text-gray-900">{Number.isFinite(result.totalInterest) ? money(result.totalInterest, currency) : "—"}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Total cost</p>
          <p className="text-2xl font-bold text-gray-900">{Number.isFinite(result.totalPaid) ? money(result.totalPaid + num(down), currency) : "—"}</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-gray-500">
        Estimate covers principal and interest only. Property taxes, home insurance, mortgage insurance, and lender fees vary by location and are not included.
      </p>
    </div>
  );
}
