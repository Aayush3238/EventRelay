import { STATUS_STYLES, STATUS_DOT } from '../lib/status';

// Small mono pill with a coloured dot. Falls back to the neutral "pending"
// look for a status we haven't seen yet rather than rendering nothing.
export default function Badge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 font-mono text-[11px] font-medium ${STATUS_STYLES[status] || STATUS_STYLES.pending}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[status] || 'bg-slate-400'}`} />
      {status}
    </span>
  );
}
