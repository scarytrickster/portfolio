"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle light and dark theme"
      className="theme-toggle grid size-11 cursor-pointer place-items-center rounded-full border border-divider text-secondary transition-colors duration-200 hover:bg-surface hover:text-foreground motion-reduce:transition-none"
    >
      <Moon className="theme-moon" size={16} aria-hidden="true" />
      <Sun className="theme-sun" size={16} aria-hidden="true" />
    </button>
  );
}
