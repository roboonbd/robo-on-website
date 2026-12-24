"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import { StartProject, pageTitle, wrap } from "@/components/ui/Brand";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

export default function Projects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        
        // Parallelize fetching Categories and Projects
        const [catSnap, querySnapshot] = await Promise.all([
          getDocs(collection(db, "categories")),
          getDocs(query(collection(db, "projects"), orderBy("createdAt", "desc")))
        ]);

        const catData = catSnap.docs.map(doc => doc.data().name);
        setCategories(["All", ...catData]);

        const projectsData = querySnapshot.docs.map(doc => {
          const d = doc.data();
          const images = d.images || (d.image ? [d.image] : []);
          return {
            id: doc.id,
            ...d,
            images
          };
        });
        
        setProjects(projectsData);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  // Only offer filters that lead somewhere
  const filters = categories.filter((cat) => cat === "All" || projects.some((p) => p.category === cat));

  return (
    <div className="w-full">
      <header className={`${wrap} pt-14 lg:pt-20`}>
        <h1 className={pageTitle}>Things we have built</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink lg:text-xl">Real hardware from our own bench. Open a project to see what is inside.</p>
      </header>

      <section className={`${wrap} min-h-[50vh] pt-10 pb-20 lg:pb-28`}>
        {loading ? (
          <div role="status" className="flex flex-col items-center gap-4 py-24 text-grey">
            <Loader2 size={40} className="animate-spin text-primary" />
            Loading projects...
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
                {filteredProjects.map((project) => <div key={project.id} data-category={project.category}><ProjectCard project={project} /></div>)}
              </div>
            ) : (
              <p className="card rounded-[20px] py-20 text-center text-lg text-grey">No projects to show yet.</p>
            )}
          </>
        )}
      </section>
      <StartProject title="Want something like this?" text="Tell us which project caught your eye and what you would change." />
    </div>
  );
}
