"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, HandCoins, Hourglass, ListChecks, Wallet, Wrench } from "lucide-react";
import { addTotals, isClosed, isLate, monthTotals, taka, today, type Account, type FinanceEntry } from "@/lib/finance";
import { getProjects, type Project } from "@/lib/projects";
import AccountsGate from "@/components/admin/AccountsGate";
import MonthlyIncome from "@/components/admin/MonthlyIncome";
import { MoneyTile, StageTag, Tile } from "@/components/admin/FinanceUI";
import { Deadline, StageSteps } from "@/components/admin/StageSteps";

const shortcuts = [
  { href: "/admin/tracker", icon: ListChecks, title: "Project tracker", text: "Add a project or move its stage" },
  { href: "/admin/finances", icon: Wallet, title: "Finances", text: "Add payments, costs and boosting" },
  { href: "/admin/projects", icon: Wrench, title: "Website projects", text: "Choose what visitors see" },
];

export default function AdminDashboard() {
  return (
    <AccountsGate backLabel="Dashboard">
      {(data) => <Overview {...data} />}
    </AccountsGate>
  );
}

const nameKey = (name: string) => name.trim().toLowerCase();

function Overview({ accounts, entries, open }: { accounts: Account[]; entries: FinanceEntry[]; open: (id: string) => void }) {
  const [website, setWebsite] = useState<Project[]>([]);

  useEffect(() => {
    getProjects().then(setWebsite);
  }, []);

  const tracked = accounts.map((a) => a.project);
  const running = tracked
    .filter((p) => !isClosed(p.stage))
    .sort((a, b) => (a.deadline || "9999").localeCompare(b.deadline || "9999"));
  const late = running.filter(isLate).length;
  // A finished project can be in the tracker, on the website or in both, so count each name once
  const trackedNames = new Set(tracked.map((p) => nameKey(p.name)));
  const completed =
    tracked.filter((p) => p.stage === "Delivered").length +
    website.filter((p) => p.status === "Completed" && !trackedNames.has(nameKey(p.title))).length;

  const month = monthTotals(entries, today().slice(0, 7));
  const total = addTotals(accounts.map((a) => a.totals));

  return (
    <div className="max-w-7xl mx-auto pb-20 space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Tile label="Active projects" value={running.length} hint={late > 0 ? `${late} past the deadline` : "In the project tracker"} icon={Clock} />
        <Tile label="Completed projects" value={completed} hint="Tracker and website" icon={CheckCircle2} />
        <MoneyTile label="Income this month" amount={month.received} hint={`${taka(month.profit)} after costs`} icon={HandCoins} />
        <MoneyTile label="Due" amount={total.due} hint="Clients still owe" icon={Hourglass} />
      </div>

      <MonthlyIncome accounts={accounts} entries={entries} open={open} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <section className="lg:col-span-2 card rounded-2xl p-5 md:p-6">
          <div className="flex justify-between items-center gap-4 mb-2">
            <h2 className="text-xl font-bold text-navy">Active projects</h2>
            <Link href="/admin/tracker" className="text-sm font-semibold text-primary hover:text-navy flex items-center gap-1">All projects <ArrowRight size={16} /></Link>
          </div>
          {running.length === 0 ? (
            <p className="py-12 text-center text-sm text-grey">No active projects. Add one in the project tracker.</p>
          ) : (
            <ul className="divide-y divide-rule">
              {running.map((p) => (
                <li key={p.id}>
                  <button onClick={() => open(p.id)} className="w-full text-left py-4 group">
                    <span className="flex items-center justify-between gap-3 mb-1">
                      <span className="font-semibold text-navy group-hover:text-primary min-w-0 break-words">{p.name}</span>
                      <StageTag stage={p.stage} />
                    </span>
                    <span className="block text-xs text-grey mb-2.5"><Deadline project={p} /></span>
                    <StageSteps project={p} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <nav aria-label="Shortcuts" className="card rounded-2xl p-3">
          {shortcuts.map(({ href, icon: Icon, title, text }) => (
            <Link key={href} href={href} className="flex items-center gap-4 p-3 rounded-xl hover:bg-primary/10 group">
              <Icon size={20} className="text-primary shrink-0" />
              <span>
                <span className="block font-semibold text-navy group-hover:text-primary">{title}</span>
                <span className="block text-xs text-grey">{text}</span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
