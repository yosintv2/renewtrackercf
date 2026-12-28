export type CurrencyCode = "USD" | "GBP" | "EUR" | "AUD" | "CAD";

export const CURRENCIES: { code: CurrencyCode; symbol: string; label: string }[] = [
  { code: "USD", symbol: "$", label: "USD ($)" },
  { code: "GBP", symbol: "£", label: "GBP (£)" },
  { code: "EUR", symbol: "€", label: "EUR (€)" },
  { code: "AUD", symbol: "A$", label: "AUD (A$)" },
  { code: "CAD", symbol: "C$", label: "CAD (C$)" },
];

export function currencySymbol(code: CurrencyCode): string {
  return CURRENCIES.find((c) => c.code === code)?.symbol ?? "$";
}

export function money(n: number, code: CurrencyCode = "USD"): string {
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(Number.isFinite(n) ? n : 0);
  return `${sign}${currencySymbol(code)}${abs.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function num(val: string): number {
  const n = parseFloat(val);
  return Number.isFinite(n) ? n : 0;
}

export function monthlyPaymentFor(principal: number, annualRatePct: number, months: number): number {
  if (principal <= 0 || months <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  if (r === 0) return principal / months;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

export type AmortizationResult = {
  basePayment: number;
  payment: number;
  totalInterest: number;
  totalPaid: number;
  monthsToPayoff: number;
  paidOff: boolean;
};

export function amortize(
  principal: number,
  annualRatePct: number,
  months: number,
  extraMonthly = 0
): AmortizationResult {
  const basePayment = monthlyPaymentFor(principal, annualRatePct, months);
  const payment = basePayment + Math.max(0, extraMonthly);
  if (principal <= 0) {
    return { basePayment: 0, payment: 0, totalInterest: 0, totalPaid: 0, monthsToPayoff: 0, paidOff: true };
  }
  const r = annualRatePct / 100 / 12;
  let balance = principal;
  let totalInterest = 0;
  let totalPaid = 0;
  let count = 0;
  const maxMonths = Math.max(months, 1) * 2 + 12;
  while (balance > 0.005 && count < maxMonths) {
    const interest = balance * r;
    let principalPart = payment - interest;
    if (principalPart <= 0) {
      return {
        basePayment,
        payment,
        totalInterest: Infinity,
        totalPaid: Infinity,
        monthsToPayoff: Infinity,
        paidOff: false,
      };
    }
    if (principalPart > balance) principalPart = balance;
    balance -= principalPart;
    totalInterest += interest;
    totalPaid += principalPart + interest;
    count += 1;
  }
  return {
    basePayment,
    payment,
    totalInterest,
    totalPaid,
    monthsToPayoff: count,
    paidOff: balance <= 0.01,
  };
}

export const inputClass =
  "w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
export const selectClass =
  "text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
export const cardClass = "bg-white border border-gray-200 rounded-xl p-5";
