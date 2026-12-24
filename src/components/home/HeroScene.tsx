"use client";

import { useEffect, useRef, useState } from "react";
import { LcdModule } from "@/components/ui/Lcd";
import { framed, lcdRule, linePath } from "@/lib/lcd";
import { runBench } from "@/lib/scenes";

const wires: [string, string][] = [
  ["#94a3bf", "M98 94H70Q56 94 56 108V286Q56 300 70 300H270Q284 300 284 314V338"],
  ["#ff6457", "M98 117H56Q42 117 42 131V300Q42 314 56 314H290Q304 314 304 328V338"],
  ["#1aa3ff", "M98 140H42Q28 140 28 154V314Q28 328 42 328H316Q324 328 324 338"],
  ["#ffc62b", "M98 163H84Q72 163 72 175V274Q72 286 84 286H332Q346 286 346 300V338"],
  ["#1aa3ff", "M104 434V446Q104 456 114 456H252"],
  ["#ffc62b", "M122 434Q122 440 128 440H252"],
  ["#ff9d2e", "M520 440V452Q520 462 510 462H388"],
  ["#ff6457", "M536 440V466Q536 478 524 478H388"],
  ["#1fc77e", "M176 548H226Q236 548 236 538V518Q236 508 246 508H252"],
];

/** A working bench: display, controller, ultrasonic sensor, servo and motor, powered by the switch from the logo. */
export default function HeroScene() {
  const [on, setOn] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => runBench(root.current!), []);

  return (
    <div ref={root} data-bench data-on={on} className="bench relative aspect-[640/620] w-full overflow-hidden rounded-[28px] bg-navy">
      <svg viewBox="0 0 640 620" className="absolute inset-0 h-full w-full" fill="none" role="img" aria-label="A Robo On test bench: a display, a controller board, a distance sensor, a servo and a motor wired together">
        <defs>
          <pattern id="bench-dots" width={20} height={20} patternUnits="userSpaceOnUse"><circle cx={10} cy={10} r={1.8} fill="#1d3362" /></pattern>
        </defs>
        <rect width={640} height={620} fill="url(#bench-dots)" />

        {/* Display */}
        <g transform="translate(82 30) scale(1.45)">
          <LcdModule>
            <path d={linePath(lcdRule, 0) + linePath(lcdRule, 3)} />
            <path data-row={0} d={linePath(framed("Robo ON"), 1)} />
            <path data-row={1} d={linePath(framed("Embedded Solution"), 2)} />
          </LcdModule>
        </g>

        {/* Wiring */}
        <g strokeWidth={5} strokeLinecap="round">{wires.map(([color, d]) => <path key={d} d={d} stroke={color} />)}</g>
        <g className="bench-current" stroke="#fff" strokeWidth={3} strokeLinecap="round">{wires.map(([, d]) => <path key={d} d={d} />)}</g>

        {/* Controller */}
        <g>
          <rect x={252} y={332} width={136} height={232} rx={10} fill="#14181f" stroke="#33405c" strokeWidth={2} />
          <g fill="#e2c26a">
            {Array.from({ length: 13 }, (_, i) => <g key={i}><circle cx={261} cy={352 + i * 16} r={3.6} /><circle cx={379} cy={352 + i * 16} r={3.6} /></g>)}
            {[284, 304, 324, 346].map((x) => <circle key={x} cx={x} cy={341} r={3.6} />)}
          </g>
          <rect x={276} y={356} width={88} height={104} rx={5} fill="#c9d1dc" />
          <rect x={276} y={356} width={88} height={26} rx={5} fill="#20262f" />
          <path d="M284 376V363H294V376H304V363H314V376H324V363H334V376H344V363H356" stroke="#e2c26a" strokeWidth={2.5} />
          <text x={320} y={418} textAnchor="middle" className="font-head" fontSize={19} fontWeight={600} fill="#28313f">ESP32</text>
          <path d="M296 432H344M304 442H336" stroke="#8d98a8" strokeWidth={3} strokeLinecap="round" />
          <rect x={284} y={478} width={26} height={26} rx={3} fill="#2b323d" />
          <rect x={320} y={480} width={12} height={8} rx={2} fill="#8a6a3b" /><rect x={320} y={496} width={12} height={8} rx={2} fill="#8a6a3b" />
          <circle className="bench-led a-blink" cx={350} cy={486} r={5} fill="#1aa3ff" />
          <circle className="bench-led" cx={350} cy={504} r={5} fill="#ff6457" />
          <rect x={300} y={540} width={40} height={32} rx={4} fill="#c9d1dc" /><path d="M308 562H332" stroke="#8d98a8" strokeWidth={4} />
          <circle cx={276} cy={548} r={7} fill="#e8ecf2" /><circle cx={364} cy={548} r={7} fill="#e8ecf2" />
        </g>

        {/* Ultrasonic sensor */}
        <g>
          <rect x={32} y={350} width={180} height={82} rx={8} fill="#1262dc" />
          {[78, 166].map((x) => (
            <g key={x}>
              <circle className="bench-ping" cx={x} cy={391} r={34} stroke="#7cc4ff" strokeWidth={3} />
              <circle cx={x} cy={391} r={33} fill="#dfe5ee" /><circle cx={x} cy={391} r={25} fill="#1d2430" />
              <path d={`M${x - 20} 391H${x + 20}M${x - 17} 381H${x + 17}M${x - 17} 401H${x + 17}M${x} 371V411M${x - 10} 374V408M${x + 10} 374V408`} stroke="#566275" strokeWidth={2} />
            </g>
          ))}
          <rect x={112} y={362} width={20} height={12} rx={3} fill="#c9d1dc" />
          <path d="M104 424V438M116 424V438M128 424V438M140 424V438" stroke="#e2c26a" strokeWidth={4} />
        </g>

        {/* Servo */}
        <g>
          <rect x={440} y={370} width={160} height={20} rx={4} fill="#0f4fb3" />
          <rect x={462} y={346} width={116} height={94} rx={8} fill="#1b74ee" />
          <rect x={474} y={412} width={92} height={18} rx={3} fill="#fff" /><path d="M484 421H530M538 421H556" stroke="#1262dc" strokeWidth={4} />
          <circle cx={520} cy={385} r={24} fill="#0f4fb3" />
          <g data-horn><path d="M520 385V322" stroke="#fff" strokeWidth={20} strokeLinecap="round" /><path d="M520 362V322" stroke="#b9c6da" strokeWidth={5} strokeLinecap="round" strokeDasharray="0 13" /></g>
          <circle cx={520} cy={385} r={9} fill="#c9d1dc" /><path d="M515 385H525M520 380V390" stroke="#566275" strokeWidth={2.5} />
        </g>

        {/* Motor and wheel */}
        <g>
          <rect x={92} y={528} width={92} height={40} rx={6} fill="#ffc62b" /><rect x={160} y={534} width={30} height={28} rx={5} fill="#c9d1dc" />
          <g className="bench-wheel">
            <circle cx={88} cy={548} r={44} fill="#1a2029" stroke="#3a475f" strokeWidth={3} />
            <circle cx={88} cy={548} r={38} stroke="#3a475f" strokeWidth={5} strokeDasharray="7 7" />
            <circle cx={88} cy={548} r={25} fill="#ffc62b" /><path d="M88 548V526M88 548L107 559M88 548L69 559" stroke="#1a2029" strokeWidth={7} strokeLinecap="round" />
            <circle cx={88} cy={548} r={7} fill="#e8ecf2" />
          </g>
        </g>
      </svg>

      <button type="button" role="switch" aria-checked={on} aria-label="Bench power" onClick={() => setOn(!on)}
        className="hero-switch absolute bottom-[6%] right-[6%] flex h-14 w-28 origin-bottom-right items-center rounded-full border-[3px] border-navy bg-white font-head text-xl font-bold text-navy max-sm:scale-[0.72]">
        <span data-label className="absolute">{on ? "ON" : "OFF"}</span>
        <span className="hero-knob absolute h-10 w-10 rounded-full border-[3px] border-navy" />
      </button>
    </div>
  );
}
