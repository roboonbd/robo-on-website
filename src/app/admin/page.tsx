"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { addTotals, partnerOf, partners, periodTotals, phaseOf, roundTaka, sumOf, taka, today, type Account, type EntryType, type FinanceEntry } from "@/lib/finance";
import AccountForm from "@/components/admin/AccountForm";
import AccountsGate from "@/components/admin/AccountsGate";
import ClientDue from "@/components/admin/ClientDue";
import DailySheet from "@/components/admin/DailySheet";
import { Chips, primaryButton, profitColour } from "@/components/admin/FinanceUI";
import PhaseToggle from "@/components/admin/PhaseToggle";
import PrioritySelect from "@/components/admin/PrioritySelect";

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
  const [adding, setAdding] = useState(false);

  const shown = periodTotals(entries, period);
  const total = periodTotals(entries, "");
  const available = roundTaka(total.profit - total.taken);
  const due = addTotals(accounts.map((a) => a.totals)).due;
  // The partners share all profit so far equally, so what is left for them adds up to the available money
  const share = roundTaka(total.profit / partners.length);
  const rows = entries.filter((e) => e.date.startsWith(period));
  const months = [...new Set([month, ...entries.map((e) => e.date.slice(0, 7))])].sort().reverse();
  // Every project being worked on, and any other with money in or out in these dates
  const projects = accounts
    .map(({ project, entries: own }) => ({ project, active: own.some((e) => e.date.startsWith(period)), ...periodTotals(own, period) }))
    .filter((p) => p.active || phaseOf(p.project.stage) === "Working");

  const periods = [{ value: day, label: "Today" }, { value: month, label: "This Month" }, { value: "", label: "All" }];
  if (!periods.some((p) => p.value === period)) periods.push({ value: period, label: monthName(period) });
  const periodLabel = periods.find((p) => p.value === period)?.label;

  return (
    <div className="max-w-6xl mx-auto pb-20 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Chips options={periods} value={period} onChange={setPeriod} />
        {!adding && <button onClick={() => setAdding(true)} className={primaryButton}><Plus size={18} /> New Project</button>}
      </div>
      {adding && <AccountForm onDone={() => setAdding(false)} />}

      <dl className="card rounded-2xl grid grid-cols-2 lg:grid-cols-4 text-center overflow-hidden tabular-nums">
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
        <div className="p-4 lg:p-5 col-span-2 lg:col-span-1 border-t lg:border-t-0 lg:border-l border-rule">
          <dt className="text-sm text-grey">Total Client Due</dt>
          <dd className="text-xl lg:text-2xl font-bold text-red-700">{taka(due)}</dd>
        </div>
      </dl>

      {/* A phone shows one side of the sheet at a time */}
      <div className="lg:hidden">
        <Chips value={side} onChange={setSide} options={[{ value: "expense", label: "Expenses" }, { value: "income", label: "Income" }]} />
      </div>
      {/* Lists only: new income and expenses are entered in their project, and other costs in Business Costs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <DailySheet type="expense" canAdd={false} rows={rows.filter((e) => e.type === "expense" && !partnerOf(e))} accounts={accounts} className={side === "expense" ? "" : "hidden lg:block"} />
        <DailySheet type="income" canAdd={false} rows={rows.filter((e) => e.type === "income")} accounts={accounts} className={side === "income" ? "" : "hidden lg:block"} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <div className="space-y-5">
          <DailySheet type="taken" rows={rows.filter(partnerOf)} accounts={[]}>
            <table className="w-full text-xs sm:text-sm tabular-nums [&_:is(td,th)+:is(td,th)]:pl-2 border-b border-rule">
              <thead>
                <tr className="text-grey"><th className="text-left font-medium pl-4 pt-3 pb-1">All Time</th><th className="text-right font-medium pt-3 pb-1">Share</th><th className="text-right font-medium pt-3 pb-1">Taken</th><th className="text-right font-medium pt-3 pb-1 pr-4">Left</th></tr>
              </thead>
              <tbody>
                {partners.map((p) => {
                  const own = entries.filter((e) => partnerOf(e) === p);
                  const taken = sumOf(own, "expense");
                  const left = roundTaka(share - taken);
                  return (
                    <tr key={p} className="border-t border-rule">
                      <th className="text-left font-semibold text-navy pl-4 py-2.5">
                        {p}
                        {period && <span className="block text-xs font-normal text-grey">{periodLabel}: {taka(sumOf(own.filter((e) => e.date.startsWith(period)), "expense"))}</span>}
                      </th>
                      <td className="text-right">{taka(share)}</td>
                      <td className="text-right">{taka(taken)}</td>
                      <td className={`text-right font-semibold pr-4 ${left < 0 ? "text-red-700" : "text-navy"}`}>{taka(left)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </DailySheet>

          <section className="card rounded-2xl p-4 md:p-5">
            <h2 className="text-lg font-bold text-navy mb-2">Month By Month</h2>
            <table className="w-full text-xs sm:text-sm tabular-nums [&_:is(td,th)+:is(td,th)]:pl-2">
              <thead>
                <tr className="text-grey border-b border-rule">
                  <th className="text-left font-medium py-2">Month</th><th className="text-right font-medium">Income</th><th className="text-right font-medium">Expenses</th><th className="text-right font-medium">Profit</th><th className="text-right font-medium">Taken</th>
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
                      <td className={`text-right font-semibold ${profitColour(t.profit)}`}>{taka(t.profit)}</td>
                      <td className="text-right">{taka(t.taken)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        </div>

        <div className="space-y-5">
          <ClientDue accounts={accounts} open={open} />
          <section aria-label="Projects" className="card rounded-2xl p-4 md:p-5">
            <h2 className="text-lg font-bold text-navy mb-2">Projects: {periodLabel}</h2>
            {projects.length === 0 && <p className="text-sm text-grey">No working project yet. Add one with New Project.</p>}
            <ul className="divide-y divide-rule">
              {projects.map(({ project: p, income, expense }) => (
                <li key={p.id} className="py-3">
                  <div className="flex items-center justify-between gap-3">
                    <button onClick={() => open(p.id)} className="min-w-0 break-words text-left font-semibold text-navy hover:text-primary">{p.name}</button>
                    <PhaseToggle project={p} />
                  </div>
                  <p className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-1.5 text-sm text-grey tabular-nums">
                    {phaseOf(p.stage) === "Working" && <PrioritySelect project={p} />}
                    <span className="flex gap-x-5">
                      <span>Income <b className="text-ink">{taka(income)}</b></span>
                      <span>Expenses <b className="text-ink">{taka(expense)}</b></span>
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
