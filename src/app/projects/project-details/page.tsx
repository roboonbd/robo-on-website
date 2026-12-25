"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getProject, type Project } from "@/lib/projects";
import ProjectDetailsClient from "../[id]/ProjectDetailsClient";
import { LcdLoader } from "@/components/ui/Lcd";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

function ProjectDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProject() {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        setProject(await getProject(id));
      } catch (err) {
        console.error("Error fetching project:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream text-navy">
        <LcdLoader label="Loading Project" className="mb-4" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream text-navy">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <p className="text-grey mb-8">The project you are looking for doesn't exist or has been removed.</p>
        <Link href="/projects" className="text-primary hover:underline flex items-center gap-2 bg-white px-6 py-3 rounded-full border border-rule transition-all">
          <ArrowLeft size={20} /> Back To Projects
        </Link>
      </div>
    );
  }

  return <ProjectDetailsClient project={project} />;
}

export default function ProjectDetailsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream text-navy">
        <LcdLoader label="Loading Project" className="mb-4" />
      </div>
    }>
      <ProjectDetailContent />
    </Suspense>
  );
}
