import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { FINANCE_PROJECTS, isLate, phaseOf, phases, showDate, stageFor, today, type FinanceProject, type Phase } from "@/lib/finance";

async function moveTo(project: FinanceProject, phase: Phase) {
  const stage = stageFor(phase, project.stage);
  if (stage === project.stage) return;
  try {
    await updateDoc(doc(db, FINANCE_PROJECTS, project.id), {
      stage,
      history: [...project.history, { stage, date: today() }],
    });
  } catch (err) {
    console.error("Error changing phase:", err);
    alert("The project status was not changed. Check your connection and try again.");
  }
}

export default function PhaseToggle({ project }: { project: FinanceProject }) {
  const current = phaseOf(project.stage);
  return (
    <span className="inline-flex items-center gap-2 shrink-0">
      <span role="group" aria-label={`Status of ${project.name}`} className="inline-flex rounded-full bg-sand p-0.5">
        {phases.map((phase) => (
          <button key={phase} type="button" onClick={() => moveTo(project, phase)} aria-pressed={current === phase}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${current !== phase ? "text-grey hover:text-navy" : phase === "Delivery" ? "bg-green-700 text-white" : "bg-primary text-white"}`}>
            {phase}
          </button>
        ))}
      </span>
      {project.stage === "Cancelled" && <span className="text-xs text-grey">Cancelled</span>}
    </span>
  );
}

export function Deadline({ project }: { project: FinanceProject }) {
  if (!project.deadline) return null;
  const late = isLate(project);
  return <span className={late ? "text-red-700 font-semibold" : ""}>{late ? "Late, deadline was" : "Deadline"} {showDate(project.deadline)}</span>;
}
