"use client";

import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { ChevronDown, Plus, X } from "lucide-react";
import { db } from "@/lib/firebase";
import { FINANCE_PROJECTS, type FinanceProject, type Task } from "@/lib/finance";
import { inputClass, secondaryButton } from "./FinanceUI";

export default function ProjectTasks({ project }: { project: FinanceProject }) {
  const [newTask, setNewTask] = useState("");
  const { tasks } = project;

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
    <details className="card rounded-2xl group">
      <summary className="flex items-center justify-between gap-3 p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <h2 className="text-lg font-bold text-navy">Tasks {tasks.length > 0 && `(${tasks.filter((t) => t.done).length} Of ${tasks.length} Done)`}</h2>
        <ChevronDown size={20} className="text-grey transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-5">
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
    </details>
  );
}
