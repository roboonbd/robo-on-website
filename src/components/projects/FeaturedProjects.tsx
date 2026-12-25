"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import ProjectCard from "@/components/projects/ProjectCard";
import { TextLink, sectionTitle, wrap } from "@/components/ui/Brand";
import { LcdLoader } from "@/components/ui/Lcd";
import { db } from "@/lib/firebase";

/** The three newest projects from the admin panel. Hidden when there are none. */
export default function FeaturedProjects({ title }: { title: string }) {
  const [featuredProjects, setFeaturedProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const projectQuery = query(collection(db, "projects"), limit(3), orderBy("createdAt", "desc"));

        const projectSnap = await getDocs(projectQuery);
        const projects = projectSnap.docs.map(doc => {
          const d = doc.data();
          const images = d.images || (d.image ? [d.image] : []);
          return { id: doc.id, ...d, image: images[0] };
        });

        setFeaturedProjects(projects);
      } catch (err) {
        console.error("Error fetching homepage data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (!loading && featuredProjects.length === 0) return null;
  return (

        <section aria-busy={loading} className={`${wrap} py-20 lg:py-28`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2 className={`${sectionTitle} text-navy`}>{title}</h2>
            <TextLink href="/projects">All projects</TextLink>
          </div>
          {loading ? (
            <LcdLoader label="Loading work" className="items-center py-28" />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          )}
        </section>
  );
}
