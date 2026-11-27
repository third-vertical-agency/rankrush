import { useEffect, useState } from "react";

/** Current time as a Date, refreshed every `intervalMs` so "time ago" labels and day buckets stay current. */
export default function useNow(intervalMs = 60_000) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
