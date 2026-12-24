"use client";

import { useEffect, useState } from "react";
import { addDoc, collection, doc, getDocs, serverTimestamp, updateDoc } from "firebase/firestore";
import { Save } from "lucide-react";
import { db } from "@/lib/firebase";
import { accountStatuses, FINANCE_PROJECTS, roundTaka, type AccountStatus, type FinanceProject } from "@/lib/finance";
import { Field, inputClass, primaryButton, secondaryButton } from "./FinanceUI";

export default function AccountForm({ project, onDone }: { project?: FinanceProject; onDone: (id?: string) => void }) {
  const [name, setName] = useState(project?.name ?? "");
  const [client, setClient] = useState(project?.client ?? "");
  const [phone, setPhone] = useState(project?.phone ?? "");
  const [agreed, setAgreed] = useState(project ? String(project.agreedAmount) : "");
  const [status, setStatus] = useState<AccountStatus>(project?.status ?? "Running");
  const [note, setNote] = useState(project?.note ?? "");
  const [titles, setTitles] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  // Suggest names already used on the website; any other name can be typed
  useEffect(() => {
    getDocs(collection(db, "projects"))
      .then((snap) => setTitles([...new Set(snap.docs.map((d) => String(d.data().title ?? "")).filter(Boolean))]))
      .catch((err) => console.error("Could not load project names:", err));
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    const data = {
      name: name.trim(),
      client: client.trim(),
      phone: phone.trim(),
      agreedAmount: roundTaka(Number(agreed)),
      status,
      note: note.trim(),
    };
    try {
      if (project) {
        await updateDoc(doc(db, FINANCE_PROJECTS, project.id), data);
        onDone(project.id);
      } else {
        const ref = await addDoc(collection(db, FINANCE_PROJECTS), { ...data, createdAt: serverTimestamp() });
        onDone(ref.id);
      }
    } catch (err) {
      console.error("Error saving project account:", err);
      alert("The project account was not saved. Check your connection and admin access, then try again.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="card rounded-2xl p-5 md:p-8 mb-8">
      <h2 className="text-xl font-bold text-navy mb-6">{project ? "Edit project account" : "New project account"}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <Field label="Project name" className="md:col-span-2">
          <input required maxLength={200} list="finance-project-titles" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          <datalist id="finance-project-titles">{titles.map((t) => <option key={t} value={t} />)}</datalist>
        </Field>
        <Field label="Agreed price (৳)">
          <input required type="number" inputMode="decimal" min="0" step="0.01" value={agreed} onChange={(e) => setAgreed(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Status">
          <select value={status} onChange={(e) => setStatus(e.target.value as AccountStatus)} className={inputClass}>
            {accountStatuses.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Client name">
          <input maxLength={200} value={client} onChange={(e) => setClient(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Client phone">
          <input type="tel" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Note" className="md:col-span-2">
          <input maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} className={inputClass} />
        </Field>
      </div>
      <div className="flex flex-wrap gap-3 mt-6">
        <button type="submit" disabled={saving} className={primaryButton}>
          <Save size={18} /> {saving ? "Saving…" : "Save account"}
        </button>
        <button type="button" onClick={() => onDone()} className={secondaryButton}>Cancel</button>
      </div>
    </form>
  );
}
