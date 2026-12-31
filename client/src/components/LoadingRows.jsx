// Skeleton rows shown while a table's query is in flight. Three rows is
// enough to signal "loading" without the layout jumping around.
export default function LoadingRows() {
  return (
    <div className="space-y-2 p-4">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-10 animate-pulse rounded bg-slate-100" />
      ))}
    </div>
  );
}
