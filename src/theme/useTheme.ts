import { useEffect, useState } from "react";

export type Theme = "light" | "dark";
const STORAGE_KEY = "ficha_theme";

function getInitialTheme(): Theme {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
    if (saved === "light" || saved === "dark") return saved;
    // respect system only if no saved preference, but dark is default fallback
    if (typeof window.matchMedia === "function") {
      const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
      if (prefersLight) return "light";
    }
  }
  return "dark"; // dark first as requested
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => getInitialTheme());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
    root.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
    // also set color-scheme for native controls
    root.style.colorScheme = theme;
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);
  const toggleTheme = () => setThemeState((prev) => (prev === "dark" ? "light" : "dark"));

  return { theme, setTheme, toggleTheme };
}
