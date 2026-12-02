import { createContext } from "react";
import type { ThemeColor, ThemeMode } from "../types/jewellery";

export interface ThemeContextValue {
  theme: ThemeMode;
  themeColor: ThemeColor;
  setTheme: (mode: ThemeMode) => void;
  setThemeColor: (color: ThemeColor) => void;
  toggleTheme: () => void;
  cycleThemeColor: () => void;
}

export const THEME_COLOR_ORDER: ThemeColor[] = ["pink", "purple", "blue"];

export const THEME_COLOR_META: Record<
  ThemeColor,
  { label: string; subtitle: string; swatch: string; ring: string }
> = {
  pink: {
    label: "Pink",
    subtitle: "Rose Quartz",
    swatch: "#ec4899",
    ring: "#db2777",
  },
  purple: {
    label: "Purple",
    subtitle: "Royal Amethyst",
    swatch: "#a855f7",
    ring: "#7c3aed",
  },
  blue: {
    label: "Blue",
    subtitle: "Celestial Sapphire",
    swatch: "#3b82f6",
    ring: "#2563eb",
  },
};

export const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  themeColor: "pink",
  setTheme: () => {},
  setThemeColor: () => {},
  toggleTheme: () => {},
  cycleThemeColor: () => {},
});
