import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";

export default function ProjectCard({ project, large = false }: { project: any; large?: boolean }) {
  const image = project.images?.[0] || project.image;
  const text = project.description || project.desc;
  const body = (
    <>
      <div className={`overflow-hidden rounded-[20px] bg-sand ${large ? "aspect-[4/3] lg:aspect-auto lg:h-[480px]" : "aspect-[4/3]"}`}>
        {image ? (
          <img src={image} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <div className="flex h-full items-center justify-center text-navy/30"><Cpu size={64} /></div>
        )}
      </div>
      <div className={large ? "pt-5 lg:flex lg:flex-col lg:justify-center lg:py-10" : "pt-5"}>
        <p className="font-medium text-grey">{project.category}</p>
        <h3 className={`mt-1 font-semibold leading-snug text-navy transition-colors group-hover:text-primary ${large ? "text-3xl lg:text-4xl" : "text-2xl"}`}>{project.title}</h3>
        {text && <p className={`mt-2 text-grey ${large ? "text-lg line-clamp-4" : "line-clamp-2"}`}>{text}</p>}
        {project.id && (
          <span className="mt-4 inline-flex items-center gap-2 font-semibold text-primary">
            See the project <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </span>
        )}
      </div>
    </>
  );
  const box = `group block ${large ? "lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12" : ""}`;
  return project.id ? <Link href={`/projects/project-details/?id=${project.id}`} className={box}>{body}</Link> : <div className={box}>{body}</div>;
}
