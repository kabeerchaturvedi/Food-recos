"use client";

import { Icon } from "@/components/icon";
import { THEME_KEY } from "@/lib/theme";

/** Follows the device until the visitor picks a theme. */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const isDark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = isDark ? "light" : "dark";
    try {
      localStorage.setItem(THEME_KEY, root.dataset.theme);
    } catch {
      // Storage is blocked, so the choice lasts until the page closes.
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark"
      className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-emerald-line hover:border-white"
    >
      <Icon name="contrast" />
    </button>
  );
}
