"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useWatchlist } from "../context/WatchlistContext";

export default function SaveShowButton({ show }) {
  const router = useRouter();
  const { savedShows, addShow } = useWatchlist();

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const normalizedShow = { ...show, id: show.id || show._id };

  const isSaved = savedShows.some(
    (item) => item.id === normalizedShow.id
  );

  async function handleSave() {
    setSaving(true);
    setError("");

    try {
      let databaseShowId = show._id;

      if (!databaseShowId) {
        const seasonsResponse = await fetch(
          `https://api.tvmaze.com/shows/${show.id}/seasons`
        );

        if (!seasonsResponse.ok) {
          throw new Error("Could not load show seasons.");
        }

        const seasons = await seasonsResponse.json();

        const showResponse = await fetch("/api/shows", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            tvmazeId: show.id,
            title: show.title,
            genre: show.genres?.[0] || show.genre || "Unknown",
            seasons: Math.max(1, seasons.length),
            imageUrl: show.imageUrl || ""
          })
        });

        if (showResponse.status === 401) {
          throw new Error("Please log in to save shows.");
        }

        if (!showResponse.ok) {
          throw new Error("Could not save show information.");
        }

        const databaseShow = await showResponse.json();
        databaseShowId = databaseShow._id || databaseShow.id;
      }

      const response = await fetch("/api/watchlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          show: databaseShowId,
          watched: false,
          currentSeason: 1,
          currentEpisode: 1
        })
      });

      if (response.status === 401) {
        throw new Error("Please log in to save shows.");
      }

      if (!response.ok && response.status !== 409) {
        throw new Error("Could not add show to watchlist.");
      }

      addShow(normalizedShow);
      router.refresh();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className={isSaved ? "secondary" : ""}
        disabled={isSaved || saving}
        onClick={handleSave}
      >
        {saving ? "Saving..." : isSaved ? "Saved" : "Save show"}
      </button>

      {error && <p>{error}</p>}
    </>
  );
}