import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import DeleteShowButton from "./DeleteShowButton";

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

async function ShowInformation({ item, id }) {
  const poster = await getPoster(item.show);

  return (
    <div>
      <h2>{item.show?.title || "Unknown show"}</h2>

      {poster && (
        <img
          src={poster}
          alt={item.show?.title || "Show poster"}
          style={{
            width: "180px",
            maxWidth: "100%",
            borderRadius: "8px",
            marginBottom: "15px"
          }}
        />
      )}

      <p>Rating: {item.rating ?? "No rating"} / 5</p>
      <p>Watched: {item.watched ? "Yes" : "No"}</p>
      <p>Season: {item.currentSeason}</p>
      <p>Episode: {item.currentEpisode}</p>

      <p>
        <Link href={`/watchlist/${id}/edit`}>
          Edit Show
        </Link>
      </p>

      <DeleteShowButton id={id} />
    </div>
  );
}

export default async function WatchlistDetails({ params }) {
  const { id } = await params;

  let item;
  let error = "";

  try {
    const apiUrl = process.env.API_URL;

    if (!apiUrl) {
      throw new Error("API address is missing");
    }

    const response = await fetch(`${apiUrl}/api/watchlist/${id}`, {
      cache: "no-store"
    });

    if (response.status === 404) {
      notFound();
    }

    if (!response.ok) {
      throw new Error("Unable to get show details");
    }

    item = await response.json();
  } catch (err) {
    if (err?.digest === "NEXT_HTTP_ERROR_FALLBACK;404") {
      throw err;
    }

    error = "Unable to load show details.";
  }

  if (error) {
    return (
      <main>
        <h1>Watchlist Details</h1>
        <p>{error}</p>
        <Link href="/watchlist">Back to Watchlist</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>Watchlist Details</h1>

      <Suspense fallback={<p>Getting show details...</p>}>
        <ShowInformation item={item} id={id} />
      </Suspense>

      <p>
        <Link href="/watchlist">Back to Watchlist</Link>
      </p>
    </main>
  );
}