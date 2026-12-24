const N = "#0c1e42";
const part = (delay: number, fx = "0px", fy = "-60px") => ({ animationDelay: `${delay}s`, "--fx": fx, "--fy": fy }) as React.CSSProperties;

function Wheel({ x }: { x: number }) {
  return (
    <g className="a-turn" style={{ transformOrigin: `${x}px 268px`, animationDuration: "2.4s" }}>
      <circle cx={x} cy={268} r={44} fill={N} /><circle cx={x} cy={268} r={39} stroke="#33507f" strokeWidth={5} strokeDasharray="8 8" />
      <circle cx={x} cy={268} r={25} fill="#ffc62b" stroke={N} /><path d={`M${x} 268V248M${x} 268L${x + 17} 278M${x} 268L${x - 17} 278`} stroke={N} strokeWidth={6} />
      <circle cx={x} cy={268} r={6} fill="#fff" stroke="none" />
    </g>
  );
}

/** The robot a student ends up with, putting itself together part by part. */
export default function CourseRover({ className, labels = false }: { className?: string; labels?: boolean }) {
  return (
    <svg viewBox="0 0 600 330" className={className} aria-hidden="true" fill="none" stroke={N} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-1200 312H1800" strokeWidth={8} /><path className="rover-road" d="M1800 326H-1200" stroke="#8fb0e6" strokeWidth={5} />
      <g className="rover-part" style={part(0.1, "0px", "50px")}>
        <path d="M112 222H452Q470 222 476 236L484 254H112Q98 254 98 240V236Q98 222 112 222Z" fill="#1262dc" />
        <circle cx={128} cy={238} r={4} fill="#fff" stroke="none" /><circle cx={300} cy={238} r={4} fill="#fff" stroke="none" /><path d="M326 238H400" stroke="#7fb1f5" />
      </g>
      <g className="rover-part" style={part(0.35, "-120px", "0px")}><Wheel x={176} /></g>
      <g className="rover-part" style={part(0.5, "160px", "0px")}><Wheel x={390} /></g>
      <g className="rover-part" style={part(0.65)}>
        <rect x={116} y={164} width={122} height={54} rx={8} fill="#ffc62b" /><path d="M144 164V218M210 164V218" /><path d="M170 191H184M177 184V198" />
      </g>
      <g className="rover-part" style={part(0.8)}>
        <path d="M262 218V200M392 218V200" strokeWidth={7} /><rect x={250} y={184} width={156} height={16} rx={4} fill="#1fae72" />
        <rect x={282} y={158} width={60} height={26} rx={4} fill="#c9d1dc" /><rect x={354} y={168} width={34} height={16} rx={3} fill={N} />
        <circle className="a-blink" cx={266} cy={176} r={5} fill="#ff6457" stroke="none" />
        <path d="M282 170Q262 150 238 176" stroke="#ff6457" /><path d="M388 176Q420 172 424 140" stroke="#1aa3ff" />
      </g>
      <g className="rover-part" style={part(0.95, "120px", "0px")}>
        <path d="M446 222V148" strokeWidth={9} /><rect x={414} y={84} width={98} height={62} rx={16} fill="#fff" />
        <circle cx={442} cy={115} r={17} fill={N} /><circle cx={486} cy={115} r={17} fill={N} />
        <g className="robot-eye" stroke="none" fill="#1aa3ff"><circle cx={445} cy={115} r={9} /><circle cx={489} cy={115} r={9} /></g>
        <g stroke="#1262dc"><path className="a-wave" d="M526 100Q536 115 526 130" /><path className="a-wave" style={{ animationDelay: "0.25s" }} d="M544 90Q560 115 544 140" /><path className="a-wave" style={{ animationDelay: "0.5s" }} d="M562 80Q584 115 562 150" /></g>
      </g>
      <g className="rover-part" style={part(1.1, "60px", "0px")}>
        <path d="M480 240L510 262V282" /><rect x={488} y={282} width={44} height={14} rx={4} fill="#fff" /><path className="a-blink" d="M498 304H522" stroke="#ff6457" />
      </g>
      <g className="rover-part" style={part(1.2)}><path d="M140 164V96" /><circle className="a-blink" cx={140} cy={88} r={9} fill="#ff6457" /></g>
      {labels && (
        <g className="rover-part font-bangla" style={part(1.6, "0px", "0px")} strokeWidth={2.5} fontSize={21} fontWeight={600}>
          <path d="M196 158V120M314 152V66M463 78V46" strokeDasharray="1 6" />
          <g fill={N} stroke="none" textAnchor="middle"><text x={206} y={110}>ব্যাটারি</text><text x={314} y={54}>কন্ট্রোলার</text><text x={463} y={34}>সেন্সর</text></g>
        </g>
      )}
    </svg>
  );
}
