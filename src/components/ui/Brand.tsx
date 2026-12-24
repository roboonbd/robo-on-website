import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contact, type ServiceId } from "@/lib/content";

const NAVY = "#0c1e42";
const BLUE = "#1262dc";
const SKY = "#1aa3ff";
const SUN = "#ffc62b";
const TINT = "#d9e6fa";

const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors";
export const btnPrimary = `${btn} bg-primary text-white hover:bg-navy`;
export const btnLight = `${btn} bg-white text-navy hover:bg-sun`;
export const btnQuiet = `${btn} border border-navy/25 text-navy hover:border-navy hover:bg-white`;
export const btnQuietDark = `${btn} border border-white/40 text-white hover:bg-white hover:text-navy`;
export const wrap = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";
export const pageTitle = "font-head font-semibold tracking-tight text-navy text-balance text-[2.75rem] leading-[1.08] sm:text-6xl lg:text-7xl";
export const sectionTitle = "font-head font-semibold tracking-tight text-balance text-4xl leading-[1.12] lg:text-5xl";

/** The mascot. Eyes follow the pointer when a parent moves the `data-eyes` group. */
export function Robot({ className, wave = true }: { className?: string; wave?: boolean }) {
  return (
    <svg viewBox="-96 -130 204 262" className={className} aria-hidden="true" fill="#fff" stroke={NAVY} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0-98V-112" />
      <circle className="robot-lamp" cx={0} cy={-118} r={7.5} fill={SUN} />
      <g>
        <rect x={-35} y={80} width={24} height={44} rx={7} />
        <rect x={11} y={80} width={24} height={44} rx={7} fill={TINT} />
        <path d="M-46 128V122Q-46 112-34 112H-18Q-8 112-8 122V128Z" fill={NAVY} />
        <path d="M8 128V122Q8 112 18 112H34Q46 112 46 122V128Z" fill={NAVY} />
      </g>
      <rect x={-73} y={8} width={24} height={56} rx={12} />
      <circle cx={-61} cy={69} r={13} fill={SKY} />
      <g className={wave ? "robot-wave" : undefined}>
        <path d="M48 16L78-12L87-48" fill="none" strokeWidth={27} />
        <path d="M48 16L78-12L87-48" fill="none" stroke={TINT} strokeWidth={18} />
        <circle cx={88} cy={-60} r={14} fill={SKY} />
      </g>
      <rect x={-15} y={-18} width={30} height={18} rx={4} fill={NAVY} />
      <rect x={-52} y={-4} width={104} height={92} rx={22} />
      <path d="M30-1.8Q49.700 0 49.700 20V64Q49.700 85.700 30 85.700Q38 74 38 42T30-1.800Z" fill={TINT} stroke="none" />
      <rect x={-34} y={14} width={62} height={38} rx={9} fill={NAVY} />
      <path className="robot-pulse" d="M-27 34H-14L-8 24L2 43L8 34H21" fill="none" stroke={SKY} strokeWidth={4} />
      <circle cx={-26} cy={68} r={5} fill={SUN} stroke="none" />
      <path d="M-10 68H20" stroke={NAVY} strokeWidth={5} />
      <ellipse cx={-68} cy={-55} rx={10} ry={18} fill={SKY} />
      <ellipse cx={68} cy={-55} rx={10} ry={18} fill={SKY} />
      <rect x={-66} y={-102} width={132} height={90} rx={32} />
      <path d="M40-99.700Q63.700-96 63.700-70V-44Q63.700-18 40-14.300Q54-34 54-57T40-99.700Z" fill={TINT} stroke="none" />
      <rect x={-50} y={-87} width={98} height={59} rx={21} fill={NAVY} />
      <path d="M-34-80H-8L-28-36H-36Q-46-44-46-56Q-46-76-34-80Z" fill="#fff" fillOpacity={0.07} stroke="none" />
      <g data-eyes className="robot-eyes" stroke="none" fill={SKY}>
        <ellipse className="robot-eye" cx={-21} cy={-61} rx={9.500} ry={13} />
        <ellipse className="robot-eye" cx={19} cy={-61} rx={9.500} ry={13} />
        <path className="robot-smile" d="M-11-41Q-1-34 9-41" fill="none" stroke={SKY} strokeWidth={4} strokeLinecap="round" />
      </g>
    </svg>
  );
}

const artBg: Record<ServiceId, string> = {
  embedded: "bg-[#dbe7fb]",
  robotics: "bg-primary",
  pcb: "bg-navy",
  "3d": "bg-sun",
  software: "bg-[#dbe7fb]",
  iot: "bg-primary",
};

const from = (x: number, y: number, delay = 0) => ({ transformOrigin: `${x}px ${y}px`, animationDelay: `${delay}s` });

function artwork(id: ServiceId) {
  switch (id) {
    case "embedded": {
      const traces = "M-300 78H84M-300 110H84M-300 142H84M620 78H236M620 110H236M620 142H236M128 -90V34M160 -90V34M192 -90V34M128 310V186M160 310V186M192 310V186";
      return (
        <>
          <path d={traces} stroke="#a9c5f3" strokeWidth={6} />
          <path className="a-pulse" d={traces} stroke={BLUE} strokeWidth={6} />
          <path d="M84 78H92M84 110H92M84 142H92M228 78H236M228 110H236M228 142H236M128 34V42M160 34V42M192 34V42M128 178V186M160 178V186M192 178V186" stroke={NAVY} strokeWidth={12} strokeLinecap="butt" />
          <rect x={92} y={42} width={136} height={136} rx={14} fill={NAVY} />
          <rect x={116} y={66} width={88} height={88} rx={10} fill={BLUE} />
          <path d="M126 98H194M126 122H194M148 76V144M172 76V144" stroke="#2f7bea" strokeWidth={2} />
          <path className="a-beat" pathLength={100} d="M126 112H144L152 90L165 132L172 112H194" stroke="#fff" strokeWidth={6} />
          <circle className="a-blink" cx={105} cy={55} r={5} fill={SUN} stroke="none" />
          <g fill="#fff" stroke={BLUE}>
            <circle className="a-node" style={from(36, 78)} cx={36} cy={78} r={8} /><circle className="a-node" style={from(8, 142, 0.6)} cx={8} cy={142} r={8} /><circle className="a-node" style={from(290, 110, 1.1)} cx={290} cy={110} r={8} />
          </g>
        </>
      );
    }
    case "robotics":
      return (
        <>
          <path d="M-300 206H620" stroke="#fff" strokeOpacity={0.35} strokeWidth={10} /><path className="a-belt" d="M-300 206H620" stroke="#fff" strokeWidth={10} strokeDasharray="4 26" strokeLinecap="butt" />
          <rect x={52} y={164} width={92} height={36} rx={10} fill={NAVY} />
          <g className="art-shoulder" style={{ transformOrigin: "98px 160px" }}>
            <path d="M98 160L130 78" stroke={NAVY} strokeWidth={34} /><path d="M98 160L130 78" stroke="#fff" strokeWidth={24} />
            <g className="art-elbow" style={{ transformOrigin: "130px 78px" }}>
              <path d="M130 78L216 60" stroke={NAVY} strokeWidth={34} /><path d="M130 78L216 60" stroke="#fff" strokeWidth={24} />
              <g className="art-wrist" style={{ transformOrigin: "216px 60px" }}>
                <path d="M216 72V96" stroke={NAVY} strokeWidth={9} />
                <rect x={194} y={122} width={44} height={42} rx={6} fill={SUN} stroke={NAVY} /><path d="M208 122V136H224V122" stroke={NAVY} />
                <path d="M188 128V106Q188 96 198 96H234Q244 96 244 106V128" stroke={NAVY} strokeWidth={9} />
              </g>
              <circle cx={216} cy={60} r={12} fill={SKY} stroke={NAVY} />
            </g>
            <circle cx={130} cy={78} r={14} fill={SKY} stroke={NAVY} />
          </g>
          <circle cx={98} cy={160} r={15} fill={SKY} stroke={NAVY} />
          <rect x={186} y={164} width={112} height={36} rx={6} fill="#fff" stroke={NAVY} /><circle className="a-blink" cx={280} cy={182} r={6} fill="#1fc77e" stroke="none" /><path d="M202 182H254" stroke={TINT} strokeWidth={8} />
        </>
      );
    case "pcb": {
      const traces = "M34 66H96L118 88M34 154H84L118 128M286 60L240 96H202M286 124H202M214 48H150V74M110 170H170V146";
      return (
        <>
          <rect x={34} y={26} width={252} height={168} rx={14} fill="#0f56c4" stroke="#3f8bf2" strokeWidth={3} />
          <path d={traces} stroke="#5fa4f7" /><path className="a-pulse" d={traces} stroke="#fff" />
          <path d="M112 86H106M112 98H106M112 110H106M112 122H106M112 134H106M208 86H214M208 98H214M208 110H214M208 122H214M208 134H214" stroke="#c9d1dc" strokeWidth={6} strokeLinecap="butt" />
          <rect x={112} y={74} width={96} height={72} rx={6} fill={NAVY} /><path d="M132 104H188M132 118H170" stroke="#5a76ad" strokeWidth={4} /><circle cx={124} cy={86} r={4} fill="#fff" stroke="none" />
          <g fill="#0c1e42" stroke={SUN}><circle cx={52} cy={44} r={7} /><circle cx={268} cy={44} r={7} /><circle cx={52} cy={176} r={7} /><circle cx={268} cy={176} r={7} /></g>
          <g stroke="none"><rect x={214} y={38} width={30} height={20} rx={3} fill="#8a6a3b" /><rect x={214} y={38} width={7} height={20} fill="#dfe5ee" /><rect x={237} y={38} width={7} height={20} fill="#dfe5ee" /><rect x={80} y={160} width={30} height={20} rx={3} fill="#20262f" /></g>
          <circle className="a-blink" cx={236} cy={168} r={7} fill={SUN} stroke="none" /><circle className="a-blink" style={{ animationDelay: "0.7s" }} cx={212} cy={168} r={7} fill="#1fc77e" stroke="none" />
          <g className="art-scan" stroke="none"><rect x={30} y={18} width={5} height={184} rx={2.5} fill={SKY} /><rect x={-14} y={26} width={46} height={168} fill={SKY} fillOpacity={0.16} /></g>
        </>
      );
    }
    case "3d":
      return (
        <>
          <path d="M60 14V204M260 14V204" stroke={NAVY} strokeWidth={9} /><path d="M50 14H270" stroke={NAVY} strokeWidth={9} />
          <rect x={84} y={190} width={152} height={12} rx={4} fill="#fff" stroke={NAVY} strokeWidth={4} /><path d="M46 206H274" stroke={NAVY} strokeWidth={10} />
          {[[60, 180], [66, 166], [72, 152], [72, 138], [64, 124], [54, 110]].map(([w, y], i) => (
            <g key={y} className="art-slab"><rect x={160 - w} y={y - 6} width={w * 2} height={13} rx={6.500} fill={i % 2 ? SKY : BLUE} stroke={NAVY} strokeWidth={3} /></g>
          ))}
          <g className="art-gantry">
            <path d="M60 128H260" stroke={NAVY} strokeWidth={7} /><path d="M66 128H254" stroke="#fff" strokeWidth={2} />
            <g className="art-nozzle"><rect x={143} y={112} width={34} height={32} rx={5} fill="#fff" stroke={NAVY} /><path d="M150 144H170L163 162H157Z" fill={SUN} stroke={NAVY} strokeWidth={4} /><circle className="a-blink" cx={160} cy={128} r={5} fill="#ff6457" stroke="none" /></g>
          </g>
        </>
      );
    case "software":
      return (
        <>
          <rect x={28} y={24} width={220} height={156} rx={14} fill="#fff" stroke={NAVY} />
          <path d="M28 54H248" stroke={NAVY} />
          <g stroke="none"><circle cx={46} cy={39} r={4.500} fill={BLUE} /><circle cx={61} cy={39} r={4.500} fill={SUN} /><circle cx={76} cy={39} r={4.500} fill={SKY} /></g>
          <path d="M48 160H190M48 132H190M48 104H190" stroke="#e6edf8" strokeWidth={3} />
          <path className="a-chart" pathLength={100} d="M50 150L82 124L108 136L146 92L184 108" stroke={BLUE} strokeWidth={7} />
          <path d="M50 76H112M124 76H146" stroke={TINT} strokeWidth={10} />
          <rect x={204} y={62} width={86} height={146} rx={16} fill={NAVY} />
          <rect x={216} y={82} width={62} height={44} rx={7} fill={BLUE} stroke="none" />
          <g stroke="#fff" strokeWidth={8} strokeLinecap="butt"><path className="a-bar" style={from(230, 120)} d="M230 120V104" /><path className="a-bar" style={from(247, 120, 0.3)} d="M247 120V92" /><path className="a-bar" style={from(264, 120, 0.6)} d="M264 120V98" /></g>
          <path d="M220 142H244M220 160H240" stroke="#5a76ad" />
          <g stroke="none"><rect x={254} y={136} width={24} height={13} rx={6.500} fill="#1fc77e" /><circle cx={271.500} cy={142.500} r={4.500} fill="#fff" /><rect className="art-track" x={254} y={154} width={24} height={13} rx={6.500} /><circle className="art-thumb" cx={260.500} cy={160.500} r={4.500} fill="#fff" /></g>
          <rect x={216} y={178} width={62} height={16} rx={8} fill={SUN} stroke="none" />
          <path className="art-cursor" d="M262 162V186L268 181L273 191L278 189L273 179H281Z" fill="#fff" stroke={NAVY} strokeWidth={3.500} />
        </>
      );
    case "iot":
      return (
        <>
          <path d="M85 150V96" stroke="#5fa4f7" /><path className="a-pulse a-fast" d="M85 150V96" stroke="#fff" />
          <path d="M150 74H190Q200 74 200 84V118Q200 128 210 128H222" stroke="#5fa4f7" /><path className="a-pulse a-fast" d="M150 74H190Q200 74 200 84V118Q200 128 210 128H222" stroke="#fff" />
          <g className="a-float"><path d="M104 100H70Q36 98 36 70Q38 44 68 42Q78 14 110 16Q142 18 148 46Q178 46 178 74Q176 100 150 100Z" fill="#fff" stroke={NAVY} /><path d="M88 74L100 86L124 58" stroke={BLUE} strokeWidth={7} /></g>
          <rect x={38} y={150} width={94} height={52} rx={10} fill={NAVY} />
          <path className="a-beat" pathLength={100} d="M50 176H66L73 164L84 188L91 176H118" stroke={SKY} /><circle className="a-blink" cx={118} cy={162} r={4} fill="#1fc77e" stroke="none" />
          <rect x={222} y={44} width={78} height={156} rx={16} fill="#fff" stroke={NAVY} />
          <path d="M241 92A20 20 0 0 1 281 92" stroke={TINT} strokeWidth={8} /><path className="art-gauge" pathLength={100} d="M241 92A20 20 0 0 1 281 92" stroke={SUN} strokeWidth={8} />
          <g stroke="none"><rect className="a-tile" x={236} y={110} width={22} height={22} rx={5} /><rect className="a-tile" style={{ animationDelay: "1s" }} x={264} y={110} width={22} height={22} rx={5} /><rect className="a-tile" style={{ animationDelay: "2s" }} x={236} y={138} width={22} height={22} rx={5} /><rect className="a-tile" style={{ animationDelay: "3s" }} x={264} y={138} width={22} height={22} rx={5} /></g>
          <path d="M250 182H272" stroke={NAVY} />
        </>
      );
  }
}

export function ServiceArt({ id, className = "" }: { id: ServiceId; className?: string }) {
  return (
    <div className={`overflow-hidden ${artBg[id]} ${className}`}>
      <svg viewBox="0 0 320 220" className="h-full w-full overflow-visible" aria-hidden="true" fill="none" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
        {artwork(id)}
      </svg>
    </div>
  );
}

export function TextLink({ href, children, className = "text-primary hover:text-navy" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex min-h-11 items-center gap-2 font-semibold transition-colors ${className}`}>
      {children} <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/** Closing band shared by the public pages. */
export function StartProject({ title = "Have something in mind? Let's build it.", text = "Tell us what you want to make. A rough idea is enough to start the conversation." }: { title?: string; text?: string }) {
  return (
    <section className={`${wrap} pb-20 lg:pb-28`}>
      <div className="relative overflow-hidden rounded-[28px] bg-primary text-white">
        <div className="relative z-10 max-w-2xl px-6 py-12 sm:px-12 lg:py-20">
          <h2 className={sectionTitle}>{title}</h2>
          <p className="mt-4 text-lg">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className={btnLight}>Start a project</Link>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={btnQuietDark}>WhatsApp {contact.phone}</a>
          </div>
        </div>
        <Robot className="absolute -bottom-24 right-10 hidden h-[118%] w-auto lg:block" />
      </div>
    </section>
  );
}
