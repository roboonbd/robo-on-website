"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { monthTotals, taka, today, type Account, type FinanceEntry } from "@/lib/finance";
import { profitColour } from "./FinanceUI";

const monthName = (month: string, style: "short" | "long") =>
  new Date(`${month}-01T00:00:00`).toLocaleDateString("en-GB", { month: style });

/** Rounds the top of the chart up to a tidy figure */
function niceMax(value: number) {
  if (value <= 0) return 1000;
  const unit = 10 ** Math.floor(Math.log10(value));
  return [1, 2, 4, 5, 10].map((n) => n * unit).find((n) => n >= value) ?? value;
}

export default function MonthlyIncome({ accounts, entries, open }: { accounts: Account[]; entries: FinanceEntry[]; open: (id: string) => void }) {
  const thisMonth = today().slice(0, 7);
  const [selected, setSelected] = useState(thisMonth);
  const year = selected.slice(0, 4);

  const months = Array.from({ length: 12 }, (_, i) => monthTotals(entries, `${year}-${String(i + 1).padStart(2, "0")}`));
  const current = months.find((m) => m.month === selected) ?? months[0];
  const max = niceMax(Math.max(...months.map((m) => m.received)));
  const yearReceived = months.reduce((sum, m) => sum + m.received, 0);
  const names = new Map(accounts.map((a) => [a.project.id, a.project.name]));
  const active = months.filter((m) => m.received > 0 || m.spent > 0).reverse();

  const changeYear = (by: number) => {
    const next = String(Number(year) + by);
    setSelected(next === thisMonth.slice(0, 4) ? thisMonth : `${next}-${by < 0 ? "12" : "01"}`);
  };

  return (
    <section className="card rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold text-navy">Monthly project income</h2>
          <p className="text-sm text-grey">{taka(yearReceived)} received in {year}. Choose a month to see its projects.</p>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => changeYear(-1)} aria-label="Previous year" className="p-2.5 rounded-full border border-rule text-navy hover:bg-primary/10"><ChevronLeft size={18} /></button>
          <span className="w-14 text-center font-semibold text-navy tabular-nums">{year}</span>
          <button onClick={() => changeYear(1)} disabled={year >= thisMonth.slice(0, 4)} aria-label="Next year" className="p-2.5 rounded-full border border-rule text-navy hover:bg-primary/10 disabled:opacity-40"><ChevronRight size={18} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 min-w-0">
          <div className="relative pt-7">
            {[1, 0.5].map((part) => (
              <div key={part} aria-hidden className="absolute inset-x-0 border-t border-rule" style={{ top: `${28 + 180 * (1 - part)}px` }}>
                <span className="absolute left-0 bottom-0.5 text-xs text-grey tabular-nums">{taka(max * part)}</span>
              </div>
            ))}
            <div className="relative grid grid-cols-12 border-b border-navy/40">
              {months.map((m) => {
                const chosen = m.month === selected;
                return (
                  <button key={m.month} onClick={() => setSelected(m.month)} aria-pressed={chosen}
                    aria-label={`${monthName(m.month, "long")} ${year}, ${taka(m.received)} received`}
                    className="group relative h-[180px] flex items-end justify-center">
                    <span className={`w-3/5 max-w-6 rounded-t transition-colors ${chosen ? "bg-primary" : "bg-primary/40 group-hover:bg-primary/70"}`}
                      style={{ height: m.received > 0 ? `max(3px, ${(m.received / max) * 100}%)` : 0 }} />
                    <span className="hidden group-hover:block group-focus-visible:block absolute z-10 bottom-full mb-1 px-2.5 py-1.5 rounded-lg bg-navy text-white text-xs whitespace-nowrap pointer-events-none">
                      {monthName(m.month, "short")}: {taka(m.received)}
                    </span>
                  </button>
                );
              })}
            </div>
            <div aria-hidden className="grid grid-cols-12 text-center text-xs mt-2">
              {months.map((m) => (
                <span key={m.month} className={m.month === selected ? "font-bold text-navy" : "text-grey"}>
                  <span className="sm:hidden">{monthName(m.month, "short")[0]}</span><span className="hidden sm:inline">{monthName(m.month, "short")}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div aria-live="polite">
          <h3 className="text-lg font-bold text-navy mb-3">{monthName(selected, "long")} {year}</h3>
          {current.income.length === 0 ? (
            <p className="text-sm text-grey">No project payments in this month.</p>
          ) : (
            <ul className="divide-y divide-rule">
              {current.income.map(([id, amount]) => (
                <li key={id}>
                  <button onClick={() => open(id)} className="w-full flex justify-between gap-4 py-2.5 text-sm text-left hover:text-primary">
                    <span className="min-w-0 break-words">{names.get(id) ?? "Unknown project"}</span>
                    <span className="font-semibold tabular-nums">{taka(amount)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <dl className="mt-3 pt-3 border-t border-navy/30 text-sm space-y-1.5 tabular-nums">
            <div className="flex justify-between"><dt className="text-grey">Received</dt><dd className="font-semibold text-navy">{taka(current.received)}</dd></div>
            <div className="flex justify-between"><dt className="text-grey">Spent, with business costs</dt><dd className="font-semibold text-navy">{taka(current.spent)}</dd></div>
            <div className="flex justify-between"><dt className="text-grey">Profit</dt><dd className={`font-semibold ${profitColour(current.profit)}`}>{taka(current.profit)}</dd></div>
          </dl>
        </div>
      </div>

      {active.length > 0 && (
        <table className="w-full mt-8 text-sm tabular-nums">
          <thead>
            <tr className="text-grey border-b border-rule">
              <th className="text-left font-medium py-2">Month</th><th className="text-right font-medium">Received</th><th className="text-right font-medium">Spent</th><th className="text-right font-medium">Profit</th>
            </tr>
          </thead>
          <tbody>
            {active.map((m) => (
              <tr key={m.month} className="border-b border-rule last:border-0">
                <td className="py-2.5 text-navy">{monthName(m.month, "long")}</td>
                <td className="text-right">{taka(m.received)}</td>
                <td className="text-right">{taka(m.spent)}</td>
                <td className={`text-right font-semibold ${profitColour(m.profit)}`}>{taka(m.profit)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
