"use client";

import { useState } from "react";
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { Plus, Trash2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { BUSINESS, entryName, phaseOf, FINANCE_ENTRIES, partnerOf, partners, roundTaka, taka, takenBy, today, type Account, type FinanceEntry } from "@/lib/finance";

const sheets = {
  income: { title: "Income", colour: "bg-green-700" },
  expense: { title: "Expenses", colour: "bg-navy" },
  taken: { title: "Taken By Partners", colour: "bg-primary" },
};
export type SheetType = keyof typeof sheets;

const field = "w-full min-w-0 bg-white border border-navy/40 rounded-lg px-3 py-2.5 text-navy focus:border-primary outline-none";
const shortDate = (date: string) => date.split("-").reverse().map((part) => part.slice(-2)).join("-");

/** One line of the sheet as a form: adds a new row, or edits `entry`. With `fixedProject`, every row belongs to that project.
 * A row is for a project or, when a partner took the money, for that partner. */
function RowForm({ type, accounts, fixedProject, entry, onDone }: { type: SheetType; accounts: Account[]; fixedProject?: string; entry?: FinanceEntry; onDone?: () => void }) {
  const [date, setDate] = useState(entry?.date ?? today());
  const [name, setName] = useState(entry ? (type === "taken" ? entry.note : entryName(entry)) : "");
  const [amount, setAmount] = useState(entry ? String(entry.amount) : "");
  const [projectId, setProjectId] = useState(entry?.projectId ?? fixedProject ?? BUSINESS);
  const [partner, setPartner] = useState<string>((entry && partnerOf(entry)) ?? "");
  const [saving, setSaving] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const project = accounts.find((a) => a.project.id === projectId)?.project.name;
    // An entry from the finance pages may show its category as the name; leave its note empty then
    const unnamed = entry && !entry.note && name.trim() === entry.category;
    const data = {
      date,
      amount: roundTaka(Number(amount)),
      projectId: partner ? BUSINESS : projectId,
      note: unnamed ? "" : name.trim() || (!partner && project) || "",
      ...(partner && { category: takenBy(partner) }),
    };
    try {
      if (entry) await updateDoc(doc(db, FINANCE_ENTRIES, entry.id), data);
      else await addDoc(collection(db, FINANCE_ENTRIES), { category: "Other", ...data, type: type === "income" ? "income" : "expense", method: "Other", createdAt: serverTimestamp() });
      setName("");
      setAmount("");
      setProjectId(fixedProject ?? BUSINESS);
      setPartner("");
      onDone?.();
    } catch (err) {
      console.error("Error saving entry:", err);
      alert("The row was not saved. Check your connection and admin access, then try again.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!entry || !confirm(`Delete "${entry.note || entry.category}" (${taka(entry.amount)})? This cannot be undone.`)) return;
    try {
      await deleteDoc(doc(db, FINANCE_ENTRIES, entry.id));
    } catch (err) {
      console.error("Error deleting entry:", err);
      alert("The row was not deleted. Try again.");
    }
  };

  const kind = type === "taken" ? "money taken" : type;
  // Lets a withdrawal that was written down as an expense be moved to the partner who took it
  const movable = type === "expense" && entry !== undefined;
  // Working projects first, because most new rows belong to one of them
  const choices = [...accounts.filter((a) => phaseOf(a.project.stage) === "Working"), ...accounts.filter((a) => phaseOf(a.project.stage) === "Delivery")];
  return (
    <form onSubmit={save} className="p-3 bg-cream border-b border-rule">
      {/* Locked while saving, because the form resets when the save ends */}
      <fieldset disabled={saving} className="min-w-0 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:grid-cols-[150px_minmax(0,1fr)_120px] gap-2">
        <input required type="date" aria-label={`Date of ${kind}`} value={date} onChange={(e) => setDate(e.target.value)} className={field} />
        <input required={type !== "taken" && !partner && projectId === BUSINESS} maxLength={500} aria-label={`Name of ${kind}`} placeholder={type === "taken" ? "Note (Optional)" : "Name"} value={name} onChange={(e) => setName(e.target.value)} className={`${field} col-span-2 sm:col-span-1 order-first sm:order-none`} />
        <input required type="number" inputMode="decimal" min="0.01" step="0.01" aria-label={`Amount of ${kind}`} placeholder="৳" value={amount} onChange={(e) => setAmount(e.target.value)} className={field} />
        <div className="col-span-2 sm:col-span-3 flex gap-2">
          {type === "taken" ? (
            <select required aria-label="Who took it" value={partner} onChange={(e) => setPartner(e.target.value)} className={`${field} flex-1`}>
              <option value="">Who Took It?</option>
              {partners.map((p) => <option key={p}>{p}</option>)}
            </select>
          ) : !fixedProject && (accounts.length > 0 || movable) && (
            <select aria-label={`Project of ${kind}`} value={partner ? takenBy(partner) : projectId} className={`${field} flex-1`}
              onChange={(e) => {
                const chosen = partners.find((p) => e.target.value === takenBy(p));
                setPartner(chosen ?? "");
                setProjectId(chosen ? BUSINESS : e.target.value);
              }}>
              <option value={BUSINESS}>No Project</option>
              {choices.map((a) => <option key={a.project.id} value={a.project.id}>{a.project.name}</option>)}
              {movable && <optgroup label="Taken By A Partner">{partners.map((p) => <option key={p} value={takenBy(p)}>{p}</option>)}</optgroup>}
            </select>
          )}
          <button type="submit" className="flex-1 sm:flex-none px-6 py-2.5 rounded-lg bg-primary text-white font-bold hover:bg-navy transition-colors flex items-center justify-center gap-1.5">
            {entry ? "Save" : <><Plus size={18} /> Add</>}
          </button>
          {entry && (
            <>
              <button type="button" onClick={onDone} className="px-3 text-sm font-semibold text-grey hover:text-navy">Cancel</button>
              <button type="button" onClick={remove} aria-label="Delete row" className="px-3 text-grey hover:text-red-700"><Trash2 size={18} /></button>
            </>
          )}
        </div>
      </fieldset>
    </form>
  );
}

export default function DailySheet({ type, rows, accounts, fixedProject, className = "", children }: {
  type: SheetType; rows: FinanceEntry[]; accounts: Account[]; fixedProject?: string; className?: string; children?: React.ReactNode;
}) {
  const [editing, setEditing] = useState<string>();
  const names = new Map(accounts.map((a) => [a.project.id, a.project.name]));
  const { title, colour } = sheets[type];

  return (
    <section aria-label={title} className={`card rounded-2xl overflow-hidden ${className}`}>
      <h2 className={`px-4 py-3 text-lg font-bold text-white ${colour}`}>{title}</h2>
      {children}
      <RowForm type={type} accounts={accounts} fixedProject={fixedProject} />
      {rows.length === 0 && <p className="py-10 text-center text-sm text-grey">Nothing here yet.</p>}
      <ul className="divide-y divide-rule">
        {rows.map((e) => {
          const partner = partnerOf(e);
          const name = partner ?? entryName(e);
          const details = partner ? e.note : [fixedProject ? undefined : names.get(e.projectId), e.category === "Other" ? undefined : e.category]
            .filter((d) => d && d !== name).join(" · ");
          return (
            <li key={e.id}>
              {editing === e.id ? (
                <RowForm type={type} accounts={accounts} fixedProject={fixedProject} entry={e} onDone={() => setEditing(undefined)} />
              ) : (
                <button onClick={() => setEditing(e.id)} title="Edit" className="w-full flex items-baseline gap-3 px-4 py-2.5 text-left hover:bg-primary/5">
                  <span className="text-sm text-grey tabular-nums shrink-0">{shortDate(e.date)}</span>
                  <span className="flex-1 min-w-0 break-words text-ink">
                    {name}
                    {details && details !== name && <span className="block text-xs text-grey">{details}</span>}
                  </span>
                  <span className="font-semibold text-navy tabular-nums">{taka(e.amount)}</span>
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
