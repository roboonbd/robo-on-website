"use client";

import { useState } from "react";
import { ChevronRight, Download, HandCoins, Hourglass, Plus, Search, ShoppingCart, TrendingUp, Wallet } from "lucide-react";
import { addTotals, BUSINESS, downloadCsv, isClosed, roundTaka, sumOf, taka, today, type Account, type FinanceEntry } from "@/lib/finance";
import AccountForm from "@/components/admin/AccountForm";
import AccountsGate from "@/components/admin/AccountsGate";
import BusinessCosts from "@/components/admin/BusinessCosts";
import { Chips, inputClass, MoneyTile, PaidBar, primaryButton, profitColour, secondaryButton, StageTag } from "@/components/admin/FinanceUI";

const filters = ["All", "Running", "Delivered", "Cancelled", "Has due"].map((f) => ({ value: f, label: f }));
const columns = "lg:grid lg:grid-cols-[minmax(0,2.2fr)_repeat(5,minmax(0,1fr))_20px] lg:gap-4 lg:items-center";

export default function AdminFinances() {
  return (
    <AccountsGate backLabel="All project finances">
      {(data) => <Finances {...data} />}
    </AccountsGate>
  );
}

function Finances({ accounts, entries, open }: { accounts: Account[]; entries: FinanceEntry[]; open: (id: string) => void }) {
  const [adding, setAdding] = useState(false);
  const [tab, setTab] = useState<"projects" | "business">("projects");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const business = entries.filter((e) => e.projectId === BUSINESS);
  const costs = business.filter((e) => e.type === "expense");
  const businessCost = sumOf(costs, "expense");
  const otherIncome = sumOf(business, "income");
  const total = addTotals(accounts.map((a) => a.totals));
  const spent = roundTaka(total.spent + businessCost);
  const received = roundTaka(total.received + otherIncome);
  const profit = roundTaka(received - spent);
  const term = search.trim().toLowerCase();
  const visible = accounts.filter(({ project, totals }) =>
    (filter === "All" || (filter === "Has due" ? totals.due > 0 : filter === "Running" ? !isClosed(project.stage) : project.stage === filter)) &&
    `${project.name} ${project.client} ${project.phone}`.toLowerCase().includes(term));

  const exportCsv = () =>
    downloadCsv(`robo-on-accounts-${today()}.csv`, [
      ["Project", "Client", "Phone", "Stage", "Agreed price", "Received", "Due", "Spent", "Profit so far"],
      ...accounts.map(({ project: p, totals: t }) => [p.name, p.client, p.phone, p.stage, p.agreedAmount, t.received, t.due, t.spent, t.profit]),
      ["Business costs", "", "", "", "", "", "", businessCost, -businessCost],
      ["Other income", "", "", "", "", otherIncome, "", "", otherIncome],
      ["Total", "", "", "", "", received, total.due, spent, profit],
    ]);

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-navy mb-2">Project finances</h1>
          <p className="text-grey text-sm">Money in, costs and dues for each project and the business.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {entries.length + accounts.length > 0 && <button onClick={exportCsv} className={secondaryButton}><Download size={18} /> Excel (CSV)</button>}
          {!adding && <button onClick={() => setAdding(true)} className={primaryButton}><Plus size={18} /> New project</button>}
        </div>
      </div>

      {adding && <AccountForm onDone={(id) => { setAdding(false); if (id) open(id); }} />}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MoneyTile label="Received" amount={received} hint={`Projects ${taka(total.received)}, other ${taka(otherIncome)}`} icon={HandCoins} />
        <MoneyTile label="Due" amount={total.due} hint={`Projects with due: ${accounts.filter((a) => a.totals.due > 0).length}`} icon={Hourglass} />
        <MoneyTile label="Spent" amount={spent} hint={`Projects ${taka(total.spent)}, business ${taka(businessCost)}`} icon={ShoppingCart} />
        <MoneyTile label="Profit so far" amount={profit} hint={`${taka(roundTaka(total.expectedProfit + otherIncome - businessCost))} once fully paid`} icon={TrendingUp} colour={profitColour(profit)} />
      </div>

      <div className="mb-5">
        <Chips value={tab} onChange={setTab} options={[{ value: "projects", label: `Projects (${accounts.length})` }, { value: "business", label: `Business costs (${costs.length})` }]} />
      </div>

      {tab === "business" ? (
        <BusinessCosts costs={costs} allEntries={entries} />
      ) : accounts.length === 0 ? (
        !adding && (
          <div className="text-center py-16 px-4 text-grey border-2 border-dashed border-rule rounded-[18px]">
            <Wallet size={40} className="mx-auto mb-4 text-primary" />
            <p className="font-semibold text-navy mb-1">No projects yet</p>
            <p className="text-sm">Create one with the agreed price, then add payments and costs to it.</p>
          </div>
        )
      ) : (
        <section className="card rounded-2xl overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 md:p-5 border-b border-rule">
            <Chips options={filters} value={filter} onChange={setFilter} />
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-grey" size={18} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search projects" placeholder="Project, client or phone" className={`${inputClass} pl-10 py-2.5`} />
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
                <button onClick={() => open(p.id)} className={`w-full text-left p-4 md:p-5 hover:bg-primary/5 transition-colors ${columns}`}>
                  <span className="block min-w-0">
                    <span className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-navy truncate">{p.name}</span>
                      <StageTag stage={p.stage} />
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
