"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { CURRENCIES, money, num, type CurrencyCode } from "./calc";

const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5";
const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

type Row = { id: string; name: string; amount: string };

export default function CancellationSavingsCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [rows, setRows] = useState<Row[]>([
    { id: crypto.randomUUID(), name: "", amount: "" },
    { id: crypto.randomUUID(), name: "", amount: "" },
  ]);

  function addRow() {
    setRows((prev) => [...prev, { id: crypto.randomUUID(), name: "", amount: "" }]);
  }
  function removeRow(id: string) {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  }
  function update(id: string, patch: Partial<Row>) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  const filled = rows.filter((r) => r.name.trim() && num(r.amount) > 0);
  const monthly = filled.reduce((sum, r) => sum + num(r.amount), 0);
  const yearly = monthly * 12;
  const fiveYear = yearly * 5;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <p className="text-sm text-gray-600">Add the subscriptions you are thinking about canceling and their monthly price.</p>
        <select
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={currency}
          onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
          aria-label="Currency"
        >
          {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.id} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 bg-white rounded-xl border border-gray-200 p-3">
            <input
              type="text"
              placeholder="Subscription name (e.g. Netflix)"
              value={row.name}
              onChange={(e) => update(row.id, { name: e.target.value })}
              className={`${inputClass} flex-1`}
            />
            <div className="relative sm:w-40">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Monthly price"
                value={row.amount}
                onChange={(e) => update(row.id, { amount: e.target.value })}
                className={`${inputClass} pl-7`}
              />
            </div>
            <button
              type="button"
              onClick={() => removeRow(row.id)}
              className="self-end sm:self-auto p-2 text-gray-400 hover:text-gray-600"
              aria-label={`Remove ${row.name || "subscription"}`}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <button type="button" onClick={addRow} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700">
          <Plus size={16} /> Add another subscription
        </button>
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Monthly savings</p>
          <p className="text-3xl font-bold text-gray-900">{money(monthly, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Yearly savings</p>
          <p className="text-3xl font-bold text-gray-900">{money(yearly, currency)}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">5-year savings</p>
          <p className="text-3xl font-bold text-gray-900">{money(fiveYear, currency)}</p>
        </div>
      </div>
      <p className="mt-4 text-xs text-gray-500">
        Savings are estimates based on current prices. Cancel before your renewal date and watch for annual plans that cannot be refunded mid-term.
      </p>
    </div>
  );
}
