import { db } from "@/lib/firebase";
import { getProject } from "@/lib/projects";
import { collection, getDocs } from "firebase/firestore";
import ProjectDetailsClient from "./ProjectDetailsClient";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// This function is REQUIRED for 'output: export' with dynamic routes
export async function generateStaticParams() {
  try {
    const querySnapshot = await getDocs(collection(db, "projects"));
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
    }));
  } catch (err) {
    console.error("Error generating static params:", err);
    return [];
  }
}

export default async function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await getProject(id).catch(() => null);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream text-navy">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <Link href="/projects" className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft size={20} /> Back To Projects
        </Link>
      </div>
    );
  }

  return <ProjectDetailsClient project={project} />;
}
