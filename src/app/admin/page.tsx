"use client";

import { useState } from "react";
import { isClosed, periodTotals, taka, today, type Account, type EntryType, type FinanceEntry } from "@/lib/finance";
import AccountsGate from "@/components/admin/AccountsGate";
import DailySheet from "@/components/admin/DailySheet";
import { Chips, profitColour, StageTag } from "@/components/admin/FinanceUI";

const monthName = (month: string) =>
  new Date(`${month}-01T00:00:00`).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

export default function AdminDashboard() {
  return (
    <AccountsGate backLabel="Dashboard">
      {(data) => <Overview {...data} />}
    </AccountsGate>
  );
}

function Overview({ accounts, entries, open }: { accounts: Account[]; entries: FinanceEntry[]; open: (id: string) => void }) {
  const day = today();
  const month = day.slice(0, 7);
  // The start of the dates to show: a day, a month, or "" for everything
  const [period, setPeriod] = useState(month);
  const [side, setSide] = useState<EntryType>("expense");

  const shown = periodTotals(entries, period);
  const available = periodTotals(entries, "").left;
  const rows = entries.filter((e) => e.date.startsWith(period));
  const months = [...new Set([month, ...entries.map((e) => e.date.slice(0, 7))])].sort().reverse();
  const running = accounts.filter((a) => !isClosed(a.project.stage));

  const periods = [{ value: day, label: "Today" }, { value: month, label: "This Month" }, { value: "", label: "All" }];
  if (!periods.some((p) => p.value === period)) periods.push({ value: period, label: monthName(period) });

  return (
    <div className="max-w-6xl mx-auto pb-20 space-y-5">
      <Chips options={periods} value={period} onChange={setPeriod} />

      <dl className="card rounded-2xl grid grid-cols-2 lg:grid-cols-3 text-center overflow-hidden tabular-nums">
        <div className="p-4 lg:p-5">
          <dt className="text-sm text-grey">Total Expenses</dt>
          <dd className="text-xl lg:text-2xl font-bold text-navy">{taka(shown.expense)}</dd>
        </div>
        <div className="p-4 lg:p-5 col-span-2 lg:col-span-1 order-first lg:order-none bg-sun/25">
          <dt className="text-sm text-navy">Available Now</dt>
          <dd className={`text-3xl font-bold ${available < 0 ? "text-red-700" : "text-navy"}`}>{taka(available)}</dd>
        </div>
        <div className="p-4 lg:p-5">
          <dt className="text-sm text-grey">Total Income</dt>
          <dd className="text-xl lg:text-2xl font-bold text-navy">{taka(shown.income)}</dd>
        </div>
      </dl>

      {/* A phone shows one side of the sheet at a time */}
      <div className="lg:hidden">
        <Chips value={side} onChange={setSide} options={[{ value: "expense", label: "Expenses" }, { value: "income", label: "Income" }]} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <DailySheet type="expense" rows={rows.filter((e) => e.type === "expense")} accounts={accounts} className={side === "expense" ? "" : "hidden lg:block"} />
        <DailySheet type="income" rows={rows.filter((e) => e.type === "income")} accounts={accounts} className={side === "income" ? "" : "hidden lg:block"} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <section className="card rounded-2xl p-4 md:p-5">
          <h2 className="text-lg font-bold text-navy mb-2">Month By Month</h2>
          <table className="w-full text-sm tabular-nums">
            <thead>
              <tr className="text-grey border-b border-rule">
                <th className="text-left font-medium py-2">Month</th><th className="text-right font-medium">Income</th><th className="text-right font-medium">Expenses</th><th className="text-right font-medium">Left</th>
              </tr>
            </thead>
            <tbody>
              {months.map((m) => {
                const t = periodTotals(entries, m);
                return (
                  <tr key={m} className="border-b border-rule last:border-0">
                    <td><button onClick={() => { setPeriod(m); window.scrollTo({ top: 0 }); }} className="py-2.5 text-left text-primary hover:text-navy">{monthName(m)}</button></td>
                    <td className="text-right">{taka(t.income)}</td>
                    <td className="text-right">{taka(t.expense)}</td>
                    <td className={`text-right font-semibold ${profitColour(t.left)}`}>{taka(t.left)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <section className="card rounded-2xl p-4 md:p-5">
          <h2 className="text-lg font-bold text-navy mb-2">Active Projects ({running.length})</h2>
          {running.length === 0 && <p className="text-sm text-grey">Add running projects in the Project Tracker.</p>}
          <ul className="divide-y divide-rule">
            {running.map(({ project: p }) => (
              <li key={p.id}>
                <button onClick={() => open(p.id)} className="w-full flex items-center justify-between gap-3 py-2.5 text-left text-navy hover:text-primary">
                  <span className="min-w-0 break-words">{p.name}</span>
                  <StageTag stage={p.stage} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
