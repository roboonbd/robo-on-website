import { Robot } from "@/components/ui/Brand";

const N = "#0c1e42";

/** The mascot presenting a finished project. Three slides take turns on the screen. */
export default function PresentingRobot() {
  return (
    <div className="relative aspect-[620/520] w-full overflow-hidden rounded-[28px] bg-primary">
      <svg viewBox="0 0 620 520" className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none" stroke={N} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
        <path d="M0 462H620V520H0Z" fill="#0f4fb3" stroke="none" />
        <path d="M250 330V400M250 400L190 474M250 400L310 474" strokeWidth={10} />
        <rect x={40} y={62} width={420} height={276} rx={10} fill="#fff" /><path d="M24 62H476" strokeWidth={16} />
        <g className="deck-slide">
          <path d="M76 112H236" strokeWidth={14} /><path d="M76 146H196M76 172H216" stroke="#c4d3ec" strokeWidth={9} />
          <path d="M250 214H292M250 238H292M250 262H292M424 214H402M424 238H402M424 262H402M326 150V180M350 150V180M326 296V310" stroke="#a9c5f3" />
          <rect x={292} y={180} width={110} height={116} rx={12} fill={N} /><rect x={314} y={204} width={66} height={68} rx={8} fill="#1262dc" stroke="none" /><path className="a-beat" pathLength={100} d="M322 240H336L343 224L354 256L360 240H372" stroke="#fff" />
          <circle className="a-blink" cx={92} cy={262} r={16} fill="#ffc62b" /><path d="M108 262H250" stroke="#a9c5f3" />
        </g>
        <g className="deck-slide" style={{ animationDelay: "3s" }}>
          <path d="M76 112H206" strokeWidth={14} />
          <path d="M80 296H420M80 296V150" stroke="#c4d3ec" />
          <g strokeWidth={34} strokeLinecap="butt"><path d="M130 293V236" stroke="#a9c5f3" /><path d="M194 293V210" stroke="#1aa3ff" /><path d="M258 293V184" stroke="#1262dc" /><path d="M322 293V160" stroke="#ffc62b" /></g>
          <path d="M120 214L190 188L256 160L380 116M380 116H352M380 116L370 142" stroke={N} />
        </g>
        <g className="deck-slide" style={{ animationDelay: "6s" }}>
          <path d="M76 112H226" strokeWidth={14} /><path d="M76 146H176M76 172H196M76 198H160" stroke="#c4d3ec" strokeWidth={9} />
          <path d="M320 122L400 162V246L320 290L240 246V162Z" fill="#dbe7fb" /><path d="M320 206L400 162V246L320 290Z" fill="#1aa3ff" /><path d="M320 206L240 162M320 206V290" />
          <path d="M84 262L104 282L140 238" stroke="#1fae72" strokeWidth={13} />
        </g>
      </svg>
      <Robot className="absolute bottom-[2%] right-[1%] h-[66%] w-auto" />
    </div>
  );
}
