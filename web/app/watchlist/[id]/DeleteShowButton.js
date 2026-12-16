"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteShowButton({ id }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to remove this show from your watchlist?"
    );

    if (!confirmed) {
      return;
    }

    setDeleting(true);
    setError("");

    try {
      const response = await fetch(`/api/watchlist/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(
          data.error?.message || "Unable to delete show."
        );
      }

      router.push("/watchlist");
      router.refresh();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleDelete}
        disabled={deleting}
        style={{
          background: "none",
          border: "none",
          boxShadow: "none",
          padding: "0",
          color: "#c4b5fd",
          font: "inherit",
          cursor: "pointer"
        }}
      >
        {deleting ? "Deleting..." : "Delete Show"}
      </button>

      {error && <p>{error}</p>}
    </div>
  );
}