"use client";

import { useEffect, useRef } from "react";
import { SmartIcon, type IconName } from "@/components/ui/SmartIcon";
import { courseModules } from "@/lib/content";
import { runTrack } from "@/lib/scenes";

const icons: IconName[] = ["bulb", "software", "sensor", "rover", "tune", "trophy", "build"];

/** Seven modules along a line-follower track. The small robot drives as the page scrolls. */
export default function CourseTrack() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => runTrack(root.current!), []);

  return (
    <div ref={root} data-course-track className="relative pt-24 pb-36">
      <svg data-track className="absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">
        <path data-line stroke="#0c1e42" strokeWidth={14} strokeLinecap="round" />
        <path data-line data-done stroke="#1aa3ff" strokeWidth={6} strokeLinecap="round" strokeDasharray="0 9999" />
        <g data-finish style={{ visibility: "hidden" }}>
          <rect x={-24} y={-8} width={48} height={16} fill="#fff" stroke="#0c1e42" strokeWidth={3} />
          <path d="M-24 -4H24" stroke="#0c1e42" strokeWidth={8} strokeDasharray="8 8" /><path d="M-24 4H24" stroke="#0c1e42" strokeWidth={8} strokeDasharray="8 8" strokeDashoffset={8} />
        </g>
        <g data-rover style={{ visibility: "hidden" }}>
          <g fill="#0c1e42"><rect x={-25} y={-17} width={9} height={22} rx={4} /><rect x={16} y={-17} width={9} height={22} rx={4} /></g>
          <rect x={-17} y={-24} width={34} height={46} rx={10} fill="#ffc62b" stroke="#0c1e42" strokeWidth={3.5} />
          <rect x={-9} y={-16} width={18} height={14} rx={3} fill="#0c1e42" />
          <circle className="a-blink" cx={0} cy={-9} r={3} fill="#1aa3ff" />
          <circle cx={-8} cy={13} r={4.5} fill="#fff" stroke="#0c1e42" strokeWidth={2.5} /><circle cx={8} cy={13} r={4.5} fill="#fff" stroke="#0c1e42" strokeWidth={2.5} />
        </g>
      </svg>
      <ol className="relative space-y-6 min-[964px]:-space-y-8">
        {courseModules.map((module, i) => (
          <li key={module} data-stop data-reached="false" className={`pl-[72px] min-[964px]:w-1/2 min-[964px]:pl-0 ${i % 2 ? "min-[964px]:ml-auto min-[964px]:pl-[116px]" : "min-[964px]:pr-[116px]"}`}>
            <div className="rise stop-card flex items-center gap-4 rounded-[20px] border-2 border-rule bg-white p-4 sm:gap-6 sm:p-6">
              <span className="stop-icon flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl sm:h-20 sm:w-20"><SmartIcon name={icons[i]} className="h-9 w-9 sm:h-11 sm:w-11" /></span>
              <div>
                <p className="font-medium text-grey">মডিউল {"১২৩৪৫৬৭"[i]}</p>
                <h3 className="font-bangla text-xl font-bold leading-snug text-navy sm:text-2xl">{module}</h3>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
