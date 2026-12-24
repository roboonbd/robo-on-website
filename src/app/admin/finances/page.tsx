"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, type FirestoreError } from "firebase/firestore";
import { ChevronRight, Download, HandCoins, Hourglass, Loader2, Lock, Plus, Search, ShoppingCart, TrendingUp, Wallet } from "lucide-react";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/AuthContext";
import { accountStatuses, addTotals, downloadCsv, FINANCE_ENTRIES, FINANCE_PROJECTS, projectTotals, taka, today, type FinanceEntry, type FinanceProject } from "@/lib/finance";
import AccountForm from "@/components/admin/AccountForm";
import ProjectLedger from "@/components/admin/ProjectLedger";
import { inputClass, MoneyTile, PaidBar, primaryButton, profitColour, secondaryButton, StatusTag } from "@/components/admin/FinanceUI";

const filters = ["All", ...accountStatuses, "Has due"];
const columns = "lg:grid lg:grid-cols-[minmax(0,2.2fr)_repeat(5,minmax(0,1fr))_20px] lg:gap-4 lg:items-center";

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card rounded-2xl p-8 max-w-xl mx-auto text-center">
      <Lock size={28} className="mx-auto text-primary mb-4" />
      <h1 className="text-xl font-bold text-navy mb-2">{title}</h1>
      <p className="text-sm text-grey">{children}</p>
    </div>
  );
}

export default function AdminFinances() {
  const { role } = useAuth();
  const isAdmin = role === "admin";
  const [projects, setProjects] = useState<FinanceProject[]>();
  const [entries, setEntries] = useState<FinanceEntry[]>();
  const [error, setError] = useState<FirestoreError>();
  const [adding, setAdding] = useState(false);
  const [openId, setOpenId] = useState<string>();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    if (!isAdmin) return;
    const fail = (err: FirestoreError) => {
      console.error("Error loading finances:", err);
      setError(err);
    };
    const stopProjects = onSnapshot(collection(db, FINANCE_PROJECTS), (snap) =>
      setProjects(
        snap.docs
          .map((d) => ({ data: d.data({ serverTimestamps: "estimate" }), id: d.id }))
          .sort((a, b) => (b.data.createdAt?.toMillis?.() ?? 0) - (a.data.createdAt?.toMillis?.() ?? 0))
          .map(({ data, id }) => ({ ...data, id }) as FinanceProject)
      ), fail);
    const stopEntries = onSnapshot(collection(db, FINANCE_ENTRIES), (snap) =>
      setEntries(
        snap.docs
          .map((d) => ({ ...d.data(), id: d.id }) as FinanceEntry)
          .sort((a, b) => b.date.localeCompare(a.date))
      ), fail);
    return () => { stopProjects(); stopEntries(); };
  }, [isAdmin]);

  const accounts = useMemo(() => {
    const byProject = new Map<string, FinanceEntry[]>();
    for (const e of entries ?? []) {
      const list = byProject.get(e.projectId);
      if (list) list.push(e);
      else byProject.set(e.projectId, [e]);
    }
    return (projects ?? []).map((project) => {
      const own = byProject.get(project.id) ?? [];
      return { project, entries: own, totals: projectTotals(project, own) };
    });
  }, [projects, entries]);

  if (!isAdmin) return <Notice title="Admins only">Project accounts are private. Ask an admin if you need a figure from here.</Notice>;
  if (error?.code === "permission-denied") {
    return (
      <Notice title="The database blocked this account">
        Finance records open only for the owner emails in the Firestore rules, and that email must be verified. Check that the finance rules are published and that you are signed in with an owner email.
      </Notice>
    );
  }
  if (error) return <Notice title="Accounts could not load">Check your internet connection and reload the page.</Notice>;
  if (!projects || !entries) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin text-primary" size={32} /></div>;
  }

  const open = accounts.find((a) => a.project.id === openId);
  if (open) return <ProjectLedger key={openId} project={open.project} entries={open.entries} onBack={() => setOpenId(undefined)} />;

  const total = addTotals(accounts.map((a) => a.totals));
  const term = search.trim().toLowerCase();
  const visible = accounts.filter(({ project, totals }) =>
    (filter === "All" || (filter === "Has due" ? totals.due > 0 : project.status === filter)) &&
    `${project.name} ${project.client} ${project.phone}`.toLowerCase().includes(term));

  const exportCsv = () =>
    downloadCsv(`robo-on-accounts-${today()}.csv`, [
      ["Project", "Client", "Phone", "Status", "Agreed price", "Received", "Due", "Spent", "Profit so far"],
      ...accounts.map(({ project: p, totals: t }) => [p.name, p.client, p.phone, p.status, p.agreedAmount, t.received, t.due, t.spent, t.profit]),
      ["Total", "", "", "", "", total.received, total.due, total.spent, total.profit],
    ]);

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-navy mb-2">Project finances</h1>
          <p className="text-grey text-sm">What each project earned, what it cost and what clients still owe.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {accounts.length > 0 && <button onClick={exportCsv} className={secondaryButton}><Download size={18} /> Excel (CSV)</button>}
          {!adding && <button onClick={() => setAdding(true)} className={primaryButton}><Plus size={18} /> New project account</button>}
        </div>
      </div>

      {adding && <AccountForm onDone={(id) => { setAdding(false); if (id) setOpenId(id); }} />}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MoneyTile label="Received" amount={total.received} hint={`of ${taka(total.value)} total value`} icon={HandCoins} />
        <MoneyTile label="Due" amount={total.due} hint={`Projects with due: ${accounts.filter((a) => a.totals.due > 0).length}`} icon={Hourglass} />
        <MoneyTile label="Spent" amount={total.spent} hint="All project costs" icon={ShoppingCart} />
        <MoneyTile label="Profit so far" amount={total.profit} hint={`${taka(total.expectedProfit)} once fully paid`} icon={TrendingUp} colour={profitColour(total.profit)} />
      </div>

      {accounts.length === 0 ? (
        !adding && (
          <div className="text-center py-16 px-4 text-grey border-2 border-dashed border-rule rounded-[18px]">
            <Wallet size={40} className="mx-auto mb-4 text-primary" />
            <p className="font-semibold text-navy mb-1">No project accounts yet</p>
            <p className="text-sm">Create one with the agreed price, then add payments and costs to it.</p>
          </div>
        )
      ) : (
        <section className="card rounded-2xl overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 md:p-5 border-b border-rule">
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === f ? "bg-navy text-white" : "text-grey hover:text-navy hover:bg-primary/10"}`}>
                  {f}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-grey" size={18} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search project accounts" placeholder="Project, client or phone" className={`${inputClass} pl-10 py-2.5`} />
            </div>
          </div>

          <div className={`hidden ${columns} px-5 py-3 text-xs font-bold text-grey bg-cream border-b border-rule`}>
            <span>Project</span>
            {["Agreed", "Received", "Due", "Spent", "Profit so far"].map((h) => <span key={h} className="text-right">{h}</span>)}
          </div>

          {visible.length === 0 && <p className="py-12 text-center text-sm text-grey">No project matches this search.</p>}
          <ul className="divide-y divide-rule">
            {visible.map(({ project: p, totals: t }) => (
              <li key={p.id}>
                <button onClick={() => setOpenId(p.id)} className={`w-full text-left p-4 md:p-5 hover:bg-primary/5 transition-colors ${columns}`}>
                  <span className="block min-w-0">
                    <span className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-navy truncate">{p.name}</span>
                      <StatusTag status={p.status} />
                    </span>
                    {p.client && <span className="block text-xs text-grey mb-2 truncate">{p.client}</span>}
                    <PaidBar received={t.received} value={t.value} />
                  </span>
                  <span className="grid grid-cols-2 gap-x-6 gap-y-1.5 mt-3 lg:contents text-sm tabular-nums">
                    {([["Agreed", p.agreedAmount, "text-ink"], ["Received", t.received, "text-ink"], ["Due", t.due, t.due > 0 ? "text-ink font-semibold" : "text-grey"], ["Spent", t.spent, "text-ink"], ["Profit so far", t.profit, `font-semibold ${profitColour(t.profit)}`]] as const).map(([label, amount, colour]) => (
                      <span key={label} className="flex justify-between lg:block lg:text-right">
                        <span className="text-grey lg:hidden">{label}</span>
                        <span className={colour}>{taka(amount)}</span>
                      </span>
                    ))}
                  </span>
                  <ChevronRight size={18} className="hidden lg:block text-grey" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
