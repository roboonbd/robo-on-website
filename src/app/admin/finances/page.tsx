"use client";

import { useState } from "react";
import { Download, HandCoins, Hourglass, Plus, Search, ShoppingCart, TrendingUp, Wallet } from "lucide-react";
import { addTotals, BUSINESS, downloadCsv, partnerOf, partners, phaseOf, roundTaka, sumOf, taka, today, type Account, type FinanceEntry } from "@/lib/finance";
import AccountForm from "@/components/admin/AccountForm";
import AccountsGate from "@/components/admin/AccountsGate";
import BusinessCosts from "@/components/admin/BusinessCosts";
import { Chips, inputClass, MoneyTile, PaidBar, primaryButton, profitColour, secondaryButton } from "@/components/admin/FinanceUI";
import PhaseToggle, { Deadline } from "@/components/admin/PhaseToggle";
import PrioritySelect from "@/components/admin/PrioritySelect";

type View = "Working" | "Delivery" | "All" | "Has Due" | "Business Costs";
const columns = "lg:grid lg:grid-cols-[minmax(0,2.4fr)_repeat(5,minmax(0,1fr))] lg:gap-4 lg:items-center";

export default function AdminProjects() {
  return (
    <AccountsGate backLabel="All Projects">
      {(data) => <Projects {...data} />}
    </AccountsGate>
  );
}

function Projects({ accounts, entries, open }: { accounts: Account[]; entries: FinanceEntry[]; open: (id: string) => void }) {
  const [adding, setAdding] = useState(false);
  const [view, setView] = useState<View>("Working");
  const [search, setSearch] = useState("");

  const business = entries.filter((e) => e.projectId === BUSINESS);
  const costs = business.filter((e) => e.type === "expense" && !partnerOf(e));
  const taken = partners.map((name) => ({ name, amount: sumOf(entries.filter((e) => partnerOf(e) === name), "expense") }));
  const businessCost = sumOf(costs, "expense");
  const otherIncome = sumOf(business, "income");
  const total = addTotals(accounts.map((a) => a.totals));
  const spent = roundTaka(total.spent + businessCost);
  const received = roundTaka(total.received + otherIncome);
  const profit = roundTaka(received - spent);
  const term = search.trim().toLowerCase();
  const inView = (v: View) => accounts.filter(({ project, totals }) => v === "All" || (v === "Has Due" ? totals.due > 0 : phaseOf(project.stage) === v));
  const views = [
    ...(["Working", "Delivery", "All", "Has Due"] as const).map((v) => ({ value: v, label: `${v} (${inView(v).length})` })),
    { value: "Business Costs" as const, label: `Business Costs (${costs.length})` },
  ];
  const visible = inView(view).filter(({ project }) =>
    `${project.name} ${project.client} ${project.phone}`.toLowerCase().includes(term));

  const exportCsv = () =>
    downloadCsv(`robo-on-accounts-${today()}.csv`, [
      ["Project", "Client", "Phone", "Status", "Priority", "Agreed price", "Received", "Due", "Spent", "Profit so far", "Taken by partners"],
      ...accounts.map(({ project: p, totals: t }) => [p.name, p.client, p.phone, phaseOf(p.stage), p.priority ?? "", p.agreedAmount, t.received, t.due, t.spent, t.profit]),
      ["Business costs", "", "", "", "", "", "", "", businessCost, -businessCost],
      ["Other income", "", "", "", "", "", otherIncome, "", "", otherIncome],
      ["Total", "", "", "", "", "", received, total.due, spent, profit],
      ...taken.map((t) => [`Taken by ${t.name}`, "", "", "", "", "", "", "", "", "", t.amount]),
    ]);

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-navy mb-2">Projects</h1>
          <p className="text-grey text-sm">Status, payments, costs and dues of every project in one place.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {entries.length + accounts.length > 0 && <button onClick={exportCsv} className={secondaryButton}><Download size={18} /> Excel (CSV)</button>}
          {!adding && <button onClick={() => setAdding(true)} className={primaryButton}><Plus size={18} /> New Project</button>}
        </div>
      </div>

      {adding && <AccountForm onDone={(id) => { setAdding(false); if (id) open(id); }} />}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MoneyTile label="Received" amount={received} hint={`Projects ${taka(total.received)}, other ${taka(otherIncome)}`} icon={HandCoins} />
        <MoneyTile label="Due" amount={total.due} hint={`Projects with due: ${inView("Has Due").length}`} icon={Hourglass} />
        <MoneyTile label="Spent" amount={spent} hint={`Projects ${taka(total.spent)}, business ${taka(businessCost)}`} icon={ShoppingCart} />
        <MoneyTile label="Profit So Far" amount={profit} hint={`${taka(roundTaka(total.expectedProfit + otherIncome - businessCost))} once fully paid`} icon={TrendingUp} colour={profitColour(profit)} />
      </div>

      <div className="mb-5">
        <Chips value={view} onChange={setView} options={views} />
      </div>

      {view === "Business Costs" ? (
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
          <div className="p-4 md:p-5 border-b border-rule">
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-grey" size={18} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search projects" placeholder="Project, client or phone" className={`${inputClass} pl-10 py-2.5`} />
            </div>
          </div>

          <div className={`hidden ${columns} px-5 py-3 text-xs font-bold text-grey bg-cream border-b border-rule`}>
            <span>Project</span>
            {["Agreed", "Received", "Due", "Spent", "Profit"].map((h) => <span key={h} className="text-right">{h}</span>)}
          </div>

          {visible.length === 0 && <p className="py-12 text-center text-sm text-grey">{term ? "No project matches this search." : "No project here."}</p>}
          <ul className="divide-y divide-rule">
            {visible.map(({ project: p, totals: t }) => (
              <li key={p.id} className={`p-4 md:p-5 ${columns}`}>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5 mb-1.5">
                    <button onClick={() => open(p.id)} className="flex-1 min-w-32 break-words text-left font-semibold text-navy hover:text-primary">{p.name}</button>
                    <PhaseToggle project={p} />
                  </div>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-grey mb-2 empty:hidden">
                    {phaseOf(p.stage) === "Working" && <PrioritySelect project={p} />}
                    {p.client && <span>{p.client}</span>}
                    {phaseOf(p.stage) === "Working" && <Deadline project={p} />}
                  </p>
                  <PaidBar received={t.received} value={t.value} />
                </div>
                <span className="grid grid-cols-2 gap-x-6 gap-y-1.5 mt-3 lg:contents text-sm tabular-nums">
                  {([["Agreed", p.agreedAmount, "text-ink"], ["Received", t.received, "text-ink"], ["Due", t.due, t.due > 0 ? "text-ink font-semibold" : "text-grey"], ["Spent", t.spent, "text-ink"], ["Profit", t.profit, `font-semibold ${profitColour(t.profit)}`]] as const).map(([label, amount, colour]) => (
                    <span key={label} className="flex justify-between lg:block lg:text-right">
                      <span className="text-grey lg:hidden">{label}</span>
                      <span className={colour}>{taka(amount)}</span>
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
