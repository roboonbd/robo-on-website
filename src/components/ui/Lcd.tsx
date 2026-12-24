import { centre, charPath, framed, lcdPhrases, lcdRule, linePath } from "@/lib/lcd";

const STEP = 1.7; // seconds each phrase stays on screen

/** The Robo ON display module: green board, black bezel, lit screen. Size 330 x 158. */
export function LcdModule({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <rect width={330} height={158} rx={5} fill="#0b8f4a" />
      <g fill="#0c1e42" stroke="#e2c26a" strokeWidth={3}>
        <circle cx={11} cy={11} r={4.5} /><circle cx={319} cy={11} r={4.5} /><circle cx={11} cy={147} r={4.5} /><circle cx={319} cy={147} r={4.5} />
      </g>
      <g fill="#e2c26a">{[44, 60, 76, 92].map((y) => <circle key={y} cx={11} cy={y} r={3.5} />)}</g>
      <rect x={24} y={18} width={286} height={122} rx={4} fill="#0a0d0b" />
      <rect className="lcd-screen" x={34} y={28} width={266} height={102} rx={6} />
      <g transform="translate(48 41)" className="lcd-text">{children}</g>
    </g>
  );
}

/** Self-typing display. Runs on CSS alone, so it works before any script has loaded. */
export function LcdTyping({ className, text }: { className?: string; text?: string }) {
  const phrases = text ? [text] : lcdPhrases;
  const total = phrases.length * STEP;
  return (
    <svg viewBox="0 0 330 158" className={className} aria-hidden="true">
      <LcdModule>
        <path d={linePath(lcdRule, 0) + linePath(framed(""), 1) + linePath(framed(""), 2) + linePath(lcdRule, 3)} />
        {[..."Robo ON"].map((char, i) => <path key={i} className="lcd-on" style={{ animationDelay: `${0.05 + i * 0.05}s` }} d={charPath(char, 6 + i, 1)} />)}
        {phrases.map((phrase, p) => (
          <g key={phrase}>
            {[...phrase].map((char, i) => (
              <path key={i} className={phrases.length > 1 ? "lcd-cycle" : "lcd-on"} d={charPath(char, centre(phrase) + i, 2)}
                style={{ animationDelay: `${(0.45 + p * STEP + i * 0.04).toFixed(2)}s`, ...(phrases.length > 1 && { animationDuration: `${total}s` }) }} />
            ))}
          </g>
        ))}
      </LcdModule>
    </svg>
  );
}

/** In-page loading state. */
export function LcdLoader({ label = "Loading", className = "" }: { label?: string; className?: string }) {
  return (
    <div role="status" className={`flex justify-center ${className}`}>
      <LcdTyping text={`${label}...`} className="w-64 max-w-full rounded-md" />
      <span className="sr-only">{label}</span>
    </div>
  );
}

