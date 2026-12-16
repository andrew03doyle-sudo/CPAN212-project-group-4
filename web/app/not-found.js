import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <p className="eyebrow">Not found</p>
      <h1>That page is not in your WatchList.</h1>
      <p className="muted">The link may be old, or the item may have been removed.</p>
      <div className="error-actions">
        <Link className="button" href="/watchlist">Back to watchlist</Link>
        <Link className="button secondary" href="/">Go home</Link>
      </div>
    </main>
  );
}
