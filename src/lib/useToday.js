"use client";

import { useSyncExternalStore } from "react";

// Checked every minute, so a page left open moves on to the new day.
const everyMinute = (onChange) => {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
};
const readToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format();

// Today in the UK as "2027-01-31", or null while the page is being built ahead of time.
export function useToday() {
  return useSyncExternalStore(everyMinute, readToday, () => null);
}
