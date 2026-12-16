"use client";

import Link from "next/link";
import { useState } from "react";
import SaveShowButton from "../SaveShowButton";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [shows, setShows] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const searchTerm = query.trim();

    if (!searchTerm) {
      setError("Enter a show name to search.");
      setShows([]);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setError("");
    setShows([]);
    setHasSearched(true);

    try {
      const response = await fetch(
        `/api/search/shows?q=${encodeURIComponent(searchTerm)}`
      );
      const body = await response.json();

      if (!response.ok) {
        throw new Error(body.error?.message || "Search failed. Please try again.");
      }

      setShows(Array.isArray(body.results) ? body.results : []);
    } catch (searchError) {
      setError(searchError.message || "Could not connect to the search service.");
      setHasSearched(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <p className="eyebrow">Find something to watch</p>
      <h1>Search TV shows</h1>
      <p className="muted">Search TVmaze, then save interesting results for this browser session.</p>

      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-field">
          <label htmlFor="search">Show name</label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try The Office or Abbott Elementary"
            autoComplete="off"
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {loading && (
        <div className="loading-panel" role="status" aria-live="polite">
          <span className="spinner" aria-hidden="true" />
          <p>Searching TVmaze...</p>
        </div>
      )}

      {error && <p className="notice error" role="alert">{error}</p>}

      {hasSearched && !loading && !error && shows.length === 0 && (
        <p className="notice empty">No shows matched that title. Try another search.</p>
      )}

      {!loading && shows.length > 0 && (
        <section className="search-results-section" aria-labelledby="results-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Search results</p>
              <h2 id="results-heading">Shows to explore</h2>
            </div>
            <span className="status-pill">{shows.length} found</span>
          </div>

          <ul className="search-results">
            {shows.map((show) => (
              <li className="search-card" key={show.id}>
                {show.imageUrl ? (
                  <img className="show-poster" src={show.imageUrl} alt={`Poster for ${show.title}`} />
                ) : (
                  <div className="poster-placeholder" aria-hidden="true">No poster</div>
                )}
                <div className="search-card-content">
                  <h3>{show.title}</h3>
                  <p>{show.genres?.length ? show.genres.join(" / ") : "Genre not listed"}</p>
                  <div className="search-meta">
                    <span>{show.status || "Status not listed"}</span>
                    <span>Rating {show.rating ?? "—"}</span>
                  </div>
                  <SaveShowButton show={show} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="search-back-link"><Link href="/watchlist">Go to my watchlist</Link></p>
    </main>
  );
}
