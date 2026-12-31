// Semantic status tokens from the design system: 1px border, 10% tint
// surface, mono label, 6px dot. Same colours everywhere a status appears —
// the Badge, the pipeline legend and the attempt timeline all read from here.
export const STATUS_STYLES = {
  succeeded: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  failed: 'border-rose-200 bg-rose-50 text-rose-700',
  processing: 'border-amber-200 bg-amber-50 text-amber-700',
  pending: 'border-slate-300 bg-slate-100 text-slate-600',
  retrying: 'border-blue-200 bg-blue-50 text-blue-700',
  worker_lost: 'border-violet-200 bg-violet-50 text-violet-700',
  in_progress: 'border-amber-200 bg-amber-50 text-amber-700',
  retryable_failure: 'border-blue-200 bg-blue-50 text-blue-700',
  terminal_failure: 'border-rose-200 bg-rose-50 text-rose-700',
};

export const STATUS_DOT = {
  succeeded: 'bg-emerald-500',
  failed: 'bg-rose-500',
  processing: 'bg-amber-500',
  pending: 'bg-slate-400',
  retrying: 'bg-blue-500',
  worker_lost: 'bg-violet-500',
  in_progress: 'bg-amber-500',
  retryable_failure: 'bg-blue-500',
  terminal_failure: 'bg-rose-500',
};
