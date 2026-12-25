"use client";

import { useState } from "react";
import { doc, writeBatch } from "firebase/firestore";
import { ArrowLeft, Download, Edit2, HandCoins, Hourglass, Phone, ShoppingCart, Trash2, TrendingUp } from "lucide-react";
import { db } from "@/lib/firebase";
import { downloadCsv, FINANCE_ENTRIES, FINANCE_PROJECTS, phaseOf, projectTotals, showDate, taka, type EntryType, type FinanceEntry, type FinanceProject } from "@/lib/finance";
import AccountForm from "./AccountForm";
import DailySheet from "./DailySheet";
import { Chips, MoneyTile, PaidBar, profitColour, secondaryButton } from "./FinanceUI";
import PhaseToggle, { Deadline } from "./PhaseToggle";
import PrioritySelect from "./PrioritySelect";
import ProjectTasks from "./ProjectTasks";

export default function ProjectLedger({ project, entries, backLabel, onBack }: {
  project: FinanceProject; entries: FinanceEntry[]; backLabel: string; onBack: () => void;
}) {
  const [editingProject, setEditingProject] = useState(false);
  const [side, setSide] = useState<EntryType>("income");
  const totals = projectTotals(project, entries);
  const started = project.history[0]?.date;
  const delivered = phaseOf(project.stage) === "Delivery" && project.history.findLast((h) => h.stage === "Delivered")?.date;

  const deleteProject = async () => {
    if (!confirm(`Delete the project "${project.name}" and all its entries (${entries.length})? This cannot be undone.`)) return;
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
      console.error("Error deleting project:", err);
      alert("The project was not fully deleted. Try again.");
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
      ["Status", phaseOf(project.stage)],
      ["Agreed price", project.agreedAmount],
      ["Due", totals.due],
      ["Profit so far", totals.profit],
    ]);

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-navy mb-5">
        <ArrowLeft size={16} /> {backLabel}
      </button>

      {editingProject ? (
        <AccountForm project={project} onDone={() => setEditingProject(false)} />
      ) : (
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 mb-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-navy break-words">{project.name}</h1>
              <PhaseToggle project={project} />
              {phaseOf(project.stage) === "Working" && <PrioritySelect project={project} />}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-grey">
              {project.client && <span>{project.client}</span>}
              {project.phone && (
                <a href={`tel:${project.phone}`} className="flex items-center gap-1 text-primary hover:text-navy"><Phone size={14} /> {project.phone}</a>
              )}
              {started && <span>Started {showDate(started)}</span>}
              {delivered ? <span>Delivered {showDate(delivered)}</span> : <Deadline project={project} />}
            </div>
            {project.note && <p className="text-sm text-grey mt-2 break-words">{project.note}</p>}
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button onClick={() => setEditingProject(true)} className={secondaryButton}><Edit2 size={16} /> Edit</button>
            <button onClick={exportCsv} className={secondaryButton}><Download size={16} /> Excel (CSV)</button>
            <button onClick={deleteProject} aria-label="Delete project" className="p-3 rounded-full border border-rule bg-white text-grey hover:text-red-700"><Trash2 size={18} /></button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <MoneyTile label="Received" amount={totals.received} hint={`of ${taka(project.agreedAmount)} agreed`} icon={HandCoins} />
        <MoneyTile label="Due" amount={totals.due} hint="Client still owes" icon={Hourglass} />
        <MoneyTile label="Spent" amount={totals.spent} hint="All project costs" icon={ShoppingCart} />
        <MoneyTile label="Profit So Far" amount={totals.profit} hint={`${taka(totals.expectedProfit)} once fully paid`} icon={TrendingUp} colour={profitColour(totals.profit)} />
      </div>
      <div className="mb-6"><PaidBar received={totals.received} value={totals.value} /></div>

      {/* A phone shows one side at a time, as on the dashboard */}
      <div className="lg:hidden mb-4">
        <Chips value={side} onChange={setSide} options={[{ value: "income", label: "Income" }, { value: "expense", label: "Expenses" }]} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start mb-5">
        {(["expense", "income"] as const).map((type) => (
          <DailySheet key={type} type={type} rows={entries.filter((e) => e.type === type)} accounts={[{ project, entries, totals }]} fixedProject={project.id} className={side === type ? "" : "hidden lg:block"} />
        ))}
      </div>

      <ProjectTasks project={project} />
    </div>
  );
}
