"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function AuthHeader() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUser() {
      try {
        const response = await fetch("/api/auth/me", {
          credentials: "include",
          cache: "no-store"
        });

        if (response.ok) {
          setUser(await response.json());
        } else {
          setUser(null);
        }
      } catch {
        setError("Unable to check sign-in status.");
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  async function handleLogout() {
    setError("");

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include"
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error?.message || "Unable to log out.");
        return;
      }

      window.location.href = "/login";
    } catch {
      setError("Unable to connect to the server.");
    }
  }

  return (
    <header>
      <h1>WatchList</h1>

      <nav aria-label="Primary navigation">
        <Link href="/">Home</Link>
        <Link href="/watchlist">My Watchlist</Link>
        <Link href="/watchlist/new">Add Show</Link>

        {loading ? (
          <span role="status">Checking account...</span>
        ) : user ? (
          <>
            <span>Signed in as {user.email}</span>
            {" "}
            <button type="button" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Log in</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </nav>

      {error && <p className="notice error" role="alert">{error}</p>}
    </header>
  );
}
