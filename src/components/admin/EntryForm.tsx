"use client";

import { useState } from "react";
import { addDoc, collection, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { ArrowDownLeft, ArrowUpRight, Save } from "lucide-react";
import { db } from "@/lib/firebase";
import { entryCategories, FINANCE_ENTRIES, paymentMethods, roundTaka, today, type EntryType, type FinanceEntry } from "@/lib/finance";
import { Field, inputClass, primaryButton, secondaryButton } from "./FinanceUI";

const typeButtons = [
  { type: "income" as const, label: "Money received", icon: ArrowDownLeft, active: "bg-green-700 text-white" },
  { type: "expense" as const, label: "Money spent", icon: ArrowUpRight, active: "bg-navy text-white" },
];

export default function EntryForm({ projectId, entry, onDone }: { projectId: string; entry?: FinanceEntry; onDone: () => void }) {
  const [type, setType] = useState<EntryType>(entry?.type ?? "income");
  const [amount, setAmount] = useState(entry ? String(entry.amount) : "");
  const [category, setCategory] = useState(entry?.category ?? entryCategories.income[0]);
  const [method, setMethod] = useState(entry?.method ?? paymentMethods[0]);
  const [date, setDate] = useState(entry?.date ?? today());
  const [note, setNote] = useState(entry?.note ?? "");
  const [saving, setSaving] = useState(false);

  const chooseType = (next: EntryType) => {
    if (next === type) return;
    setType(next);
    setCategory(entryCategories[next][0]);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const data = { projectId, type, amount: roundTaka(Number(amount)), category, method, date, note: note.trim() };
    try {
      if (entry) await updateDoc(doc(db, FINANCE_ENTRIES, entry.id), data);
      else await addDoc(collection(db, FINANCE_ENTRIES), { ...data, createdAt: serverTimestamp() });
      setAmount("");
      setNote("");
      onDone();
    } catch (err) {
      console.error("Error saving entry:", err);
      alert("The entry was not saved. Check your connection and admin access, then try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="card rounded-2xl p-5 md:p-6">
      <h3 className="text-lg font-bold text-navy mb-4">{entry ? "Edit entry" : "Add entry"}</h3>
      <div className="grid grid-cols-2 gap-1 p-1 mb-5 rounded-xl bg-cream border border-rule">
        {typeButtons.map(({ type: t, label, icon: Icon, active }) => (
          <button
            key={t}
            type="button"
            aria-pressed={type === t}
            onClick={() => chooseType(t)}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${type === t ? active : "text-grey hover:text-navy"}`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Amount (৳)">
          <input required type="number" inputMode="decimal" min="0.01" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Date">
          <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
        </Field>
        <Field label={type === "income" ? "Payment for" : "Spent on"}>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
            {entryCategories[type].map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Method">
          <select value={method} onChange={(e) => setMethod(e.target.value)} className={inputClass}>
            {paymentMethods.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>
        <Field label="Note" className="col-span-2">
          <input maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} className={inputClass} />
        </Field>
      </div>
      <div className="flex flex-wrap gap-3 mt-5">
        <button type="submit" disabled={saving} className={primaryButton}>
          <Save size={18} /> {saving ? "Saving…" : "Save entry"}
        </button>
        {entry && <button type="button" onClick={onDone} className={secondaryButton}>Cancel</button>}
      </div>
    </form>
  );
}
