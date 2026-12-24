"use client";

import { useState } from "react";
import { ArrowRight, ListChecks, Plus, Search } from "lucide-react";
import { isClosed, isLate, nextStage, showDate, stages, type Account } from "@/lib/finance";
import AccountForm from "@/components/admin/AccountForm";
import AccountsGate from "@/components/admin/AccountsGate";
import { Chips, inputClass, primaryButton, StageTag } from "@/components/admin/FinanceUI";
import { Deadline, moveToStage, StageSteps } from "@/components/admin/StageSteps";

export default function ProjectTracker() {
  return (
    <AccountsGate backLabel="Project tracker">
      {({ accounts, open }) => <Tracker accounts={accounts} open={open} />}
    </AccountsGate>
  );
}

function Tracker({ accounts, open }: { accounts: Account[]; open: (id: string) => void }) {
  const [adding, setAdding] = useState(false);
  const [filter, setFilter] = useState("Running");
  const [search, setSearch] = useState("");

  const projects = accounts.map((a) => a.project);
  const groups = [
    { name: "Running", items: projects.filter((p) => !isClosed(p.stage)) },
    { name: "Late", items: projects.filter(isLate) },
    ...stages.map((s) => ({ name: s as string, items: projects.filter((p) => p.stage === s) })),
  ].filter((g) => g.items.length > 0 || g.name === "Running" || g.name === filter);

  const term = search.trim().toLowerCase();
  const visible = (groups.find((g) => g.name === filter)?.items ?? [])
    .filter((p) => `${p.name} ${p.client} ${p.phone}`.toLowerCase().includes(term))
    // Nearest deadline first, projects without one last
    .sort((a, b) => (a.deadline || "9999").localeCompare(b.deadline || "9999"));

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-navy mb-2">Project tracker</h1>
          <p className="text-grey text-sm">Where each project stands, nearest deadline first.</p>
        </div>
        {!adding && <button onClick={() => setAdding(true)} className={primaryButton}><Plus size={18} /> New project</button>}
      </div>

      {adding && <AccountForm onDone={(id) => { setAdding(false); if (id) open(id); }} />}

      {projects.length === 0 ? (
        !adding && (
          <div className="text-center py-16 px-4 text-grey border-2 border-dashed border-rule rounded-[18px]">
            <ListChecks size={40} className="mx-auto mb-4 text-primary" />
            <p className="font-semibold text-navy mb-1">No projects yet</p>
            <p className="text-sm">Add a project, then move it from stage to stage as the work goes on.</p>
          </div>
        )
      ) : (
        <section className="card rounded-2xl overflow-hidden">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 p-4 md:p-5 border-b border-rule">
            <Chips value={filter} onChange={setFilter} options={groups.map((g) => ({ value: g.name, label: `${g.name} (${g.items.length})` }))} />
            <div className="relative w-full xl:w-64 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-grey" size={18} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search projects" placeholder="Project, client or phone" className={`${inputClass} pl-10 py-2.5`} />
            </div>
          </div>
          {visible.length === 0 && <p className="py-12 text-center text-sm text-grey">No projects here.</p>}
          <ul className="divide-y divide-rule">
            {visible.map((p) => {
              const next = nextStage(p.stage);
              const since = p.history.at(-1)?.date;
              return (
                <li key={p.id} className="p-4 md:p-5 grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.5fr)_230px] gap-4 lg:gap-8 lg:items-center">
                  <button onClick={() => open(p.id)} className="text-left min-w-0 group">
                    <span className="block font-semibold text-navy group-hover:text-primary break-words">{p.name}</span>
                    <span className="block text-xs mt-1 text-grey">{p.client && `${p.client}, `}<Deadline project={p} /></span>
                  </button>
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <StageTag stage={p.stage} />
                      <span className="text-xs text-grey">
                        {since && `since ${showDate(since)}`}
                        {p.tasks.length > 0 && `, ${p.tasks.filter((t) => t.done).length}/${p.tasks.length} tasks`}
                      </span>
                    </div>
                    <StageSteps project={p} />
                  </div>
                  {next ? (
                    <button onClick={() => moveToStage(p, next)} aria-label={`Move ${p.name} to ${next}`}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-rule text-sm font-semibold text-navy hover:bg-primary hover:text-white transition-colors">
                      Next: {next} <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button onClick={() => open(p.id)} className="text-sm font-semibold text-primary hover:text-navy py-2.5">Open project</button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
