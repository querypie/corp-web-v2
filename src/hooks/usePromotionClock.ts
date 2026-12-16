"use client";

import { useEffect, useState } from "react";
import { getEventEndTime } from "@/features/content/eventPromotion";

/** Fail closed during hydration and expire even when a cached page stays open. */
export default function usePromotionClock(deadlines: Array<string | undefined>) {
  const [now, setNow] = useState<number | null>(null);
  const key = deadlines.join("|");
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      const current = Date.now();
      setNow(current);
      clearTimeout(timer);
      const next = key.split("|").map(getEventEndTime).filter((time): time is number => time !== null && time > current).sort((a, b) => a - b)[0];
      if (next !== undefined) timer = setTimeout(refresh, Math.min(next - current + 1, 2_147_000_000));
    };
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [key]);
  return now;
}
