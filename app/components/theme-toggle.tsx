'use client';

import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      id="theme-toggle"
      aria-label="Toggle color theme"
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface dark:bg-dark-surface text-light-on-surface-subtle dark:text-dark-on-surface-subtle border border-light-outline dark:border-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue transition-colors duration-state-change ease-state-change"
    >
      <span id="theme-icon" className="material-symbols-outlined text-[18px]" aria-hidden="true">
        {isDark ? "light_mode" : "dark_mode"}
      </span>
    </button>
  );
}
