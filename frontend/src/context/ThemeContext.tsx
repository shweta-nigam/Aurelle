import { useEffect, useState, type ReactNode } from "react";
import type { ThemeColor, ThemeMode } from "../types/jewellery";
import { THEME_COLOR_ORDER, ThemeContext } from "./themeStore";

const THEME_STORAGE_KEY = "aurelle-theme-mode";
const COLOR_STORAGE_KEY = "aurelle-theme-color";

function readInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage errors
  }
  return "light";
}

function readInitialColor(): ThemeColor {
  try {
    const saved = localStorage.getItem(COLOR_STORAGE_KEY);
    if (saved === "pink" || saved === "purple" || saved === "blue") return saved;
  } catch {
    // ignore storage errors
  }
  return "pink";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);
  const [themeColor, setThemeColorState] = useState<ThemeColor>(readInitialColor);

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // ignore storage errors
    }
  };

  const setThemeColor = (color: ThemeColor) => {
    setThemeColorState(color);
    try {
      localStorage.setItem(COLOR_STORAGE_KEY, color);
    } catch {
      // ignore storage errors
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const cycleThemeColor = () => {
    const currentIndex = THEME_COLOR_ORDER.indexOf(themeColor);
    const nextColor = THEME_COLOR_ORDER[(currentIndex + 1) % THEME_COLOR_ORDER.length];
    setThemeColor(nextColor);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-color", themeColor);
  }, [theme, themeColor]);

  return (
    <ThemeContext.Provider
      value={{ theme, themeColor, setTheme, setThemeColor, toggleTheme, cycleThemeColor }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
