export const FINANCE_PROJECTS = "financeProjects";
export const FINANCE_ENTRIES = "financeEntries";

/** The normal path of a project, in order */
export const pipeline = ["Planning", "Buying parts", "Building", "Testing", "Ready to deliver", "Delivered"] as const;
export const stages = [...pipeline, "On hold", "Cancelled"] as const;
export type Stage = (typeof stages)[number];

export const isClosed = (stage: Stage) => stage === "Delivered" || stage === "Cancelled";

export function nextStage(stage: Stage): Stage | undefined {
  const step = (pipeline as readonly string[]).indexOf(stage);
  return step < 0 ? undefined : pipeline[step + 1];
}

/** projectId of costs that belong to the whole business, such as page boosting */
export const BUSINESS = "";
export const businessCategories = ["Boosting", "Salary", "Office rent", "Internet & phone", "Software & hosting", "Tools", "Transport", "Other"];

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
  const used = entries.filter((e) => e.type === type && (e.projectId === BUSINESS) === business).map((e) => e.category);
  return [...new Set([...(business ? businessCategories : entryCategories[type]), ...used])];
}

/** Money moved in one month (YYYY-MM), with the income split by project, largest first */
export function monthTotals(entries: FinanceEntry[], month: string) {
  const own = entries.filter((e) => e.date.startsWith(month));
  const income = new Map<string, number>();
  for (const e of own) {
    if (e.type === "income") income.set(e.projectId, roundTaka((income.get(e.projectId) ?? 0) + e.amount));
  }
  const received = sumOf(own, "income");
  const spent = sumOf(own, "expense");
  return { month, received, spent, profit: roundTaka(received - spent), income: [...income].sort((a, b) => b[1] - a[1]) };
}

export const isLate = (p: FinanceProject) => p.deadline !== "" && p.deadline < today() && !isClosed(p.stage);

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
