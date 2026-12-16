"use client";

import { useWatchlist } from "../context/WatchlistContext";

export default function SaveShowButton({ show }) {
  const { savedShows, addShow } = useWatchlist();
  const normalizedShow = { ...show, id: show.id || show._id };
  const isSaved = savedShows.some((item) => item.id === normalizedShow.id);

  return (
    <button
      type="button"
      className={isSaved ? "secondary" : ""}
      disabled={isSaved}
      onClick={() => addShow(normalizedShow)}
    >
      {isSaved ? "Saved" : "Save show"}
    </button>
  );
}
