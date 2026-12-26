import { Phone } from "lucide-react";
import { phaseOf, roundTaka, taka, type Account } from "@/lib/finance";

/** What each client still owes, the largest first. A project without a client name stands under its own name. */
export default function ClientDue({ accounts, open }: { accounts: Account[]; open: (id: string) => void }) {
  const clients = new Map<string, { name: string; phone: string; due: number; own: Account[] }>();
  for (const account of accounts) {
    const { project, totals } = account;
    if (totals.due <= 0) continue;
    const name = project.client.trim();
    const key = name ? name.toLowerCase() : project.id;
    const client = clients.get(key) ?? { name: name || project.name, phone: "", due: 0, own: [] };
    client.phone ||= project.phone;
    client.due = roundTaka(client.due + totals.due);
    client.own.push(account);
    clients.set(key, client);
  }

  return (
    <section aria-label="Client Due" className="card rounded-2xl p-4 md:p-5">
      <h2 className="text-lg font-bold text-navy mb-2">Client Due</h2>
      {clients.size === 0 && <p className="text-sm text-grey">No client owes anything now.</p>}
      <ul className="divide-y divide-rule">
        {[...clients].sort(([, a], [, b]) => b.due - a.due).map(([key, client]) => (
          <li key={key} className="py-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="min-w-0 break-words font-semibold text-navy">{client.name}</span>
              <span className="font-bold text-navy tabular-nums">{taka(client.due)}</span>
            </div>
            {client.phone && (
              <a href={`tel:${client.phone}`} className="inline-flex items-center gap-1 text-xs text-primary hover:text-navy"><Phone size={12} /> {client.phone}</a>
            )}
            {client.own.map(({ project: p, totals: t }) => (
              <button key={p.id} onClick={() => open(p.id)} className="w-full flex items-baseline justify-between gap-3 pt-1.5 text-left text-sm text-grey hover:text-primary">
                <span className="min-w-0 break-words">{p.name}{phaseOf(p.stage) === "Delivery" && " (Delivered)"}</span>
                <span className="shrink-0 tabular-nums">{taka(t.received)} of {taka(t.value)} paid</span>
              </button>
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}
