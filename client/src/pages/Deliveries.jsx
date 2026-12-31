import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { RotateCcw } from 'lucide-react';
import { api } from '../lib/api';
import { cardCls } from '../lib/ui';
import LoadingRows from '../components/LoadingRows';
import EmptyState from '../components/EmptyState';
import Badge from '../components/Badge';
import CopyBtn from '../components/CopyBtn';
import AttemptList from '../components/AttemptList';

const STATUS_FILTERS = ['all', 'pending', 'processing', 'retrying', 'succeeded', 'failed'];

export default function Deliveries() {
  const qc = useQueryClient();
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('all');
  const { data, isLoading } = useQuery({
    queryKey: ['deliveries'],
    queryFn: () => api.get('/deliveries?limit=50').then((r) => r.data),
  });
  const replay = useMutation({
    mutationFn: (id) => api.post(`/deliveries/${id}/replay`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['deliveries'] }),
  });
  if (isLoading)
    return (
      <div className={`${cardCls} p-4`}>
        <LoadingRows />
      </div>
    );
  const rows = (data?.deliveries || []).filter((d) => filter === 'all' || d.status === filter);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider ${
              filter === s
                ? 'border-emerald-700 bg-orange-600 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {rows.map((d) => (
          <div key={d.id} className={`${cardCls} overflow-hidden`}>
            <div className="flex flex-wrap items-center gap-3 px-5 py-3.5">
              <Badge status={d.status} />
              <span className="font-medium">{d.event_type}</span>
              <span className="flex items-center gap-1 font-mono text-xs text-slate-500">
                <span className="max-w-40 truncate">{d.id}</span>
                <CopyBtn value={d.id} />
              </span>
              <span className="tnum text-xs text-slate-500">
                attempts {d.attempt_count} · replays {d.replay_count}
              </span>
              <span className="ml-auto flex items-center gap-3">
                {d.last_response_status && (
                  <span className="tnum font-mono text-xs text-slate-500">HTTP {d.last_response_status}</span>
                )}
                <button
                  className="text-[13px] font-medium text-orange-700 hover:underline"
                  onClick={() => setExpanded(expanded === d.id ? null : d.id)}
                >
                  {expanded === d.id ? 'Hide attempts' : 'Attempts'}
                </button>
                {d.status === 'failed' && (
                  <button
                    className="flex items-center gap-1.5 rounded-md bg-orange-600 px-2.5 py-1.5 text-[13px] font-medium text-white hover:bg-orange-700 disabled:opacity-60"
                    disabled={replay.isPending}
                    onClick={() => replay.mutate(d.id)}
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Replay
                  </button>
                )}
              </span>
            </div>
            {expanded === d.id && <AttemptList deliveryId={d.id} />}
          </div>
        ))}
        {!rows.length && (
          <div className={cardCls}>
            <EmptyState>No deliveries{filter !== 'all' ? ` with status "${filter}"` : ' yet'}.</EmptyState>
          </div>
        )}
      </div>
    </div>
  );
}
