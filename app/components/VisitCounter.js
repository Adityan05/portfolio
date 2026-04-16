"use client";

import { useEffect, useState } from "react";

export default function VisitCounter({ className = "" }) {
  const [visits, setVisits] = useState(null);

  useEffect(() => {
    let active = true;

    fetch("/api/visits", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load counts");
        }
        return response.json();
      })
      .then((data) => {
        if (!active || !data?.ok) {
          return;
        }
        setVisits(data.visits);
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  return (
    <p
      className={`font-headline text-base font-semibold tracking-[0.06em] text-[#d4d4d4] ${className}`}
      aria-label="Portfolio visits"
    >
      {visits === null ? "Visits: ..." : `Visits: ${visits}`}
    </p>
  );
}
