import Link from "next/link";
import { cookies } from "next/headers";

function makePageUrl({ watched, sort, limit, page }) {
  const params = new URLSearchParams();

  if (watched) {
    params.set("watched", watched);
  }

  if (sort) {
    params.set("sort", sort);
  }

  params.set("limit", String(limit));
  params.set("page", String(page));

  return `/watchlist?${params.toString()}`;
}

async function getMyWatchlist() {
  const apiUrl = process.env.API_URL;
  const cookieStore = await cookies();

  const options = {
    cache: "no-store",
    headers: {
      Cookie: cookieStore.toString()
    }
  };

  const userResponse = await fetch(
    `${apiUrl}/api/auth/me`,
    options
  );

  if (!userResponse.ok) {
    return null;
  }

  const user = await userResponse.json();

  let allItems = [];
  let page = 1;
  let pages = 1;

  do {
    const response = await fetch(
      `${apiUrl}/api/watchlist?page=${page}&limit=50`,
      options
    );

    if (!response.ok) {
      throw new Error("Unable to load watchlist");
    }

    const data = await response.json();

    allItems = allItems.concat(data.items);
    pages = data.pages;
    page++;
  } while (page <= pages);

  return allItems.filter(
    (item) => String(item.userId) === String(user.id)
  );
}

async function getPoster(show) {
  if (!show) {
    return "";
  }

  if (show.imageUrl) {
    return show.imageUrl;
  }

  try {
    const url = show.tvmazeId
      ? `https://api.tvmaze.com/shows/${show.tvmazeId}`
      : `https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(show.title)}`;

    const response = await fetch(url, {
      next: { revalidate: 86400 }
    });

    if (!response.ok) {
      return "";
    }

    const data = await response.json();

    return data.image?.medium || "";
  } catch {
    return "";
  }
}

export default async function WatchlistPage({ searchParams }) {
  const query = await searchParams;

  const watched = query.watched || "";
  const sort = query.sort || "";
  const requestedPage = Math.max(
    Math.floor(Number(query.page) || 1), 1
  );
  const limit = Math.min(
    Math.max(Math.floor(Number(query.limit) || 6), 1), 20
  );

  let items = [];
  let total = 0;
  let totalPages = 1;
  let page = requestedPage;
  let error = "";
  let stats = null;

  try {
    const myItems = await getMyWatchlist();

    if (myItems === null) {
      error = "Please log in to view your watchlist.";
    } else {
      const watchedCount = myItems.filter(
        (item) => item.watched
      ).length;

      stats = {
        total: myItems.length,
        watched: watchedCount,
        notWatched: myItems.length - watchedCount
      };

      let filteredItems = [...myItems];

      if (watched === "true") {
        filteredItems = filteredItems.filter(
          (item) => item.watched
        );
      }

      if (watched === "false") {
        filteredItems = filteredItems.filter(
          (item) => !item.watched
        );
      }

      if (sort === "rating") {
        filteredItems.sort(
          (a, b) => (a.rating ?? 0) - (b.rating ?? 0)
        );
      }

      if (sort === "-rating") {
        filteredItems.sort(
          (a, b) => (b.rating ?? 0) - (a.rating ?? 0)
        );
      }

      if (sort === "currentSeason") {
        filteredItems.sort(
          (a, b) => a.currentSeason - b.currentSeason
        );
      }

      if (sort === "-currentSeason") {
        filteredItems.sort(
          (a, b) => b.currentSeason - a.currentSeason
        );
      }

      total = filteredItems.length;
      totalPages = Math.max(1, Math.ceil(total / limit));
      page = Math.min(requestedPage, totalPages);

      const start = (page - 1) * limit;
      items = filteredItems.slice(start, start + limit);

      items = await Promise.all(
        items.map(async (item) => ({
          ...item,
          poster: await getPoster(item.show)
        }))
      );
    }
  } catch {
    error = "Unable to load your watchlist.";
  }

  return (
    <main>
      <h1>My Watchlist</h1>
      <p>Filter, sort and browse the shows on your watchlist.</p>

      {stats && (
        <section style={{ marginBottom: "20px" }}>
          <h2>Watchlist Statistics</h2>

          <p>Total Shows: {stats.total}</p>

          <p>Watched: {stats.watched}</p>

          <div style={{
            backgroundColor: "#444",
            height: "25px"
          }}>
            <div
              style={{
                backgroundColor: "#4CAF50",
                height: "25px",
                width: `${stats.total ? (stats.watched / stats.total) * 100 : 0}%`
              }}
            />
          </div>

          <p>Not Watched: {stats.notWatched}</p>

          <div style={{
            backgroundColor: "#444",
            height: "25px"
          }}>
            <div
              style={{
                backgroundColor: "#2196F3",
                height: "25px",
                width: `${stats.total ? (stats.notWatched / stats.total) * 100 : 0}%`
              }}
            />
          </div>
        </section>
      )}

      <p>
        <Link href="/watchlist/new">Add New Show</Link>
      </p>

      <form method="get">
        <div>
          <label htmlFor="watched">Watched status</label>
          <select id="watched" name="watched" defaultValue={watched}>
            <option value="">All shows</option>
            <option value="true">Watched</option>
            <option value="false">Not watched</option>
          </select>
        </div>

        <div>
          <label htmlFor="sort">Sort</label>
          <select id="sort" name="sort" defaultValue={sort}>
            <option value="">Default</option>
            <option value="rating">Rating: low to high</option>
            <option value="-rating">Rating: high to low</option>
            <option value="currentSeason">Season: low to high</option>
            <option value="-currentSeason">Season: high to low</option>
          </select>
        </div>

        <div>
          <label htmlFor="limit">Items per page</label>
          <select id="limit" name="limit" defaultValue={String(limit)}>
            <option value="3">3</option>
            <option value="6">6</option>
            <option value="10">10</option>
          </select>
        </div>

        <input type="hidden" name="page" value="1" />

        <button type="submit">Apply</button>

        <Link href="/watchlist">Clear</Link>
      </form>

      {error ? (
        <p>{error}</p>
      ) : items.length === 0 ? (
        <p>No matching shows were found.</p>
      ) : (
        <>
          <p>
            Page {page} of {totalPages} · {total} total items
          </p>

          <ul className="search-results">
            {items.map((item) => {
              const itemId = item._id;

              const showName =
                item.show?.title ||
                item.show?.name ||
                "Unknown show";

              return (
                <li className="search-card" key={itemId}>
                  {item.poster ? (
                    <img
                      className="show-poster"
                      src={item.poster}
                      alt={`Poster for ${showName}`}
                    />
                  ) : (
                    <div className="poster-placeholder">
                      No poster
                    </div>
                  )}

                  <div className="search-card-content">
                    <h2>{showName}</h2>

                    <p>Rating: {item.rating ?? "No rating"} / 5</p>
                    <p>Watched: {item.watched ? "Yes" : "No"}</p>
                    <p>Season: {item.currentSeason}</p>
                    <p>Episode: {item.currentEpisode}</p>

                    <Link href={`/watchlist/${itemId}`}>
                      Show Details
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          <nav aria-label="Watchlist pages">
            {page > 1 && (
              <Link
                href={makePageUrl({
                  watched,
                  sort,
                  limit,
                  page: page - 1
                })}
              >
                Previous
              </Link>
            )}

            <span>
              {" "}Page {page} of {totalPages}{" "}
            </span>

            {page < totalPages && (
              <Link
                href={makePageUrl({
                  watched,
                  sort,
                  limit,
                  page: page + 1
                })}
              >
                Next
              </Link>
            )}
          </nav>
        </>
      )}
    </main>
  );
}