"use client";

import { useMemo, useState } from "react";

const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5";
const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

function fmtDate(d: Date) {
  return d.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
}

function addCycle(date: Date, cycle: string, n: number) {
  const d = new Date(date);
  if (cycle === "weekly") d.setDate(d.getDate() + 7 * n);
  else if (cycle === "monthly") d.setMonth(d.getMonth() + n);
  else if (cycle === "quarterly") d.setMonth(d.getMonth() + 3 * n);
  else d.setFullYear(d.getFullYear() + n);
  return d;
}

export default function NextRenewalDateCalculator() {
  const today = new Date();
  const defaultDate = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate());
  const toInput = (d: Date) => d.toISOString().slice(0, 10);
  const [start, setStart] = useState(toInput(defaultDate));
  const [cycle, setCycle] = useState("monthly");
  const [reminderDays, setReminderDays] = useState("7");

  const result = useMemo(() => {
    const base = new Date(start + "T00:00:00");
    if (isNaN(base.getTime())) return null;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const dates: Date[] = [];
    let candidate = new Date(base);
    let guard = 0;
    while (candidate < now && guard < 600) {
      candidate = addCycle(candidate, cycle, 1);
      guard += 1;
    }
    for (let i = 0; i < 4; i++) dates.push(addCycle(candidate, cycle, i));
    const next = dates[0];
    const reminder = new Date(next);
    reminder.setDate(reminder.getDate() - Math.max(Math.round(parseFloat(reminderDays) || 0), 0));
    const daysUntil = Math.ceil((next.getTime() - now.getTime()) / 86400000);
    return { dates, next, reminder, daysUntil };
  }, [start, cycle, reminderDays]);

  return (
    <div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className={labelClass} htmlFor="nrd-date">Next billing date</label>
          <input id="nrd-date" type="date" className={inputClass} value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
        <div>
          <label className={labelClass} htmlFor="nrd-cycle">Billing cycle</label>
          <select id="nrd-cycle" className={selectClass} value={cycle} onChange={(e) => setCycle(e.target.value)}>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="nrd-reminder">Remind me (days before)</label>
          <input id="nrd-reminder" type="number" min="0" max="90" className={inputClass} value={reminderDays} onChange={(e) => setReminderDays(e.target.value)} />
        </div>
      </div>

      {result && (
        <>
          <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6 text-center">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Next renewal</p>
            <p className="text-3xl font-bold text-gray-900">{fmtDate(result.next)}</p>
            <p className="text-sm text-gray-500 mt-2">
              {result.daysUntil === 0 ? "Due today" : `${result.daysUntil} day${result.daysUntil === 1 ? "" : "s"} from today`} · Set a reminder for <strong className="text-gray-900">{fmtDate(result.reminder)}</strong>
            </p>
          </div>

          <div className="mt-4 bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-sm font-semibold text-gray-900 mb-3">Upcoming renewal dates</p>
            <ol className="space-y-2 text-sm text-gray-700">
              {result.dates.map((d, i) => (
                <li key={i} className="flex items-center justify-between gap-3 border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                  <span className="text-gray-500">Renewal {i + 1}</span>
                  <span className="font-semibold text-gray-900">{fmtDate(d)}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-4 text-xs text-gray-500">
            Renewal dates can shift if a provider bills on the same day each month. For free trials, enter the trial end date and choose the billing cycle that starts after it.
          </p>
        </>
      )}
    </div>
  );
}
