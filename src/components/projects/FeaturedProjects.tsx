"use client";

import { useEffect, useState } from "react";
import ProjectCard from "@/components/projects/ProjectCard";
import { TextLink, sectionTitle, wrap } from "@/components/ui/Brand";
import { LcdLoader } from "@/components/ui/Lcd";
import { getProjects, type Project } from "@/lib/projects";

/** The three newest projects. Hidden when there are none. */
export default function FeaturedProjects({ title }: { title: string }) {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects().then((all) => {
      setFeaturedProjects(all.slice(0, 3));
      setLoading(false);
    });
  }, []);

  if (!loading && featuredProjects.length === 0) return null;
  return (

        <section aria-busy={loading} className={`${wrap} py-20 lg:py-28`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2 className={`${sectionTitle} text-navy`}>{title}</h2>
            <TextLink href="/projects">All Projects</TextLink>
          </div>
          {loading ? (
            <LcdLoader label="Loading Work" className="items-center py-28" />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          )}
        </section>
  );
}
