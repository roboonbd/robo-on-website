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

function artwork(id: ServiceId) {
  switch (id) {
    case "embedded":
      return (
        <>
          <path d="M-300 78H92M-300 110H92M-300 142H92M228 78H620M228 110H620M228 142H620M128 -90V44M160 -90V44M192 -90V44M128 176V310M160 176V310M192 176V310" stroke={BLUE} />
          <rect x={92} y={42} width={136} height={136} rx={18} fill={NAVY} />
          <rect x={118} y={68} width={84} height={84} rx={12} fill={BLUE} />
          <path d="M138 112H148L154 96L165 128L171 112H182" stroke="#fff" />
          <circle cx={108} cy={58} r={5} fill={SUN} stroke="none" />
          <g fill="#fff" stroke={BLUE}>
            <circle cx={36} cy={78} r={8} /><circle cx={58} cy={142} r={8} /><circle cx={284} cy={110} r={8} />
          </g>
        </>
      );
    case "robotics":
      return (
        <>
          <path d="M-300 196H620" stroke="#fff" strokeOpacity={0.5} />
          <rect x={52} y={160} width={92} height={36} rx={10} fill={NAVY} />
          <path d="M98 160L130 78L216 60" stroke={NAVY} strokeWidth={34} />
          <path d="M98 160L130 78L216 60" stroke="#fff" strokeWidth={24} />
          <g fill={SUN} stroke={NAVY}><circle cx={98} cy={158} r={14} /><circle cx={130} cy={78} r={14} /><circle cx={216} cy={60} r={12} /></g>
          <path d="M216 72V92M198 118V100Q198 92 206 92H226Q234 92 234 100V118" stroke={NAVY} strokeWidth={8} />
          <rect x={192} y={126} width={48} height={42} rx={6} fill={SKY} stroke={NAVY} />
          <rect x={180} y={168} width={118} height={28} rx={6} fill="#fff" stroke={NAVY} />
        </>
      );
    case "pcb":
      return (
        <>
          <rect x={34} y={26} width={252} height={168} rx={16} fill={BLUE} />
          <path d="M34 66H96L118 88M34 154H84L118 128M202 96H240L286 60M202 124H286M150 74V48H214M170 146V170H110" stroke="#8fc0ff" />
          <rect x={118} y={74} width={84} height={72} rx={8} fill={NAVY} />
          <g fill={SUN} stroke="none">
            <circle cx={52} cy={44} r={7} /><circle cx={268} cy={44} r={7} /><circle cx={52} cy={176} r={7} /><circle cx={268} cy={176} r={7} />
            <rect x={214} y={38} width={30} height={20} rx={4} /><rect x={80} y={160} width={30} height={20} rx={4} />
          </g>
          <circle cx={134} cy={90} r={4} fill="#fff" stroke="none" />
        </>
      );
    case "3d":
      return (
        <>
          <path d="M60 24H260V196H60Z" stroke={NAVY} strokeWidth={8} />
          <path d="M60 58H260" stroke={NAVY} />
          <path d="M142 48H178V70L160 86L142 70Z" fill={BLUE} stroke={NAVY} />
          <path d="M160 96L212 122V160L160 186L108 160V122Z" fill="#fff" stroke={NAVY} />
          <path d="M160 148L212 122V160L160 186Z" fill={SKY} stroke={NAVY} />
          <path d="M160 148L108 122M160 148V186" stroke={NAVY} />
          <path d="M88 196H232" stroke="#fff" strokeWidth={8} />
        </>
      );
    case "software":
      return (
        <>
          <rect x={36} y={30} width={208} height={148} rx={14} fill="#fff" stroke={NAVY} />
          <path d="M36 60H244" stroke={NAVY} />
          <g stroke="none"><circle cx={54} cy={45} r={4.500} fill={BLUE} /><circle cx={69} cy={45} r={4.500} fill={SUN} /><circle cx={84} cy={45} r={4.500} fill={SKY} /></g>
          <path d="M58 146L92 116L118 130L158 88L188 104" stroke={BLUE} strokeWidth={6} />
          <path d="M58 80H112" stroke={TINT} strokeWidth={10} />
          <rect x={202} y={72} width={82} height={132} rx={16} fill={NAVY} />
          <rect x={214} y={90} width={58} height={34} rx={7} fill={BLUE} stroke="none" />
          <path d="M218 140H262M218 156H248" stroke="#fff" />
          <rect x={214} y={172} width={58} height={16} rx={8} fill={SUN} stroke="none" />
        </>
      );
    case "iot":
      return (
        <>
          <path d="M104 96H76Q48 94 48 68Q50 42 78 42Q88 18 116 20Q144 22 150 46Q178 46 178 72Q176 96 150 96Z" fill="#fff" stroke={NAVY} />
          <path d="M84 96V150M128 96V122H222" stroke="#fff" strokeDasharray="2 12" />
          <rect x={46} y={150} width={78} height={50} rx={10} fill={NAVY} />
          <path d="M60 175H72L78 164L88 186L94 175H110" stroke={SKY} />
          <rect x={222} y={56} width={66} height={138} rx={14} fill="#fff" stroke={NAVY} />
          <g stroke="none"><rect x={234} y={74} width={42} height={24} rx={5} fill={SUN} /><rect x={234} y={106} width={42} height={24} rx={5} fill={SKY} /><rect x={234} y={138} width={42} height={24} rx={5} fill={NAVY} /></g>
          <circle cx={255} cy={178} r={5} fill={BLUE} stroke="none" />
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
