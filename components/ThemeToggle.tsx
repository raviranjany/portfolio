"use client";

import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // The theme still works for this tab when storage is blocked.
  }
}

export default function ThemeToggle() {
  return (
    <button type="button" onClick={toggleTheme} aria-label="Toggle light and dark mode"
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)]">
      <Sun size={18} className="theme-sun" />
      <Moon size={18} className="theme-moon" />
    </button>
  );
}
