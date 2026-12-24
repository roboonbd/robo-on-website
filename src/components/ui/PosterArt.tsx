/* Line-art and small building blocks taken from the Robo On posters. */

const NAVY = "#0c1e42";
const BLUE = "#1262dc";
const SKY = "#1aa3ff";
const SUN = "#ffc62b";
const SAND = "#e4ddcf";
const GEAR = "#becde4";

type ArtProps = { className?: string };

export function Robot({ className }: ArtProps) {
  return (
    <svg viewBox="-92 -128 204 266" className={className} aria-hidden="true" fill="#fff" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={8} cy={127} rx={84} ry={9} fill={SAND} stroke="none" />
      <path d="M0-96V-114" />
      <circle cx={0} cy={-116} r={7} fill={SKY} />
      <rect x={-34} y={78} width={22} height={44} rx={6} />
      <rect x={12} y={78} width={22} height={44} rx={6} />
      <rect x={-42} y={112} width={34} height={14} rx={6} fill={BLUE} />
      <rect x={8} y={112} width={34} height={14} rx={6} fill={BLUE} />
      <rect x={-70} y={6} width={22} height={56} rx={11} />
      <circle cx={-60} cy={67} r={13} fill={BLUE} />
      <g className="robot-wave">
        <path d="M46 14L76-14L86-50" fill="none" strokeWidth={26} />
        <path d="M46 14L76-14L86-50" fill="none" stroke="#fff" strokeWidth={16} />
        <circle cx={87} cy={-62} r={14} fill={BLUE} />
      </g>
      <rect x={-14} y={-16} width={28} height={16} rx={4} fill={BLUE} />
      <rect x={-50} y={-4} width={100} height={90} rx={20} />
      <rect x={-30} y={14} width={60} height={36} rx={8} fill="#e8f1ff" />
      <circle cx={0} cy={32} r={11} fill={SKY} />
      <circle cx={-19} cy={66} r={5} fill={SUN} stroke="none" />
      <circle cx={0} cy={66} r={5} fill={BLUE} stroke="none" />
      <circle cx={19} cy={66} r={5} fill={NAVY} stroke="none" />
      <ellipse cx={-66} cy={-53} rx={10} ry={17} fill={BLUE} />
      <ellipse cx={66} cy={-53} rx={10} ry={17} fill={BLUE} />
      <rect x={-64} y={-100} width={128} height={88} rx={30} />
      <rect x={-48} y={-84} width={96} height={56} rx={20} fill={NAVY} />
      <ellipse cx={-20} cy={-58} rx={10} ry={13} fill={SKY} stroke="none" />
      <ellipse cx={20} cy={-58} rx={10} ry={13} fill={SKY} stroke="none" />
      <path d="M-11-38Q0-32 11-38" fill="none" stroke={SKY} strokeWidth={4} />
    </svg>
  );
}

function Mini({ x, y, k, face }: { x: number; y: number; k: number; face: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} fill="#fff" stroke={NAVY} strokeWidth={3} strokeLinecap="round">
      <path d="M0-34V-42M-20 14L-32 32M20 14L32 32" />
      <circle cx={0} cy={-45} r={5} fill={face} />
      <rect x={-26} y={-34} width={52} height={38} rx={12} />
      <rect x={-18} y={-26} width={36} height={22} rx={8} fill={NAVY} stroke="none" />
      <ellipse cx={-9} cy={-15} rx={4} ry={5} fill={face} stroke="none" />
      <ellipse cx={9} cy={-15} rx={4} ry={5} fill={face} stroke="none" />
      <rect x={-20} y={8} width={40} height={34} rx={8} />
      <circle cx={0} cy={25} r={7} fill={face} />
    </g>
  );
}

export function RobotTeam({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 200 124" className={className} aria-hidden="true">
      <ellipse cx={100} cy={112} rx={96} ry={8} fill={SAND} />
      <Mini x={48} y={72} k={0.85} face={SKY} />
      <Mini x={152} y={72} k={0.85} face={SUN} />
      <Mini x={100} y={58} k={1.08} face={BLUE} />
    </svg>
  );
}

export function Gear({ className, teeth = 10 }: ArtProps & { teeth?: number }) {
  const step = (2 * Math.PI) / teeth;
  const points: string[] = [];
  for (let i = 0; i < teeth; i++) {
    for (const [offset, r] of [[0, 36], [0.2, 46], [0.5, 46], [0.7, 36]]) {
      const t = (i + offset) * step;
      points.push(`${(50 + r * Math.cos(t)).toFixed(2)},${(50 + r * Math.sin(t)).toFixed(2)}`);
    }
  }
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="none" stroke={GEAR} strokeWidth={4} strokeLinejoin="round">
      <g className="gear-spin">
        <polygon points={points.join(" ")} />
        <circle cx={50} cy={50} r={16} />
      </g>
    </svg>
  );
}

export function Dots({ className, cols = 4, rows = 3 }: ArtProps & { cols?: number; rows?: number }) {
  return (
    <svg viewBox={`0 0 ${cols * 10} ${rows * 10}`} width={cols * 12} height={rows * 12} className={className} aria-hidden="true" fill="currentColor">
      {Array.from({ length: cols * rows }, (_, i) => (
        <circle key={i} cx={5 + (i % cols) * 10} cy={5 + Math.floor(i / cols) * 10} r={2} />
      ))}
    </svg>
  );
}

export function Plus({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 16 16" width={18} height={18} className={className} aria-hidden="true" stroke="currentColor" strokeWidth={2.4}>
      <path d="M8 0V16M0 8H16" />
    </svg>
  );
}

export function Bulb({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 64 72" className={className} aria-hidden="true" fill="none" stroke={BLUE} strokeWidth={3.4}>
      <circle cx={32} cy={33} r={17} />
      <path d="M24 50H40V61H24ZM25 67H39M12 21L5 17M24 12L21 4M40 12L43 4M52 21L59 17" />
    </svg>
  );
}

/** Tapered brush stroke that sits under poster headlines. */
export function Swoosh({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 350 24" className={className} aria-hidden="true" preserveAspectRatio="none" fill="currentColor">
      <path d="M0 11C110 19 220 15 350 0V2C225 21 110 25 0 19Z" />
    </svg>
  );
}

/** Big two-tone poster headline: navy line(s), then a blue line. */
export function PosterTitle({ top, bottom, as: Tag = "h2", className = "" }: { top: string; bottom: string; as?: "h1" | "h2"; className?: string }) {
  return (
    <Tag className={`font-display uppercase leading-[1.08] tracking-normal text-navy text-5xl sm:text-6xl lg:text-7xl ${className}`}>
      {top} <span className="block text-primary">{bottom}</span>
    </Tag>
  );
}

/** "01 ACADEMIC" label with the blue underline. */
export function SectionLabel({ num, children, className = "" }: { num?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {num && <span className="font-display text-4xl leading-none text-primary">{num}</span>}
      <span className="font-head font-bold uppercase tracking-[0.2em] text-lg border-b-[3px] border-primary pb-1">{children}</span>
    </div>
  );
}

/** Poster service lines: yellow bar, alternating navy and blue. */
export function BarList({ items, className = "", itemClassName = "text-2xl sm:text-3xl" }: { items: string[]; className?: string; itemClassName?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item, i) => (
        <li key={item} className={`font-head font-bold uppercase leading-tight border-l-[7px] border-sun pl-4 ${itemClassName} ${i % 2 ? "text-primary" : "text-navy"}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary bg-primary px-7 py-3.5 font-semibold text-white transition-colors hover:border-navy hover:bg-navy";
export const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy bg-white px-7 py-3.5 font-semibold text-navy transition-colors hover:bg-navy hover:text-white";
export const btnSun =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 border-sun bg-sun px-7 py-3.5 font-semibold text-navy transition-colors hover:border-white hover:bg-white";
