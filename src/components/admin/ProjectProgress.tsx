"use client";

import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { ArrowRight, Plus, X } from "lucide-react";
import { db } from "@/lib/firebase";
import { FINANCE_PROJECTS, nextStage, showDate, stages, type FinanceProject, type Stage, type Task } from "@/lib/finance";
import { Field, inputClass, primaryButton, secondaryButton } from "./FinanceUI";
import { Deadline, moveToStage, StageSteps } from "./StageSteps";

export default function ProjectProgress({ project }: { project: FinanceProject }) {
  const [newTask, setNewTask] = useState("");
  const { tasks } = project;
  const next = nextStage(project.stage);

  const saveTasks = async (updated: Task[]) => {
    try {
      await updateDoc(doc(db, FINANCE_PROJECTS, project.id), { tasks: updated });
      return true;
    } catch (err) {
      console.error("Error saving tasks:", err);
      alert("The task list was not saved. Check your connection and try again.");
      return false;
    }
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = newTask.trim();
    if (!text) return;
    // Clear before saving, so a quickly typed next task is not wiped when the save ends
    setNewTask("");
    if (!(await saveTasks([...tasks, { text, done: false }]))) setNewTask(text);
  };

  return (
    <section className="card rounded-2xl p-5 md:p-6 mb-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-lg font-bold text-navy mb-4">Progress</h2>
        <StageSteps project={project} />
        <p className="text-sm mt-2 mb-5"><Deadline project={project} /></p>
        <div className="flex flex-wrap items-end gap-3">
          <Field label="Current stage" className="flex-1 min-w-44">
            <select value={project.stage} onChange={(e) => moveToStage(project, e.target.value as Stage)} className={inputClass}>
              {stages.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
          {next && <button onClick={() => moveToStage(project, next)} className={`${primaryButton} py-3`}>Next: {next} <ArrowRight size={16} /></button>}
        </div>
        <ul className="mt-5 text-sm text-grey space-y-1">
          {project.history.slice(-5).map((h, i) => <li key={i}>{showDate(h.date)}: <span className="text-ink">{h.stage}</span></li>)}
        </ul>
      </div>
      <div>
        <h2 className="text-lg font-bold text-navy mb-4">Tasks {tasks.length > 0 && `(${tasks.filter((t) => t.done).length} of ${tasks.length} done)`}</h2>
        <ul className="mb-4">
          {tasks.map((t, i) => (
            <li key={i} className="flex items-center gap-2">
              <label className="flex items-center gap-3 flex-1 min-w-0 py-2 text-sm">
                <input type="checkbox" checked={t.done} onChange={() => saveTasks(tasks.map((x, j) => (j === i ? { ...x, done: !x.done } : x)))} className="size-5 shrink-0 accent-primary" />
                <span className={`break-words min-w-0 ${t.done ? "line-through text-grey" : "text-ink"}`}>{t.text}</span>
              </label>
              <button onClick={() => saveTasks(tasks.filter((_, j) => j !== i))} aria-label={`Remove task ${t.text}`} className="p-2 text-grey hover:text-red-700"><X size={16} /></button>
            </li>
          ))}
        </ul>
        <form onSubmit={addTask} className="flex gap-2">
          <input value={newTask} onChange={(e) => setNewTask(e.target.value)} maxLength={300} aria-label="New task" placeholder="Add a task" className={inputClass} />
          <button type="submit" aria-label="Add task" className={`${secondaryButton} px-4`}><Plus size={18} /></button>
        </form>
      </div>
    </section>
  );
}
