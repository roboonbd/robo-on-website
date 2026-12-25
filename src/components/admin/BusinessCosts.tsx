"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { BUSINESS, downloadCsv, roundTaka, taka, today, type FinanceEntry } from "@/lib/finance";
import EntryForm from "./EntryForm";
import EntryList from "./EntryList";
import { secondaryButton } from "./FinanceUI";

export default function BusinessCosts({ costs, allEntries }: { costs: FinanceEntry[]; allEntries: FinanceEntry[] }) {
  const [editing, setEditing] = useState<FinanceEntry>();
  const month = today().slice(0, 7);
  const byCategory = new Map<string, { all: number; month: number }>();
  for (const c of costs) {
    const sum = byCategory.get(c.category) ?? { all: 0, month: 0 };
    sum.all = roundTaka(sum.all + c.amount);
    if (c.date.startsWith(month)) sum.month = roundTaka(sum.month + c.amount);
    byCategory.set(c.category, sum);
  }

  const exportCsv = () =>
    downloadCsv(`robo-on-business-costs-${today()}.csv`, [
      ["Date", "Category", "Method", "Note", "Amount"],
      ...costs.map((c) => [c.date, c.category, c.method, c.note, c.amount]),
    ]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
      <div className="lg:col-span-2 space-y-6">
        <EntryForm key={editing?.id ?? "new"} projectId={BUSINESS} allEntries={allEntries} entry={editing} onDone={() => setEditing(undefined)} />
        {costs.length > 0 && (
          <section className="card rounded-2xl p-5 md:p-6">
            <h2 className="text-lg font-bold text-navy mb-3">By Category</h2>
            <table className="w-full text-sm tabular-nums">
              <thead><tr className="text-grey"><th className="text-left font-medium py-1.5">Category</th><th className="text-right font-medium">This month</th><th className="text-right font-medium">All time</th></tr></thead>
              <tbody>
                {[...byCategory].sort((a, b) => b[1].all - a[1].all).map(([name, sum]) => (
                  <tr key={name} className="border-t border-rule"><td className="py-2 pr-2 text-navy break-words">{name}</td><td className="text-right">{taka(sum.month)}</td><td className="text-right font-semibold">{taka(sum.all)}</td></tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
      </div>
      <section className="lg:col-span-3 card rounded-2xl p-5 md:p-6">
        <div className="flex items-center justify-between gap-3 mb-2">
          <h2 className="text-lg font-bold text-navy">Business Costs</h2>
          {costs.length > 0 && <button onClick={exportCsv} className={secondaryButton}><Download size={16} /> Excel (CSV)</button>}
        </div>
        {costs.length === 0 ? (
          <p className="py-12 text-center text-grey text-sm">No business costs yet. Add boosting, rent or any cost that belongs to no single project.</p>
        ) : (
          <EntryList entries={costs} onEdit={setEditing} onDeleted={(id) => editing?.id === id && setEditing(undefined)} />
        )}
      </section>
    </div>
  );
}
