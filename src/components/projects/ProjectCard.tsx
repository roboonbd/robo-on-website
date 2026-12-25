import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";
import type { Project } from "@/lib/projects";
import { SmartIcon, type IconName } from "@/components/ui/SmartIcon";

const iconFor = (category = ""): IconName => {
  const name = category.toLowerCase();
  if (name.includes("iot")) return "iot";
  if (name.includes("robot")) return "robotics";
  if (name.includes("pcb")) return "pcb";
  if (name.includes("3d")) return "3d";
  if (name.includes("mechanic")) return "build";
  if (name.includes("app") || name.includes("web") || name.includes("software")) return "software";
  return "embedded";
};

export default function ProjectCard({ project }: { project: Project }) {
  const image = project.images[0];
  const text = project.description;
  const body = (
    <>
      <div className="aspect-[4/3] overflow-hidden bg-sand">
        {image ? (
          <img src={image} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
        ) : (
          <div className="flex h-full items-center justify-center text-navy/30"><Cpu size={64} /></div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2.5 font-medium text-grey"><SmartIcon name={iconFor(project.categories[0])} className="h-7 w-7 text-primary" />{project.categories.join(", ")}</p>
        <h3 className="mt-3 line-clamp-2 text-2xl font-semibold leading-snug text-navy transition-colors group-hover:text-primary">{project.title}</h3>
        {text && <p className="mt-2 line-clamp-3 text-grey">{text}</p>}
        {project.id && (
          <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-primary">
            See The Project <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </span>
        )}
      </div>
    </>
  );
  const box = "card group flex h-full flex-col overflow-hidden rounded-[20px] transition-colors hover:border-primary";
  return project.id ? <Link href={`/projects/project-details/?id=${project.id}`} className={box}>{body}</Link> : <div className={box}>{body}</div>;
}
