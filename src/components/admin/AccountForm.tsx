"use client";

import { useEffect, useState } from "react";
import { collection, doc, getDocs, serverTimestamp, updateDoc, writeBatch } from "firebase/firestore";
import { Save } from "lucide-react";
import { db } from "@/lib/firebase";
import { FINANCE_ENTRIES, FINANCE_PROJECTS, phaseOf, phases, priorities, roundTaka, stageFor, today, type FinanceProject, type Phase } from "@/lib/finance";
import { Field, inputClass, primaryButton, secondaryButton } from "./FinanceUI";

export default function AccountForm({ project, onDone }: { project?: FinanceProject; onDone: (id?: string) => void }) {
  const [name, setName] = useState(project?.name ?? "");
  const [client, setClient] = useState(project?.client ?? "");
  const [phone, setPhone] = useState(project?.phone ?? "");
  const [agreed, setAgreed] = useState(project ? String(project.agreedAmount) : "");
  const [advance, setAdvance] = useState("");
  const [phase, setPhase] = useState<Phase>(project ? phaseOf(project.stage) : "Working");
  const [priority, setPriority] = useState<string>(project?.priority ?? "");
  const [deadline, setDeadline] = useState(project?.deadline ?? "");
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
    const stage = stageFor(phase, project?.stage);
    const data = {
      name: name.trim(),
      client: client.trim(),
      phone: phone.trim(),
      agreedAmount: roundTaka(Number(agreed)),
      stage,
      deadline,
      priority,
      ...(stage !== project?.stage && { history: [...(project?.history ?? []), { stage, date: today() }] }),
      note: note.trim(),
    };
    try {
      if (project) {
        await updateDoc(doc(db, FINANCE_PROJECTS, project.id), data);
        onDone(project.id);
      } else {
        const ref = doc(collection(db, FINANCE_PROJECTS));
        // One batch, so a project is never saved without its advance
        const batch = writeBatch(db);
        batch.set(ref, { ...data, tasks: [], createdAt: serverTimestamp() });
        const paid = roundTaka(Number(advance));
        if (paid > 0) {
          batch.set(doc(collection(db, FINANCE_ENTRIES)), {
            projectId: ref.id, type: "income", amount: paid, category: "Advance", method: "Other", date: today(), note: "", createdAt: serverTimestamp(),
          });
        }
        await batch.commit();
        onDone(ref.id);
      }
    } catch (err) {
      console.error("Error saving project account:", err);
      alert("The project was not saved. Check your connection and admin access, then try again.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="card rounded-2xl p-5 md:p-8 mb-8">
      <h2 className="text-xl font-bold text-navy mb-6">{project ? "Edit Project" : "New Project"}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <Field label="Project name" className="md:col-span-2">
          <input required maxLength={200} list="finance-project-titles" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          <datalist id="finance-project-titles">{titles.map((t) => <option key={t} value={t} />)}</datalist>
        </Field>
        <Field label="Agreed price (৳)">
          <input required type="number" inputMode="decimal" min="0" step="0.01" value={agreed} onChange={(e) => setAgreed(e.target.value)} className={inputClass} />
        </Field>
        {!project && (
          <Field label="Advance received today (৳)">
            <input type="number" inputMode="decimal" min="0" step="0.01" placeholder="Optional" value={advance} onChange={(e) => setAdvance(e.target.value)} className={inputClass} />
          </Field>
        )}
        <Field label="Status">
          <select value={phase} onChange={(e) => setPhase(e.target.value as Phase)} className={inputClass}>
            {phases.map((p) => <option key={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="Priority">
          <select value={priority} onChange={(e) => setPriority(e.target.value)} className={inputClass}>
            <option value="">Not Set</option>
            {priorities.map((p) => <option key={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="Client name">
          <input maxLength={200} value={client} onChange={(e) => setClient(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Client phone">
          <input type="tel" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Deadline">
          <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Note">
          <input maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} className={inputClass} />
        </Field>
      </div>
      <div className="flex flex-wrap gap-3 mt-6">
        <button type="submit" disabled={saving} className={primaryButton}>
          <Save size={18} /> {saving ? "Saving…" : "Save Project"}
        </button>
        <button type="button" onClick={() => onDone()} className={secondaryButton}>Cancel</button>
      </div>
    </form>
  );
}
