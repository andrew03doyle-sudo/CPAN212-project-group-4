"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkUser() {
      try {
        const response = await fetch("/api/auth/me", {
          credentials: "include",
          cache: "no-store"
        });

        if (response.status === 401) {
          router.replace(
            `/login?next=${encodeURIComponent(pathname)}`
          );
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to check account");
        }

        setAuthorized(true);
      } catch {
        setError("Unable to check your sign-in status.");
      }
    }

    checkUser();
  }, [pathname, router]);

  if (error) {
    return (
      <main>
        <p className="notice error" role="alert">{error}</p>
      </main>
    );
  }

  if (!authorized) {
    return (
      <main>
        <div className="loading-panel" role="status" aria-live="polite">
          <span className="spinner" aria-hidden="true" />
          <p>Checking your account...</p>
        </div>
      </main>
    );
  }

  return children;
}
