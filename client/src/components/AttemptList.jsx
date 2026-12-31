import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import Badge from './Badge';
import { STATUS_DOT } from '../lib/status';

// Attempt history for one delivery. Rendered inline by the Deliveries page
// when a row is expanded — fetched lazily so the list itself stays light.
export default function AttemptList({ deliveryId }) {
  const { data } = useQuery({
    queryKey: ['delivery', deliveryId],
    queryFn: () => api.get(`/deliveries/${deliveryId}`).then((r) => r.data),
  });
  if (!data)
    return <p className="border-t border-slate-100 px-5 py-3 text-sm text-slate-500">Loading attempts…</p>;
  return (
    <ol className="border-t border-slate-100 bg-slate-50/60 px-5 py-3">
      {data.attempts.map((a) => (
        <li
          key={a.id}
          className="relative flex flex-wrap items-center gap-x-3 gap-y-1 border-l-2 border-slate-200 py-2 pl-4 text-sm"
        >
          <span
            className={`absolute -left-[5px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full ${STATUS_DOT[a.status] || 'bg-slate-400'}`}
          />
          <Badge status={a.status} />
          <span className="font-mono text-xs text-slate-500">
            cycle {a.cycle_number} · attempt {a.attempt_number}
          </span>
          {a.response_status && (
            <span className="tnum font-mono text-xs text-slate-600">HTTP {a.response_status}</span>
          )}
          {a.response_time_ms != null && (
            <span className="tnum font-mono text-xs text-slate-500">{a.response_time_ms}ms</span>
          )}
          {a.error_message && <span className="text-[13px] text-rose-600">{a.error_message}</span>}
        </li>
      ))}
      {!data.attempts.length && <li className="py-2 text-sm text-slate-500">No attempts recorded yet.</li>}
    </ol>
  );
}
