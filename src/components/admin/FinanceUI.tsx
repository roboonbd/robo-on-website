import type { LucideIcon } from "lucide-react";
import { taka, type Stage } from "@/lib/finance";

export const inputClass =
  "w-full bg-white border border-navy/40 rounded-xl px-4 py-3 text-navy focus:border-primary outline-none";
export const primaryButton =
  "bg-primary text-white font-bold px-6 py-2.5 rounded-full hover:bg-navy transition-colors flex items-center justify-center gap-2 disabled:opacity-60";
export const secondaryButton =
  "bg-white text-navy font-bold px-6 py-2.5 rounded-full hover:bg-primary/10 transition-colors flex items-center justify-center gap-2 border border-rule";

export function Field({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs font-bold text-grey uppercase mb-2">{label}</span>
      {children}
    </label>
  );
}

const stageColours: Partial<Record<Stage, string>> = {
  Delivered: "bg-green-500/10 text-green-700",
  "On hold": "bg-sun/30 text-navy",
  Cancelled: "bg-navy/10 text-grey",
};

export function StageTag({ stage }: { stage: Stage }) {
  return <span className={`text-xs px-2 py-0.5 rounded-full font-bold whitespace-nowrap ${stageColours[stage] ?? "bg-primary/10 text-primary"}`}>{stage}</span>;
}

export function Chips<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)} aria-pressed={value === o.value}
          className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${value === o.value ? "bg-navy text-white" : "text-grey hover:text-navy hover:bg-primary/10"}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export const profitColour = (n: number) => (n < 0 ? "text-red-700" : "text-green-700");

export function MoneyTile({ label, amount, hint, icon, colour }: {
  label: string; amount: number; hint: string; icon: LucideIcon; colour?: string;
}) {
  return <Tile label={label} value={taka(amount)} hint={hint} icon={icon} colour={colour} />;
}

export function Tile({ label, value, hint, icon: Icon, colour = "text-navy" }: {
  label: string; value: string | number; hint: string; icon: LucideIcon; colour?: string;
}) {
  return (
    <div className="card p-5 rounded-2xl min-w-0">
      <div className="flex items-center gap-2 text-grey mb-3">
        <Icon size={18} className="text-primary shrink-0" />
        <span className="text-sm font-medium">{label}</span>
      </div>
      <p className={`text-2xl font-bold tabular-nums break-words ${colour}`}>{value}</p>
      <p className="text-xs text-grey mt-1">{hint}</p>
    </div>
  );
}

export function PaidBar({ received, value }: { received: number; value: number }) {
  const percent = value > 0 ? Math.min(100, Math.floor((received / value) * 100)) : 0;
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 flex-1 rounded-full bg-sand overflow-hidden">
        <div className="h-full bg-primary rounded-full" style={{ width: `${percent}%` }} />
      </div>
      <span className="text-xs text-grey tabular-nums">{percent}% paid</span>
    </div>
  );
}
