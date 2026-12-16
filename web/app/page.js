import Link from "next/link";
import SaveShowButton from "./SaveShowButton";

export const dynamic = "force-dynamic";

export default async function Home() {
  let discoverShows = [];
  let discoverError = "";

  try {
    const response = await fetch(
      "https://api.tvmaze.com/shows?page=0",
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Could not load TV shows");
    }

    const data = await response.json();

    discoverShows = data.slice(0, 20).map((show) => ({
      id: show.id,
      title: show.name,
      genres: show.genres,
      imageUrl: show.image?.medium,
      status: show.status,
      rating: show.rating?.average
    }));
  } catch {
    discoverError = "Could not load shows from TVmaze.";
  }

  return (
    <main style={{ padding: "30px" }}>
      <h1>WatchList Project</h1>
      <p>Discover TV shows and keep track of what you watch.</p>

      <p>
        <Link href="/saved">View saved shows</Link>
      </p>

      <p>
        <Link href="/search">Search TVmaze shows</Link>
      </p>

      <h2>Discover TV Shows</h2>

      {discoverError ? (
        <p>{discoverError}</p>
      ) : discoverShows.length === 0 ? (
        <p>No shows found.</p>
      ) : (
        <ul className="search-results">
          {discoverShows.map((show) => (
            <li className="search-card" key={show.id}>
              {show.imageUrl ? (
                <img
                  className="show-poster"
                  src={show.imageUrl}
                  alt={`Poster for ${show.title}`}
                />
              ) : (
                <div className="poster-placeholder">
                  No poster
                </div>
              )}

              <div className="search-card-content">
                <h3>{show.title}</h3>

                <p>
                  {show.genres?.length
                    ? show.genres.join(" / ")
                    : "Genre not listed"}
                </p>

                <div className="search-meta">
                  <span>{show.status || "Status not listed"}</span>
                  <span>Rating {show.rating ?? "—"}</span>
                </div>

                <SaveShowButton show={show} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}