"use client";

import { useMemo, useState } from "react";
import { CURRENCIES, money, num, type CurrencyCode } from "./calc";

const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5";
const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

function payoff(balance: number, aprPct: number, payment: number) {
  if (balance <= 0) return { months: 0, interest: 0, total: 0, ok: true };
  const r = aprPct / 100 / 12;
  if (payment <= balance * r) return { months: Infinity, interest: Infinity, total: Infinity, ok: false };
  let bal = balance;
  let interest = 0;
  let total = 0;
  let months = 0;
  while (bal > 0.005 && months < 1200) {
    const i = bal * r;
    const principal = Math.min(payment - i, bal);
    bal -= principal;
    interest += i;
    total += principal + i;
    months += 1;
  }
  return { months, interest, total, ok: bal <= 0.01 };
}

export default function CreditCardPayoffCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [balance, setBalance] = useState("5000");
  const [apr, setApr] = useState("22.9");
  const [payment, setPayment] = useState("200");

  const result = useMemo(() => {
    const bal = Math.max(num(balance), 0);
    const rate = num(apr);
    const chosen = payoff(bal, rate, Math.max(num(payment), 0));
    const minPayment = Math.max(bal * 0.02, 25);
    const minimum = payoff(bal, rate, minPayment);
    const threeYearPayment = bal > 0 ? (() => {
      const r = rate / 100 / 12;
      const f = Math.pow(1 + r, 36);
      return r === 0 ? bal / 36 : (bal * r * f) / (f - 1);
    })() : 0;
    const threeYear = payoff(bal, rate, threeYearPayment);
    return { chosen, minimum, minPayment: Math.min(minPayment, bal), threeYearPayment, threeYear };
  }, [balance, apr, payment]);

  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="cc-currency">Currency</label>
          <select id="cc-currency" className={selectClass} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="cc-balance">Card balance</label>
          <input id="cc-balance" type="number" min="0" className={inputClass} value={balance} onChange={(e) => setBalance(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cc-apr">APR (%)</label>
          <input id="cc-apr" type="number" min="0" step="0.01" className={inputClass} value={apr} onChange={(e) => setApr(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cc-payment">Monthly payment</label>
          <input id="cc-payment" type="number" min="0" className={inputClass} value={payment} onChange={(e) => setPayment(e.target.value)} />
        </div>
      </div>

      <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6 text-center">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Time to pay off</p>
        {result.chosen.ok ? (
          <>
            <p className="text-4xl font-bold text-gray-900">{result.chosen.months} months</p>
            <p className="text-sm text-gray-500 mt-2">
              Total interest: <strong className="text-gray-900">{money(result.chosen.interest, currency)}</strong> · Total paid: <strong className="text-gray-900">{money(result.chosen.total, currency)}</strong>
            </p>
          </>
        ) : (
          <p className="text-lg font-semibold text-gray-900">Your payment is too low to cover monthly interest. Increase your monthly payment to start reducing the balance.</p>
        )}
      </div>

      <div className="mt-4 grid sm:grid-cols-2 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Pay 2% minimum ({money(result.minPayment, currency)}/mo)</p>
          {result.minimum.ok ? (
            <p className="text-sm text-gray-700">
              Takes <strong>{result.minimum.months} months</strong> and costs <strong>{money(result.minimum.interest, currency)}</strong> in interest.
            </p>
          ) : (
            <p className="text-sm text-gray-700">Minimum payments barely cover interest at this APR.</p>
          )}
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Pay off in 3 years</p>
          <p className="text-sm text-gray-700">
            Pay <strong>{money(result.threeYearPayment, currency)}/mo</strong> to clear the balance in 36 months, costing <strong>{money(result.threeYear.interest, currency)}</strong> in interest.
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs text-gray-500">Estimates assume a fixed APR and no new purchases or fees. Minimum payment rules vary by issuer.</p>
    </div>
  );
}
