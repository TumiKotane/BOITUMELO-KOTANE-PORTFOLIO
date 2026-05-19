"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through an array of text strings at the given interval.
 * Returns the currently active text string.
 * Uses modular arithmetic for wrapping.
 */
export function useTextCycler(texts: string[], intervalMs: number): string {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (texts.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [texts.length, intervalMs]);

  return texts[index % texts.length] ?? "";
}
