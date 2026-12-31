import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, errorMessage } from '../lib/api';
import { inputCls, cardCls } from '../lib/ui';
import EmptyState from '../components/EmptyState';

export default function Endpoints() {
  const qc = useQueryClient();
  const [form, setForm] = useState({ name: '', url: '', eventTypes: '' });
  const [created, setCreated] = useState(null);
  const { data } = useQuery({
    queryKey: ['endpoints'],
    queryFn: () => api.get('/endpoints').then((r) => r.data),
  });
  const create = useMutation({
    mutationFn: () =>
      api.post('/endpoints', {
        name: form.name,
        url: form.url,
        eventTypes: form.eventTypes
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      }),
    onSuccess: (res) => {
      setCreated(res.data);
      qc.invalidateQueries({ queryKey: ['endpoints'] });
    },
  });
  const del = useMutation({
    mutationFn: (id) => api.delete(`/endpoints/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['endpoints'] }),
  });
  return (
    <div className="space-y-4">
      {created?.signingSecret && (
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm">
          <strong>Signing secret (shown once):</strong>{' '}
          <code className="break-all font-mono text-xs">{created.signingSecret}</code>
          <p className="mt-1 text-slate-600">
            Your receiver needs this to verify X-EventRelay-Signature. Save it now — we can&apos;t show it
            again.
          </p>
        </div>
      )}
      <form
        className={`${cardCls} grid gap-3 p-4 md:grid-cols-[1fr_2fr_1.5fr_auto]`}
        onSubmit={(e) => {
          e.preventDefault();
          create.mutate();
        }}
      >
        <input
          className={inputCls}
          placeholder="Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className={inputCls}
          placeholder="https://receiver.example.com/webhook"
          required
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
        />
        <input
          className={inputCls}
          placeholder="order.created, order.updated"
          value={form.eventTypes}
          onChange={(e) => setForm({ ...form, eventTypes: e.target.value })}
        />
        <button
          className="h-9 rounded-md bg-orange-600 px-4 text-sm font-medium text-white hover:bg-orange-700 disabled:opacity-60"
          disabled={create.isPending}
        >
          Create endpoint
        </button>
        {create.isError && (
          <p className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 md:col-span-4">
            {errorMessage(create.error)}
          </p>
        )}
      </form>
      <div className="space-y-3">
        {data?.endpoints?.map((e) => (
          <div key={e.id} className={`${cardCls} flex flex-wrap items-center gap-3 px-5 py-4`}>
            <span className={`h-2 w-2 rounded-full ${e.is_active ? 'bg-emerald-500' : 'bg-slate-300'}`} />
            <div className="min-w-0">
              <p className="font-medium">{e.name}</p>
              <p className="max-w-md truncate font-mono text-xs text-slate-500">{e.url}</p>
              <p className="mt-0.5 flex flex-wrap gap-1">
                {(e.eventTypes || []).map((t) => (
                  <span
                    key={t}
                    className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-600"
                  >
                    {t}
                  </span>
                ))}
                {!(e.eventTypes || []).length && (
                  <span className="text-xs text-slate-400">no subscriptions</span>
                )}
              </p>
            </div>
            <span className="tnum ml-auto font-mono text-xs text-slate-500">
              timeout {e.timeout_ms}ms · max {e.max_attempts} attempts
            </span>
            <button
              className="text-[13px] font-medium text-rose-600 hover:underline"
              onClick={() => del.mutate(e.id)}
            >
              Delete
            </button>
          </div>
        ))}
        {!data?.endpoints?.length && (
          <div className={cardCls}>
            <EmptyState>No endpoints yet. Create one above to start receiving webhooks.</EmptyState>
          </div>
        )}
      </div>
    </div>
  );
}
