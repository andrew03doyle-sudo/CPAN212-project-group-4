export default function Loading() {
  return (
    <main>
      <div className="loading-panel" role="status" aria-live="polite">
        <span className="spinner" aria-hidden="true" />
        <div>
          <p className="eyebrow">One moment</p>
          <p>Loading your WatchList…</p>
        </div>
      </div>
    </main>
  );
}
