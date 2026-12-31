import { useEffect } from "react";
import type { ThemeMode } from "./types";

export function useExtTheme(theme: ThemeMode = "system") {
  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", theme === "system" ? "light dark" : theme);
    try {
      if (theme === "system") localStorage.removeItem("essora-ext-color-scheme");
      else localStorage.setItem("essora-ext-color-scheme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);
}
