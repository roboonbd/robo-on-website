import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";

export default function ProjectCard({ project }: { project: any }) {
  const image = project.images?.[0] || project.image;
  const text = project.description || project.desc;
  const body = (
    <>
      <div className="aspect-[4/3] overflow-hidden border-b-2 border-navy bg-sand">
        {image ? (
          <img src={image} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-navy/30"><Cpu size={64} /></div>
        )}
      </div>
      <div className="flex flex-grow flex-col p-6">
        <div className="flex items-center justify-between gap-3 font-head text-sm font-semibold uppercase tracking-[0.14em]">
          <span className="text-primary">{project.category}</span>
          {project.status && (
            <span className="flex items-center gap-2 text-grey">
              <span className={`h-2.5 w-2.5 rounded-full ${project.status === "Completed" ? "bg-green-600" : "bg-sun"}`} />
              {project.status}
            </span>
          )}
        </div>
        <h3 className="mt-3 text-2xl font-bold uppercase leading-tight text-navy">{project.title}</h3>
        {text && <p className="mt-3 text-grey line-clamp-3">{text}</p>}
        {project.id && (
          <span className="mt-auto flex items-center gap-2 pt-5 font-semibold text-navy group-hover:text-primary">
            View project <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </span>
        )}
      </div>
    </>
  );
  const box = "poster-card group flex h-full flex-col overflow-hidden rounded-[18px]";
  return project.id ? <Link href={`/projects/project-details/?id=${project.id}`} className={box}>{body}</Link> : <div className={box}>{body}</div>;
}
