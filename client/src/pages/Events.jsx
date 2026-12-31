import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { cardCls } from '../lib/ui';
import LoadingRows from '../components/LoadingRows';
import EmptyState from '../components/EmptyState';
import CopyBtn from '../components/CopyBtn';

export default function Events() {
  const { data, isLoading } = useQuery({
    queryKey: ['events'],
    queryFn: () => api.get('/events?limit=50').then((r) => r.data),
  });
  if (isLoading)
    return (
      <div className={`${cardCls} p-4`}>
        <LoadingRows />
      </div>
    );
  return (
    <div className={`${cardCls} overflow-hidden`}>
      {data?.events?.length ? (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-left font-mono text-[11px] uppercase tracking-widest text-slate-500">
              <th className="px-5 py-2.5">Type</th>
              <th className="px-3 py-2.5">Event ID</th>
              <th className="px-5 py-2.5 text-right">Created</th>
            </tr>
          </thead>
          <tbody>
            {data.events.map((e) => (
              <tr key={e.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="px-5 py-3 font-medium">{e.event_type}</td>
                <td className="px-3 py-3">
                  <span className="flex items-center gap-1 font-mono text-xs text-slate-600">
                    <span className="max-w-56 truncate">{e.id}</span>
                    <CopyBtn value={e.id} />
                  </span>
                </td>
                <td className="tnum px-5 py-3 text-right font-mono text-xs text-slate-500">
                  {new Date(e.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <EmptyState>
          No events yet. Ingest one with <code className="font-mono text-xs">POST /v1/events</code> using your
          API key.
        </EmptyState>
      )}
    </div>
  );
}
