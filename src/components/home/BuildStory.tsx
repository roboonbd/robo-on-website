"use client";

import { useEffect, useRef } from "react";
import { RobotStill, sectionTitle, wrap } from "@/components/ui/Brand";
import Scene3D from "@/components/ui/Scene3D";
import { SmartIcon, type IconName } from "@/components/ui/SmartIcon";
import { steps } from "@/lib/content";
import { runStory } from "@/lib/scene3d";

const icons: IconName[] = ["chat", "plan", "build", "handover"];

/** How a project runs. Scrolling takes the robot from a sketch to a working machine. */
export default function BuildStory() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => runStory(root.current!), []);
  return (
    <section ref={root} data-story className="bg-navy text-white">
      <div className={`${wrap} pt-20 lg:pt-28`}>
        <h2 className={sectionTitle}>How A Project Runs</h2>
        <p className="mt-4 max-w-xl text-lg text-[#c9d8f2]">Keep scrolling and watch one get built.</p>
      </div>
      <div className={`${wrap} lg:grid lg:grid-cols-2 lg:gap-10`}>
        <div className="sticky top-20 z-10 -mx-4 bg-navy sm:mx-0 lg:order-2 lg:h-[calc(100svh-5rem)] lg:self-start">
          <Scene3D scene="build" className="h-[48svh] w-full lg:h-full"><RobotStill name="wave" className="p-6" /></Scene3D>
        </div>
        <ol className="pb-16 lg:pb-[12svh]">
          {steps.map((step, i) => (
            <li key={step.title} data-story-step data-active={i === 0} className="story-step flex min-h-[38svh] items-center lg:min-h-[78svh]">
              <div className="flex gap-5 lg:block">
                <span className="step-icon flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] lg:h-20 lg:w-20"><SmartIcon name={icons[i]} /></span>
                <div>
                  <h3 className="text-3xl font-semibold lg:mt-7 lg:text-5xl">{step.title}</h3>
                  <p className="mt-2 max-w-md text-lg lg:mt-4 lg:text-xl">{step.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
