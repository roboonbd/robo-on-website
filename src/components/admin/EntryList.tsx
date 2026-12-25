import { deleteDoc, doc } from "firebase/firestore";
import { ArrowDownLeft, ArrowUpRight, Edit2, Trash2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { entryName, FINANCE_ENTRIES, showDate, taka, type FinanceEntry } from "@/lib/finance";

export default function EntryList({ entries, onEdit, onDeleted }: {
  entries: FinanceEntry[]; onEdit: (entry: FinanceEntry) => void; onDeleted: (id: string) => void;
}) {
  const remove = async (entry: FinanceEntry) => {
    if (!confirm(`Delete this ${taka(entry.amount)} entry? This cannot be undone.`)) return;
    try {
      await deleteDoc(doc(db, FINANCE_ENTRIES, entry.id));
      onDeleted(entry.id);
    } catch (err) {
      console.error("Error deleting entry:", err);
      alert("The entry was not deleted. Try again.");
    }
  };

  return (
    <ul className="divide-y divide-rule">
      {entries.map((e) => {
        const income = e.type === "income";
        // Rows from the daily sheet have a name but no category or method
        const plain = e.category === "Other";
        const Icon = income ? ArrowDownLeft : ArrowUpRight;
        return (
          <li key={e.id} className="flex items-start gap-3 py-4">
            <span className={`p-2 rounded-lg shrink-0 ${income ? "bg-green-500/10 text-green-700" : "bg-navy/10 text-navy"}`}><Icon size={16} /></span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-navy text-sm break-words">{plain ? entryName(e) : e.category}</p>
              <p className="text-xs text-grey">{showDate(e.date)}{e.method !== "Other" && `, ${e.method}`}</p>
              {e.note && !plain && <p className="text-sm text-ink mt-1 break-words">{e.note}</p>}
            </div>
            <div className="text-right shrink-0">
              <p className={`font-semibold tabular-nums ${income ? "text-green-700" : "text-navy"}`}>{income ? "+" : "−"}{taka(e.amount)}</p>
              <div className="flex justify-end gap-1 mt-1">
                <button onClick={() => onEdit(e)} aria-label={`Edit ${plain ? entryName(e) : e.category} entry`} className="p-1.5 text-grey hover:text-primary"><Edit2 size={15} /></button>
                <button onClick={() => remove(e)} aria-label={`Delete ${plain ? entryName(e) : e.category} entry`} className="p-1.5 text-grey hover:text-red-700"><Trash2 size={15} /></button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
