"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import { Dots, Plus, PosterTitle, RobotTeam, Swoosh, btnSun } from "@/components/ui/PosterArt";
import Link from "next/link";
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

  return (
    <div className="w-full">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-20 flex items-end justify-between gap-8">
        <div className="w-fit">
          <PosterTitle as="h1" top="Engineering" bottom="Portfolio" />
          <Swoosh className="mt-3 h-4 w-full text-navy" />
        </div>
        <div className="hidden md:flex items-start gap-6 text-primary">
          <Dots className="mt-4" />
          <RobotTeam className="h-36 w-auto" />
          <Plus />
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 min-h-[50vh]">
        {loading ? (
          <div role="status" className="flex flex-col items-center gap-4 py-24 text-grey">
            <Loader2 size={44} className="animate-spin text-primary" />
            Loading projects...
          </div>
        ) : (
          <>
            {categories.length > 1 && (
              <div className="mb-10 flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={activeCategory === cat}
                    className={`rounded-full border-2 border-navy px-5 py-2.5 font-head font-semibold uppercase tracking-[0.1em] transition-colors ${
                      activeCategory === cat ? "bg-navy text-white" : "bg-white text-navy hover:text-primary"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
            {filteredProjects.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
              </div>
            ) : (
              <p className="rounded-[18px] border-2 border-dashed border-navy/40 bg-white py-20 text-center text-lg text-grey">No projects in this category yet</p>
            )}
          </>
        )}
      </section>

      <section className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl lg:text-4xl font-bold uppercase">Have a challenging idea in mind?</h2>
          <Link href="/contact" className={`${btnSun} self-start`}>Let&apos;s Build It Together <ArrowRight size={20} /></Link>
        </div>
      </section>
    </div>
  );
}
