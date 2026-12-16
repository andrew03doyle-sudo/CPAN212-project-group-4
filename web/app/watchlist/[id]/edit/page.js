"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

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

    const response = await fetch(url);

    if (!response.ok) {
      return "";
    }

    const data = await response.json();

    return data.image?.medium || "";
  } catch {
    return "";
  }
}

export default function EditShowPage() {
  const { id } = useParams();
  const router = useRouter();

  const [userId, setUserId] = useState("");
  const [showId, setShowId] = useState("");
  const [title, setTitle] = useState("");
  const [poster, setPoster] = useState("");
  const [watched, setWatched] = useState(false);
  const [season, setSeason] = useState("");
  const [episode, setEpisode] = useState("");
  const [rating, setRating] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadShow() {
      try {
        const response = await fetch(`/api/watchlist/${id}`);

        if (!response.ok) {
          throw new Error("Unable to load show");
        }

        const item = await response.json();

        setUserId(item.userId);
        setShowId(item.show._id);
        setTitle(item.show.title);
        setPoster(await getPoster(item.show));
        setWatched(item.watched);
        setSeason(String(item.currentSeason));
        setEpisode(String(item.currentEpisode));
        setRating(item.rating == null ? "" : String(item.rating));
        setLoaded(true);
      } catch {
        setError("Unable to load show details.");
      } finally {
        setLoading(false);
      }
    }

    loadShow();
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSaving(true);

    const updatedShow = {
      userId: userId,
      show: showId,
      watched: watched,
      currentSeason: Number(season),
      currentEpisode: Number(episode)
    };

    if (rating !== "") {
      updatedShow.rating = Number(rating);
    }

    try {
      const response = await fetch(`/api/watchlist/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedShow)
      });

      if (response.status === 400) {
        const data = await response.json();
        setError(data.error.details?.join(", ") || data.error.message);
        return;
      }

      if (!response.ok) {
        setError("Unable to save changes.");
        return;
      }

      router.push(`/watchlist/${id}`);
      router.refresh();
    } catch {
      setError("Could not connect to the server.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Loading show...</p>;
  }

  return (
    <main>
      <h1>Edit Show</h1>
      <h2>{title}</h2>

      {poster && (
        <img
          src={poster}
          alt={title || "Show poster"}
          style={{
            width: "180px",
            maxWidth: "100%",
            borderRadius: "8px",
            marginBottom: "15px"
          }}
        />
      )}

      {error && <p>{error}</p>}

      {loaded && (
        <form onSubmit={handleSubmit}>
          <p>
            <label>
              <input
                type="checkbox"
                checked={watched}
                onChange={(event) => setWatched(event.target.checked)}
              />
              Watched
            </label>
          </p>

          <p>
            <label>Current Season</label>
            <input
              type="number"
              min="1"
              required
              value={season}
              onChange={(event) => setSeason(event.target.value)}
            />
          </p>

          <p>
            <label>Current Episode</label>
            <input
              type="number"
              min="1"
              required
              value={episode}
              onChange={(event) => setEpisode(event.target.value)}
            />
          </p>

          <p>
            <label>Rating (1 to 5)</label>
            <input
              type="number"
              min="1"
              max="5"
              value={rating}
              onChange={(event) => setRating(event.target.value)}
            />
          </p>

          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      )}

      <p>
        <Link href={`/watchlist/${id}`}>Back to Details</Link>
      </p>
    </main>
  );
}