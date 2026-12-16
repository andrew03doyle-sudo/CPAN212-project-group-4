"use client";

import Link from "next/link";

export default function ErrorPage({ reset }) {
  return (
    <main>
      <p className="eyebrow">Something went wrong</p>
      <h1>We could not load this page.</h1>
      <p className="muted">Your WatchList is still here. Try again, or return to the home page.</p>
      <div className="error-actions">
        <button type="button" onClick={() => reset()}>Try again</button>
        <Link className="button secondary" href="/">Go home</Link>
      </div>
    </main>
  );
}
