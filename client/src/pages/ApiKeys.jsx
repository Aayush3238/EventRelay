import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Check, Copy, KeyRound } from 'lucide-react';
import { api } from '../lib/api';
import { cardCls } from '../lib/ui';
import EmptyState from '../components/EmptyState';

export default function ApiKeys() {
  const qc = useQueryClient();
  const [created, setCreated] = useState(null);
  const [copied, setCopied] = useState(false);
  const { data } = useQuery({
    queryKey: ['api-keys'],
    queryFn: () => api.get('/api-keys').then((r) => r.data),
  });
  const create = useMutation({
    mutationFn: () => api.post('/api-keys', { name: 'dashboard key' }),
    onSuccess: (res) => {
      setCreated(res.data);
      qc.invalidateQueries({ queryKey: ['api-keys'] });
    },
  });
  const revoke = useMutation({
    mutationFn: (id) => api.delete(`/api-keys/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['api-keys'] }),
  });
  return (
    <div className="space-y-4">
      {created?.rawKey && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm">
          <strong>API key (shown once):</strong>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <code className="break-all rounded border border-amber-200 bg-white px-2 py-1 font-mono text-xs">
              {created.rawKey}
            </code>
            <button
              className="flex items-center gap-1.5 rounded-md bg-orange-600 px-2.5 py-1.5 text-[13px] font-medium text-white hover:bg-orange-700"
              onClick={() => {
                navigator.clipboard.writeText(created.rawKey);
                setCopied(true);
              }}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{' '}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="mt-1.5 text-slate-600">We store only a hash — this is your only chance to see it.</p>
        </div>
      )}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Keys authenticate <code className="font-mono text-xs">POST /v1/events</code> for your applications.
        </p>
        <button
          className="h-9 rounded-md bg-orange-600 px-4 text-sm font-medium text-white hover:bg-orange-700 disabled:opacity-60"
          disabled={create.isPending}
          onClick={() => create.mutate()}
        >
          Create API key
        </button>
      </div>
      <div className="space-y-3">
        {data?.apiKeys?.map((k) => (
          <div key={k.id} className={`${cardCls} flex flex-wrap items-center gap-3 px-5 py-4`}>
            <KeyRound className="h-4 w-4 shrink-0 text-slate-400" />
            <div className="min-w-0">
              <p className="font-medium">
                {k.name} <code className="ml-1 font-mono text-xs text-slate-500">{k.key_prefix}…</code>
              </p>
              <p className="tnum text-xs text-slate-400">
                last used {k.last_used_at ? new Date(k.last_used_at).toLocaleString() : 'never'}
                {k.revoked_at ? ' · revoked' : ''}
              </p>
            </div>
            {k.revoked_at ? (
              <span className="ml-auto rounded border border-rose-200 bg-rose-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-rose-700">
                revoked
              </span>
            ) : (
              <button
                className="ml-auto text-[13px] font-medium text-rose-600 hover:underline"
                onClick={() => revoke.mutate(k.id)}
              >
                Revoke
              </button>
            )}
          </div>
        ))}
        {!data?.apiKeys?.length && (
          <div className={cardCls}>
            <EmptyState>No API keys yet. Create one to start sending events.</EmptyState>
          </div>
        )}
      </div>
    </div>
  );
}
