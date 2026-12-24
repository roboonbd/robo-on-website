"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Robot } from "@/components/ui/Brand";

const spots = ["left-[5%] top-[8%]", "right-[5%] top-[20%]", "left-[5%] top-[53%]"];

/** Mascot wired to real projects. The switch from the logo turns the scene on and off. */
export default function HeroScene({ projects }: { projects: any[] }) {
  const [on, setOn] = useState(true);
  const scene = useRef<HTMLDivElement>(null);

  // Let the robot look at the pointer
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const look = (e: PointerEvent) => {
      const eyes = scene.current?.querySelector<SVGGElement>("[data-eyes]");
      if (!eyes || !scene.current) return;
      const box = scene.current.getBoundingClientRect();
      const x = (e.clientX - (box.left + box.width / 2)) / window.innerWidth;
      const y = (e.clientY - (box.top + box.height * 0.45)) / window.innerHeight;
      eyes.style.transform = `translate(${(Math.max(-1, Math.min(1, x * 2)) * 9).toFixed(1)}px, ${(Math.max(-1, Math.min(1, y * 2)) * 5).toFixed(1)}px)`;
    };
    window.addEventListener("pointermove", look);
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <div ref={scene} data-scene data-on={on} className="hero-scene relative aspect-[600/560] w-full overflow-hidden rounded-[28px]">
      <svg viewBox="0 0 600 560" className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none">
        <g className="hero-trace-base" strokeWidth={3}>
          <path d="M156 110H232L268 146V230M444 176H392L352 216V260M156 362H214L250 326" />
          <path d="M0 250H70L104 284M600 330H520L484 366V420M404 0V60L436 92M600 78H548" />
        </g>
        <path className="hero-trace" strokeWidth={5} strokeLinecap="round" d="M156 110H232L268 146V230M444 176H392L352 216V260M156 362H214L250 326" />
        <g className="hero-node"><circle cx={104} cy={284} r={6} /><circle cx={484} cy={420} r={6} /><circle cx={436} cy={92} r={6} /><circle cx={548} cy={78} r={6} /></g>
      </svg>

      <Robot className="absolute bottom-[-7%] left-1/2 h-[80%] w-auto -translate-x-[46%]" />

      {spots.map((spot, i) => {
        const project = projects[i];
        const box = `hero-photo absolute ${spot} block w-[25%] overflow-hidden rounded-2xl border-4 border-white bg-white`;
        if (!project?.image) return <span key={spot} className={`${box} aspect-square`} />;
        return (
          <Link key={spot} href={project.id ? `/projects/project-details/?id=${project.id}` : "/projects"} aria-label={`See project: ${project.title}`} className={box}>
            <img src={project.image} alt="" className="aspect-square w-full rounded-xl object-cover" />
          </Link>
        );
      })}

      <button type="button" role="switch" aria-checked={on} aria-label="Robot power" onClick={() => setOn(!on)}
        className="hero-switch absolute bottom-[5%] right-[5%] origin-bottom-right max-sm:scale-[0.72] flex h-14 w-28 items-center rounded-full border-[3px] border-navy bg-white font-head text-xl font-bold text-navy">
        <span data-label className="absolute">{on ? "ON" : "OFF"}</span>
        <span className="hero-knob absolute h-10 w-10 rounded-full border-[3px] border-navy" />
      </button>
    </div>
  );
}
