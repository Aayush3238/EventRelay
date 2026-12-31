import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { cardCls } from '../lib/ui';
import LoadingRows from '../components/LoadingRows';
import EmptyState from '../components/EmptyState';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import CopyBtn from '../components/CopyBtn';

export default function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['stats'],
    queryFn: () => api.get('/stats/overview').then((r) => r.data),
  });
  if (isLoading)
    return (
      <div className={`${cardCls} p-4`}>
        <LoadingRows />
      </div>
    );
  const by = data?.deliveriesByStatus || {};
  const pipeline = [
    ['Pending', by.pending || 0, 'bg-slate-400'],
    ['Processing', by.processing || 0, 'bg-amber-500'],
    ['Retrying', by.retrying || 0, 'bg-blue-500'],
    ['Succeeded', by.succeeded || 0, 'bg-emerald-500'],
    ['Failed', by.failed || 0, 'bg-rose-500'],
  ];
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard label="Total events" value={data?.events ?? 0} hint="All time, your account" />
        <StatCard
          label="Succeeded"
          value={by.succeeded || 0}
          tone="text-emerald-600"
          hint="Delivered (2xx)"
        />
        <StatCard label="Failed" value={by.failed || 0} tone="text-rose-600" hint="Permanently failed" />
        <StatCard
          label="In flight"
          value={(by.retrying || 0) + (by.pending || 0) + (by.processing || 0)}
          tone="text-blue-600"
          hint="Pending + processing + retrying"
        />
      </div>

      <section className={`${cardCls} p-5`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">Delivery pipeline</h2>
          {data?.successRate != null && (
            <span className="font-mono text-xs text-slate-500">
              success rate{' '}
              <span className="tnum font-semibold text-slate-900">
                {(data.successRate * 100).toFixed(1)}%
              </span>
            </span>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {pipeline.map(([label, n, dot]) => (
            <span key={label} className="flex items-center gap-2 text-sm text-slate-600">
              <span className={`h-2 w-2 rounded-full ${dot}`} />
              {label} <span className="tnum font-mono font-semibold text-slate-900">{n}</span>
            </span>
          ))}
        </div>
        {data?.successRate != null && (
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{ width: `${Math.round(data.successRate * 100)}%` }}
            />
          </div>
        )}
      </section>

      <section className={`${cardCls} overflow-hidden`}>
        <div className="border-b border-slate-200 px-5 py-3.5">
          <h2 className="text-sm font-semibold">Recent failures</h2>
          <p className="text-xs text-slate-500">
            Permanently failed deliveries — replay them from the Deliveries page.
          </p>
        </div>
        {data?.recentFailures?.length ? (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left font-mono text-[11px] uppercase tracking-widest text-slate-500">
                <th className="px-5 py-2.5">Event</th>
                <th className="px-3 py-2.5">Delivery</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="px-3 py-2.5">Error</th>
                <th className="px-5 py-2.5 text-right">Updated</th>
              </tr>
            </thead>
            <tbody>
              {data.recentFailures.map((f) => (
                <tr key={f.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium">{f.event_type}</td>
                  <td className="px-3 py-3">
                    <span className="flex items-center gap-1 font-mono text-xs text-slate-600">
                      <span className="max-w-36 truncate">{f.id}</span>
                      <CopyBtn value={f.id} />
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <Badge status={f.status} />
                  </td>
                  <td className="max-w-64 truncate px-3 py-3 text-slate-500">{f.last_error || '—'}</td>
                  <td className="tnum px-5 py-3 text-right font-mono text-xs text-slate-500">
                    {new Date(f.updated_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <EmptyState>
            No failures yet. When a delivery permanently fails, it will show up here for replay.
          </EmptyState>
        )}
      </section>
    </div>
  );
}
