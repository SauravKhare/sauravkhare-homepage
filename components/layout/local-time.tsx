"use client";

import { useCallback, useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void) {
  const id = setInterval(onStoreChange, 30_000);
  return () => clearInterval(id);
}

function getServerSnapshot() {
  return "--:--";
}

function formatTime(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

export function LocalTime({
  timeZone,
  label,
}: {
  timeZone: string;
  label: string;
}) {
  const getSnapshot = useCallback(() => formatTime(timeZone), [timeZone]);
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <span className="tabular-nums">
      {time} {label}
    </span>
  );
}
