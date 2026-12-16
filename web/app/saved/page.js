"use client";

import Link from "next/link";
import { useWatchlist } from "../../context/WatchlistContext";

export default function SavedPage() {
  const { savedShows, removeShow } = useWatchlist();

  return (
    <main>
      <p className="eyebrow">Your shortlist</p>
      <h1>Saved shows</h1>
      <p className="muted">A temporary list of shows you want to come back to during this visit.</p>

      {savedShows.length === 0 ? (
        <div className="notice empty">
          <p>You have not saved any shows yet.</p>
          <Link className="button" href="/search">Find a show</Link>
        </div>
      ) : (
        <ul className="saved-shows">
          {savedShows.map((show) => (
            <li className="saved-card" key={show.id}>
              <div>
                <h2>{show.title}</h2>
                <p>{show.genre || show.genres?.join(" / ") || "Genre not listed"}</p>
                {show.status && <span className="status-pill">{show.status}</span>}
              </div>
              <button
                type="button"
                className="secondary"
                onClick={() => removeShow(show.id)}
                aria-label={`Remove ${show.title} from saved shows`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="search-back-link"><Link href="/search">Back to search</Link></p>
    </main>
  );
}
