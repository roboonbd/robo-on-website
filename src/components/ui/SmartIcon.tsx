/** Small moving icons. `currentColor` draws the outline; `--hi` (default sun) is the moving part. */
const HI = "var(--hi, #ffc62b)";
const at = (delay: number) => ({ animationDelay: `${delay}s` });
const from = (x: number, y: number, delay = 0) => ({ transformOrigin: `${x}px ${y}px`, animationDelay: `${delay}s` });

const icons = {
  embedded: (
    <>
      <path d="M17 5V12M24 5V12M31 5V12M17 36V43M24 36V43M31 36V43M5 17H12M5 24H12M5 31H12M36 17H43M36 24H43M36 31H43" />
      <rect x={12} y={12} width={24} height={24} rx={5} />
      <path className="a-beat" stroke={HI} pathLength={100} d="M16 24H20L22.500 18L26 30L28 24H32" />
    </>
  ),
  robotics: (
    <>
      <path d="M6 43H42M10 43V37H22V43" />
      <g className="a-lift" style={from(16, 35)}>
        <path d="M16 35L20 18L34 12" /><circle cx={20} cy={18} r={3} fill={HI} />
        <path d="M34 12V17M29 25V19Q29 17 31 17H37Q39 17 39 19V25" />
      </g>
      <circle cx={16} cy={35} r={3} fill={HI} />
    </>
  ),
  pcb: (
    <>
      <rect x={5} y={8} width={38} height={32} rx={5} /><rect x={18} y={18} width={12} height={12} rx={2} />
      <path className="a-flow" stroke={HI} d="M11 14H16L21 18M37 14H32L27 18M11 34H16L21 30M37 34H32L27 30" />
      <circle cx={11} cy={14} r={1.5} /><circle cx={37} cy={14} r={1.5} /><circle cx={11} cy={34} r={1.5} /><circle cx={37} cy={34} r={1.5} />
    </>
  ),
  "3d": (
    <>
      <path d="M7 43V5H41V43M4 43H44" />
      <g className="a-shuttle"><path d="M20 5V12H28V5M22 12L24 16L26 12" /></g>
      <g stroke={HI} strokeWidth={4}><path className="a-layer" style={at(0)} d="M15 38H33" /><path className="a-layer" style={at(0.7)} d="M17 32H31" /><path className="a-layer" style={at(1.4)} d="M19 26H29" /></g>
    </>
  ),
  software: (
    <>
      <rect x={4} y={7} width={40} height={34} rx={5} /><path d="M4 16H44M10 11.500H10.100M15 11.500H15.100" />
      <path d="M16 23L11 28.500L16 34M32 23L37 28.500L32 34" /><path className="a-swing" style={from(24, 28.5)} stroke={HI} d="M26 22L22 35" />
    </>
  ),
  iot: (
    <>
      <rect x={14} y={28} width={20} height={15} rx={4} /><path d="M19 35.500H19.100M24 35.500H29" />
      <g stroke={HI}><path className="a-wave" style={at(0)} d="M19 22Q24 17.500 29 22" /><path className="a-wave" style={at(0.25)} d="M14.500 16.500Q24 8.500 33.500 16.500" /><path className="a-wave" style={at(0.5)} d="M10 11Q24-1 38 11" /></g>
    </>
  ),
  chat: (
    <>
      <path d="M8 8H40Q44 8 44 12V30Q44 34 40 34H22L12 42V34H8Q4 34 4 30V12Q4 8 8 8Z" />
      <g fill={HI} stroke="none"><circle className="a-bounce" style={at(0)} cx={15} cy={21} r={3} /><circle className="a-bounce" style={at(0.15)} cx={24} cy={21} r={3} /><circle className="a-bounce" style={at(0.3)} cx={33} cy={21} r={3} /></g>
    </>
  ),
  plan: (
    <>
      <path d="M16 8H10V43H38V8H32M16 5H32V12H16Z" />
      <path d="M26 21H32M26 28H32M26 35H32" />
      <g stroke={HI} strokeWidth={3.5}><path className="a-tick" pathLength={100} style={at(0)} d="M15 21L17.500 23.500L21.500 18.500" /><path className="a-tick" pathLength={100} style={at(0.5)} d="M15 28L17.500 30.500L21.500 25.500" /><path className="a-tick" pathLength={100} style={at(1)} d="M15 35L17.500 37.500L21.500 32.500" /></g>
    </>
  ),
  build: (
    <>
      <g className="a-turn" style={from(19, 27)}><circle cx={19} cy={27} r={10} /><path strokeWidth={5} strokeLinecap="butt" d="M19 13V17M19 37V41M5 27H9M29 27H33M9.100 17.100L11.900 19.900M26.100 34.100L28.900 36.900M9.100 36.900L11.900 34.100M26.100 19.900L28.900 17.100" /></g>
      <circle cx={19} cy={27} r={3} />
      <g className="a-turn-back" style={from(36, 12)} stroke={HI}><circle cx={36} cy={12} r={5} /><path strokeWidth={3.5} strokeLinecap="butt" d="M36 4V7M36 17V20M28 12H31M41 12H44" /></g>
    </>
  ),
  handover: (
    <>
      <path d="M5 36H12L18 40H30L43 32Q41 28 37 30L30 33M12 28H20Q24 28 24 32H18M5 27V42" />
      <g className="a-float"><rect x={17} y={6} width={18} height={16} rx={3} /><path stroke={HI} d="M22 14L25 17L30.500 11" /></g>
    </>
  ),
  bolt: (
    <><circle cx={24} cy={24} r={19} /><path className="a-blink" fill={HI} stroke={HI} d="M26 11L15 26H23L21 37L33 21H25Z" /></>
  ),
  write: (
    <>
      <path d="M36 25V43H7V5H27L36 14V17M14 16H22" /><path className="a-write" pathLength={100} stroke={HI} d="M14 25H27M14 33H24" />
      <g className="a-shuttle-s"><path d="M42 19L46 23L34 35L29 36L30 31Z" /></g>
    </>
  ),
  bulb: (
    <>
      <path d="M17 33Q11 28 11 20A13 13 0 0 1 37 20Q37 28 31 33V37H17ZM19 43H29" /><path className="a-blink" stroke={HI} d="M20 22L22.500 18L25.500 24L28 20M24 26V33" />
    </>
  ),
  sensor: (
    <>
      <rect x={4} y={22} width={40} height={18} rx={4} /><circle cx={14} cy={31} r={5} /><circle cx={34} cy={31} r={5} />
      <g stroke={HI}><path className="a-wave" style={at(0)} d="M18 16Q24 12 30 16" /><path className="a-wave" style={at(0.3)} d="M13 10Q24 2 35 10" /></g>
    </>
  ),
  rover: (
    <>
      <g className="a-bump"><path d="M8 31V22Q8 19 11 19H33L41 25V31ZM16 19V12H28V19M22 12V6" /><circle className="a-blink" cx={22} cy={5} r={2} fill={HI} stroke={HI} /></g>
      {[15, 34].map((x) => <g key={x} className="a-turn" style={from(x, 35)}><circle cx={x} cy={35} r={7} stroke={HI} /><path stroke={HI} d={`M${x} 28V42`} /></g>)}
    </>
  ),
  tune: (
    <>
      <path d="M12 5V43M24 5V43M36 5V43" />
      <g fill={HI}><rect className="a-slide" style={at(0)} x={7} y={12} width={10} height={8} rx={2.5} /><rect className="a-slide" style={at(0.5)} x={19} y={20} width={10} height={8} rx={2.5} /><rect className="a-slide" style={at(1)} x={31} y={14} width={10} height={8} rx={2.5} /></g>
    </>
  ),
  trophy: (
    <>
      <path d="M14 6H34V18Q34 29 24 29T14 18ZM14 10H6Q6 20 15 21M34 10H42Q42 20 33 21M24 29V37M15 43H33M18 43Q18 37 24 37T30 43" />
      <path className="a-pop" style={from(24, 17)} fill={HI} stroke={HI} strokeWidth={1.5} d="M24 11L26 15.200L30.500 15.700L27.200 18.800L28 23.200L24 21L20 23.200L20.800 18.800L17.500 15.700L22 15.200Z" />
    </>
  ),
  mentor: (
    <>
      <circle cx={15} cy={15} r={7} /><path d="M4 41V35Q4 27 12 27H19Q24 27 28 22" /><path d="M24 34H44V43H24Z" /><path d="M29 5H44V17H29" />
      <path className="a-write" pathLength={100} stroke={HI} d="M33 11H40" /><path className="a-blink" stroke={HI} d="M30 38.500H38" />
    </>
  ),
  kit: (
    <>
      <path d="M5 21H43V42H5ZM5 21L10 14M43 21L38 14M19 28H29" />
      <g className="a-float"><rect x={14} y={7} width={9} height={9} rx={2} stroke={HI} /><circle cx={31} cy={10} r={5} stroke={HI} /></g>
    </>
  ),
  hands: (
    <>
      <path d="M10 43L26 27M31 5Q24 7 24 15L26 17L8 35Q5 39 9 42T16 41L33 24L35 25Q43 25 44 17L38 20L31 13Z" />
      <g className="a-pop" style={from(39, 38)} stroke={HI}><path d="M39 31V34M39 42V45M32 38H35M43 38H46M34 33L36 35M44 33L42 35" /></g>
    </>
  ),
  home: (
    <>
      <path d="M4 23L24 6L44 23M10 19V42H38V19" /><path className="a-blink" stroke={HI} d="M24 25H24.100" strokeWidth={5} /><path d="M18 42V35Q18 31 24 31T30 35V42" />
    </>
  ),
  cap: (
    <>
      <path d="M24 9L45 19L24 29L3 19ZM12 24V34Q24 42 36 34V24" />
      <g className="a-swing" style={from(41, 21)}><path stroke={HI} d="M41 21V33" /><circle cx={41} cy={36} r={2.500} fill={HI} stroke={HI} /></g>
    </>
  ),
  flask: (
    <>
      <path d="M17 5H31M20 5V18L8 38Q6 43 11 43H37Q42 43 40 38L28 18V5" /><path stroke={HI} d="M14 31H34" />
      <g fill={HI} stroke="none"><circle className="a-blink" cx={20} cy={37} r={2.500} /><circle className="a-bounce" cx={27} cy={26} r={2} /><circle className="a-blink" style={at(0.6)} cx={29} cy={37} r={2} /></g>
    </>
  ),
  neural: (
    <>
      <path strokeWidth={1.8} d="M10 13L24 9L38 24M10 13L24 24L38 24M10 13L24 39M10 35L24 9M10 35L24 24M10 35L24 39L38 24" />
      <g fill="currentColor"><circle cx={10} cy={13} r={3} /><circle cx={10} cy={35} r={3} /></g>
      <g fill={HI} stroke={HI}><circle className="a-blink" cx={24} cy={9} r={3} /><circle className="a-blink" style={at(0.4)} cx={24} cy={24} r={3} /><circle className="a-blink" style={at(0.8)} cx={24} cy={39} r={3} /></g>
      <circle className="a-pop" style={from(38, 24)} cx={38} cy={24} r={5} fill="currentColor" />
    </>
  ),
  slides: (
    <>
      <path d="M4 7H44M7 7V32H41V7M24 32V37M24 37L16 44M24 37L32 44" />
      <g stroke={HI} strokeWidth={4} strokeLinecap="butt"><path className="a-bar" style={from(16, 27)} d="M16 27V20" /><path className="a-bar" style={from(24, 27, 0.3)} d="M24 27V14" /><path className="a-bar" style={from(32, 27, 0.6)} d="M32 27V17" /></g>
    </>
  ),
  calendar: (
    <>
      <rect x={6} y={9} width={36} height={33} rx={5} /><path d="M6 19H42M15 5V13M33 5V13" />
      <g fill={HI} stroke="none">{[14, 24, 34].map((x, i) => <rect key={x} className="a-blink" style={at(i * 0.4)} x={x - 3} y={25} width={6} height={6} rx={1.5} />)}</g><path d="M13 36.500H26" />
    </>
  ),
};

export type IconName = keyof typeof icons;

export function SmartIcon({ name, className = "h-12 w-12" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`shrink-0 overflow-visible ${className}`} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}
