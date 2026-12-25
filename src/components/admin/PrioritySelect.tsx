import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { FINANCE_PROJECTS, priorities, type FinanceProject } from "@/lib/finance";

const colours = {
  High: "bg-red-700 text-white border-red-700",
  Medium: "bg-sun text-navy border-sun",
  Low: "bg-gear text-navy border-gear",
};

async function setPriority(project: FinanceProject, priority: string) {
  try {
    await updateDoc(doc(db, FINANCE_PROJECTS, project.id), { priority });
  } catch (err) {
    console.error("Error changing priority:", err);
    alert("The priority was not changed. Check your connection and try again.");
  }
}

export default function PrioritySelect({ project }: { project: FinanceProject }) {
  return (
    <select aria-label={`Priority of ${project.name}`} value={project.priority ?? ""} onChange={(e) => setPriority(project, e.target.value)}
      className={`rounded-full border pl-2.5 pr-1 py-1 text-xs font-bold ${project.priority ? colours[project.priority] : "bg-white text-grey border-rule"}`}>
      <option value="" className="bg-white text-ink">Set Priority</option>
      {priorities.map((p) => <option key={p} value={p} className="bg-white text-ink">{p} Priority</option>)}
    </select>
  );
}
