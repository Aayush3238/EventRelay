// Dashed box for "nothing here yet". Every empty list uses it so the
// dashboard never shows a blank white panel with no explanation.
export default function EmptyState({ children }) {
  return (
    <div className="m-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
      {children}
    </div>
  );
}
