"use client";

import { useState } from "react";
import { deleteDoc, doc, writeBatch } from "firebase/firestore";
import { ArrowDownLeft, ArrowLeft, ArrowUpRight, Download, Edit2, HandCoins, Hourglass, Phone, ShoppingCart, Trash2, TrendingUp } from "lucide-react";
import { db } from "@/lib/firebase";
import { downloadCsv, FINANCE_ENTRIES, FINANCE_PROJECTS, projectTotals, showDate, taka, type FinanceEntry, type FinanceProject } from "@/lib/finance";
import AccountForm from "./AccountForm";
import EntryForm from "./EntryForm";
import { MoneyTile, PaidBar, profitColour, secondaryButton, StatusTag } from "./FinanceUI";

export default function ProjectLedger({ project, entries, onBack }: { project: FinanceProject; entries: FinanceEntry[]; onBack: () => void }) {
  const [editingProject, setEditingProject] = useState(false);
  const [editingEntry, setEditingEntry] = useState<FinanceEntry>();
  const totals = projectTotals(project, entries);

  const deleteEntry = async (entry: FinanceEntry) => {
    if (!confirm(`Delete this ${taka(entry.amount)} entry? This cannot be undone.`)) return;
    try {
      await deleteDoc(doc(db, FINANCE_ENTRIES, entry.id));
      if (editingEntry?.id === entry.id) setEditingEntry(undefined);
    } catch (err) {
      console.error("Error deleting entry:", err);
      alert("The entry was not deleted. Try again.");
    }
  };

  const deleteProject = async () => {
    if (!confirm(`Delete the account for "${project.name}" and all its entries (${entries.length})? This cannot be undone.`)) return;
    try {
      // A Firestore batch holds at most 500 writes; the project goes last so a failure leaves it visible
      const refs = [...entries.map((e) => doc(db, FINANCE_ENTRIES, e.id)), doc(db, FINANCE_PROJECTS, project.id)];
      for (let i = 0; i < refs.length; i += 500) {
        const batch = writeBatch(db);
        refs.slice(i, i + 500).forEach((ref) => batch.delete(ref));
        await batch.commit();
      }
      onBack();
    } catch (err) {
      console.error("Error deleting project account:", err);
      alert("The account was not fully deleted. Try again.");
    }
  };

  const exportCsv = () =>
    downloadCsv(`${project.name.replace(/[\\/:*?"<>|]+/g, "-")}-accounts.csv`, [
      ["Date", "Type", "For", "Method", "Note", "Received", "Spent"],
      ...entries.map((e) => [
        e.date, e.type === "income" ? "Received" : "Spent", e.category, e.method, e.note,
        e.type === "income" ? e.amount : "", e.type === "expense" ? e.amount : "",
      ]),
      ["Total", "", "", "", "", totals.received, totals.spent],
      ["Agreed price", project.agreedAmount],
      ["Due", totals.due],
      ["Profit so far", totals.profit],
    ]);

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-navy mb-5">
        <ArrowLeft size={16} /> All project accounts
      </button>

      {editingProject ? (
        <AccountForm project={project} onDone={() => setEditingProject(false)} />
      ) : (
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 mb-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-navy break-words">{project.name}</h1>
              <StatusTag status={project.status} />
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-grey">
              {project.client && <span>{project.client}</span>}
              {project.phone && (
                <a href={`tel:${project.phone}`} className="flex items-center gap-1 text-primary hover:text-navy"><Phone size={14} /> {project.phone}</a>
              )}
            </div>
            {project.note && <p className="text-sm text-grey mt-2 break-words">{project.note}</p>}
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button onClick={() => setEditingProject(true)} className={secondaryButton}><Edit2 size={16} /> Edit</button>
            <button onClick={exportCsv} className={secondaryButton}><Download size={16} /> Excel (CSV)</button>
            <button onClick={deleteProject} aria-label="Delete project account" className="p-3 rounded-full border border-rule bg-white text-grey hover:text-red-700"><Trash2 size={18} /></button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <MoneyTile label="Received" amount={totals.received} hint={`of ${taka(project.agreedAmount)} agreed`} icon={HandCoins} />
        <MoneyTile label="Due" amount={totals.due} hint="Client still owes" icon={Hourglass} />
        <MoneyTile label="Spent" amount={totals.spent} hint="All project costs" icon={ShoppingCart} />
        <MoneyTile label="Profit so far" amount={totals.profit} hint={`${taka(totals.expectedProfit)} once fully paid`} icon={TrendingUp} colour={profitColour(totals.profit)} />
      </div>
      <div className="mb-8"><PaidBar received={totals.received} value={totals.value} /></div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        <div className="lg:col-span-2">
          <EntryForm key={editingEntry?.id ?? "new"} projectId={project.id} entry={editingEntry} onDone={() => setEditingEntry(undefined)} />
        </div>

        <section className="lg:col-span-3 card rounded-2xl p-5 md:p-6">
          <h2 className="text-lg font-bold text-navy mb-2">Entries</h2>
          {entries.length === 0 ? (
            <p className="py-12 text-center text-grey text-sm">No entries yet. Add the first payment or cost.</p>
          ) : (
            <ul className="divide-y divide-rule">
              {entries.map((e) => {
                const income = e.type === "income";
                const Icon = income ? ArrowDownLeft : ArrowUpRight;
                return (
                  <li key={e.id} className="flex items-start gap-3 py-4">
                    <span className={`p-2 rounded-lg shrink-0 ${income ? "bg-green-500/10 text-green-700" : "bg-navy/10 text-navy"}`}><Icon size={16} /></span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-navy text-sm">{e.category}</p>
                      <p className="text-xs text-grey">{showDate(e.date)}, {e.method}</p>
                      {e.note && <p className="text-sm text-ink mt-1 break-words">{e.note}</p>}
                    </div>
                    <div className="text-right shrink-0">
                      <p className={`font-semibold tabular-nums ${income ? "text-green-700" : "text-navy"}`}>{income ? "+" : "−"}{taka(e.amount)}</p>
                      <div className="flex justify-end gap-1 mt-1">
                        <button onClick={() => setEditingEntry(e)} aria-label={`Edit ${e.category} entry`} className="p-1.5 text-grey hover:text-primary"><Edit2 size={15} /></button>
                        <button onClick={() => deleteEntry(e)} aria-label={`Delete ${e.category} entry`} className="p-1.5 text-grey hover:text-red-700"><Trash2 size={15} /></button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
