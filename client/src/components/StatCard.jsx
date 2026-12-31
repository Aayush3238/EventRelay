import { cardCls } from '../lib/ui';

// Big number + label + hint. `tone` colours the value (emerald for good,
// rose for bad) without changing the rest of the card.
export default function StatCard({ label, value, hint, tone }) {
  return (
    <div className={`${cardCls} p-5`}>
      <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">{label}</p>
      <p className={`tnum mt-2 text-3xl font-semibold tracking-tight ${tone || 'text-slate-900'}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
