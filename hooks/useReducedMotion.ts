"use client";

import { useReducedMotion as useFramerReducedMotion } from "framer-motion";

/**
 * Wraps Framer Motion's useReducedMotion with a safe fallback.
 * Defaults to true (no animation) if the media query API is unavailable.
 */
export function useReducedMotion(): boolean {
  try {
    const prefersReduced = useFramerReducedMotion();
    // Framer Motion returns boolean | null; treat null as true (safe fallback)
    return prefersReduced ?? true;
  } catch {
    // If Framer Motion fails or media query API is unavailable, default to true
    return true;
  }
}
