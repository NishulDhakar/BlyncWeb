export default function AdminLoading() {
  return (
    <div role="status" aria-label="Loading admin page" className="space-y-6">
      <span className="sr-only">Loading admin data…</span>
      <div aria-hidden="true" className="space-y-3 motion-safe:animate-pulse">
        <div className="h-7 w-52 rounded bg-muted" />
        <div className="h-4 w-72 max-w-full rounded bg-muted" />
        <div className="grid gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => <div key={index} className="h-32 rounded-xl border border-border bg-card" />)}
        </div>
        <div className="h-64 rounded-xl border border-border bg-card" />
      </div>
    </div>
  );
}
