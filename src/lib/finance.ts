export const FINANCE_PROJECTS = "financeProjects";
export const FINANCE_ENTRIES = "financeEntries";

/** Every stage a saved project may hold. firestore.rules checks new values against this same list. */
export type Stage = "Planning" | "Buying parts" | "Building" | "Testing" | "Ready to deliver" | "Delivered" | "On hold" | "Cancelled";

/** The admin pages show two phases only. Projects saved with the older, finer stages keep them and are grouped here. */
export const phases = ["Working", "Delivery"] as const;
export type Phase = (typeof phases)[number];

export const phaseOf = (stage: Stage): Phase => (stage === "Delivered" || stage === "Cancelled" ? "Delivery" : "Working");

/** The stage to save for a phase. A project already in that phase keeps the stage it has. */
export function stageFor(phase: Phase, current?: Stage): Stage {
  if (current && phaseOf(current) === phase) return current;
  return phase === "Delivery" ? "Delivered" : "Building";
}

/** Set by hand, most urgent first */
export const priorities = ["High", "Medium", "Low"] as const;
export type Priority = (typeof priorities)[number];

/** Working projects before delivered ones, then by priority, with projects that have none last */
export function byPriority(a: FinanceProject, b: FinanceProject) {
  const rank = (p: FinanceProject) => (phaseOf(p.stage) === "Delivery" ? 10 : p.priority ? priorities.indexOf(p.priority) : 5);
  return rank(a) - rank(b);
}

/** projectId of entries that belong to no project, such as page boosting */
export const BUSINESS = "";
export const businessCategories = ["Boosting", "Salary", "Office rent", "Internet & phone", "Software & hosting", "Tools", "Transport", "Other"];

/**
 * The owners, who take money from the fund as their share of profit. It is saved as an expense entry with the
 * category below, so firestore.rules needs no change, but it never counts as a cost or lowers the profit.
 */
export const partners = ["Naeem", "Nihal"] as const;
export const takenBy = (partner: string) => `Taken by ${partner}`;
export const partnerOf = (e: FinanceEntry) => (e.type === "expense" ? partners.find((p) => e.category === takenBy(p)) : undefined);

export const paymentMethods = ["Cash", "bKash", "Nagad", "Bank", "Other"];
export const entryCategories = {
  income: ["Advance", "Installment", "Final payment", "Other"],
  expense: ["Components", "PCB", "3D printing", "Labour", "Boosting", "Transport", "Tools", "Other"],
};
export type EntryType = keyof typeof entryCategories;

export interface Task {
  text: string;
  done: boolean;
}

export interface FinanceProject {
  id: string;
  name: string;
  client: string;
  phone: string;
  agreedAmount: number;
  stage: Stage;
  /** Every stage the project has entered, oldest first */
  history: { stage: Stage; date: string }[];
  deadline: string; // YYYY-MM-DD or empty
  /** Missing or empty until someone sets it */
  priority?: Priority | "";
  tasks: Task[];
  note: string;
}

export interface FinanceEntry {
  id: string;
  projectId: string;
  type: EntryType;
  amount: number;
  category: string;
  method: string;
  date: string; // YYYY-MM-DD
  note: string;
}

export interface Account {
  project: FinanceProject;
  entries: FinanceEntry[];
  totals: Totals;
}

export interface Totals {
  value: number;
  received: number;
  due: number;
  spent: number;
  profit: number;
  expectedProfit: number;
}

export const roundTaka = (n: number) => Math.round(n * 100) / 100;

export const sumOf = (entries: FinanceEntry[], type: EntryType) =>
  roundTaka(entries.reduce((sum, e) => (e.type === type ? sum + e.amount : sum), 0));

export function projectTotals(project: FinanceProject, entries: FinanceEntry[]): Totals {
  const received = sumOf(entries, "income");
  const spent = sumOf(entries, "expense");
  // Nothing more is owed on a cancelled project, and extra payments raise its value
  const value = project.stage === "Cancelled" ? received : Math.max(project.agreedAmount, received);
  return {
    value,
    received,
    due: roundTaka(value - received),
    spent,
    profit: roundTaka(received - spent),
    expectedProfit: roundTaka(value - spent),
  };
}

export function addTotals(all: Totals[]): Totals {
  const sum: Totals = { value: 0, received: 0, due: 0, spent: 0, profit: 0, expectedProfit: 0 };
  for (const t of all) {
    for (const key of Object.keys(sum) as (keyof Totals)[]) sum[key] = roundTaka(sum[key] + t[key]);
  }
  return sum;
}

/** Built-in categories followed by the ones already typed in for the same kind of entry */
export function categoriesFor(type: EntryType, business: boolean, entries: FinanceEntry[]) {
  const used = entries.filter((e) => e.type === type && (e.projectId === BUSINESS) === business && !partnerOf(e)).map((e) => e.category);
  return [...new Set([...(business ? businessCategories : entryCategories[type]), ...used])];
}

/** Income, costs, profit and what the partners took, for the entries whose date starts with `period` (a day, a month or "" for all) */
export function periodTotals(entries: FinanceEntry[], period: string) {
  const own = entries.filter((e) => e.date.startsWith(period));
  const income = sumOf(own, "income");
  const expense = sumOf(own.filter((e) => !partnerOf(e)), "expense");
  const taken = sumOf(own.filter(partnerOf), "expense");
  return { income, expense, profit: roundTaka(income - expense), taken };
}

/** What a row is called: the name typed for it, or its category when there is none */
export const entryName = (e: FinanceEntry) => e.note || e.category;

export const isLate = (p: FinanceProject) => p.deadline !== "" && p.deadline < today() && phaseOf(p.stage) === "Working";

export function taka(n: number) {
  const digits = Math.abs(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  return `${n < 0 ? "−" : ""}৳${digits}`;
}

export function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export function showDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function csvCell(value: string | number) {
  if (typeof value === "number") return String(value);
  // A leading = + - @ would run as a formula in Excel
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function toCsv(rows: (string | number)[][]) {
  // The BOM makes Excel read Bangla text correctly
  return "\uFEFF" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
}

export function downloadCsv(filename: string, rows: (string | number)[][]) {
  const url = URL.createObjectURL(new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
