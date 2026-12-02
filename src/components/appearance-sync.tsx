"use client";

import { useLayoutEffect } from "react";
import { applyAccent, readAccentChoice, THEME_STORAGE_KEY } from "@/lib/accent";

/**
 * Re-applies the saved theme and accent after hydration. The inline script in
 * the root layout handles first paint; this covers development remounts that
 * reset <html> attributes and refreshes cached accent variables.
 */
export function AppearanceSync() {
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      const dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    } catch {}
    applyAccent(readAccentChoice(), true);
  }, []);
  return null;
}
