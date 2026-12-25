"use client";

import { useState, useEffect } from "react";
import { LcdLoader } from "@/components/ui/Lcd";
import ProjectCard from "@/components/projects/ProjectCard";
import { StartProject, pageTitle, wrap } from "@/components/ui/Brand";
import { db } from "@/lib/firebase";
import { baseCategories, getProjects, type Project } from "@/lib/projects";
import { collection, getDocs } from "firebase/firestore";

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const [names, all] = await Promise.all([
        getDocs(collection(db, "categories")).then((snap) => snap.docs.map((d) => d.data().name as string)).catch(() => []),
        getProjects(),
      ]);
      setCategories(["All", ...new Set([...baseCategories, ...names, ...all.flatMap((p) => p.categories)])]);
      setProjects(all);
      setLoading(false);
    }
    fetchData();
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.categories.includes(activeCategory));

  // Only offer filters that lead somewhere
  const filters = categories.filter((cat) => cat === "All" || projects.some((p) => p.categories.includes(cat)));

  return (
    <div className="w-full">
      <header className={`${wrap} pt-14 lg:pt-20`}>
        <h1 className={pageTitle}>Things We Have Built</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink lg:text-xl">Real projects from our own bench. Open a project to see what is inside.</p>
      </header>

      <section className={`${wrap} min-h-[50vh] pt-10 pb-20 lg:pb-28`}>
        {loading ? (
          <div role="status" className="flex flex-col items-center gap-4 py-24 text-grey">
            <LcdLoader label="Loading Work" />
          </div>
        ) : (
          <>
            {filters.length > 2 && (
              <div className="mb-10 flex flex-wrap gap-2">
                {filters.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={activeCategory === cat}
                    className="min-h-11 rounded-full border border-navy/30 px-5 font-medium text-navy transition-colors hover:border-primary aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
            {filteredProjects.length > 0 ? (
              <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => <div key={project.id} data-category={project.categories.join("|")}><ProjectCard project={project} /></div>)}
              </div>
            ) : (
              <p className="card rounded-[20px] py-20 text-center text-lg text-grey">No projects to show yet.</p>
            )}
          </>
        )}
      </section>
      <StartProject title="Want Something Like This?" text="Tell us which project caught your eye and what you would change." />
    </div>
  );
}
