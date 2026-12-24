import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { FINANCE_PROJECTS, isLate, pipeline, showDate, today, type FinanceProject, type Stage } from "@/lib/finance";

export async function moveToStage(project: FinanceProject, stage: Stage) {
  if (stage === project.stage) return;
  try {
    await updateDoc(doc(db, FINANCE_PROJECTS, project.id), {
      stage,
      history: [...project.history, { stage, date: today() }],
    });
  } catch (err) {
    console.error("Error changing stage:", err);
    alert("The stage was not changed. Check your connection and try again.");
  }
}

/** One bar per pipeline step. A paused or cancelled project shows how far it got. */
export function StageSteps({ project }: { project: FinanceProject }) {
  const order = pipeline as readonly string[];
  const current = order.indexOf(project.stage);
  const paused = current < 0;
  const reached = paused ? order.indexOf(project.history.findLast((h) => order.includes(h.stage))?.stage ?? "") : current;
  return (
    <div className="flex gap-1" role="img" aria-label={`${project.stage}, step ${reached + 1} of ${order.length}`}>
      {order.map((step, i) => (
        <span key={step} title={step}
          className={`h-2 flex-1 rounded-full ${i > reached ? "bg-sand" : paused ? "bg-gear" : project.stage === "Delivered" ? "bg-green-700" : "bg-primary"}`} />
      ))}
    </div>
  );
}

export function Deadline({ project }: { project: FinanceProject }) {
  if (!project.deadline) return <span className="text-grey">No deadline</span>;
  const late = isLate(project);
  return <span className={late ? "text-red-700 font-semibold" : "text-grey"}>{late ? "Late, was due" : "Due"} {showDate(project.deadline)}</span>;
}
