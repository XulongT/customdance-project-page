"use client";

import { useSyncExternalStore } from "react";
import { darkPreference, themeStorageKey } from "./color-theme";

const themeEvent = "customdance:color-theme";

function subscribe(onChange: () => void) {
  const preference = window.matchMedia(darkPreference);
  preference.addEventListener("change", onChange);
  window.addEventListener(themeEvent, onChange);
  return () => {
    preference.removeEventListener("change", onChange);
    window.removeEventListener(themeEvent, onChange);
  };
}

function getDarkMode() {
  const theme = document.documentElement.dataset.colorTheme;
  return theme ? theme === "dark" : window.matchMedia(darkPreference).matches;
}

function toggleTheme() {
  const nextTheme = getDarkMode() ? "light" : "dark";
  const systemTheme = window.matchMedia(darkPreference).matches ? "dark" : "light";
  const dataset = document.documentElement.dataset;

  if (nextTheme === systemTheme) {
    delete dataset.colorTheme;
  } else {
    dataset.colorTheme = nextTheme;
  }

  try {
    if (dataset.colorTheme) {
      localStorage.setItem(themeStorageKey, nextTheme);
    } else {
      localStorage.removeItem(themeStorageKey);
    }
  } catch {
    // The current page can still switch themes when storage is unavailable.
  }

  window.dispatchEvent(new Event(themeEvent));
}

export function ThemeSwitch() {
  const isDark = useSyncExternalStore(subscribe, getDarkMode, () => false);

  return (
    <button
      type="button"
      className="theme-switch"
      role="switch"
      aria-label="Dark mode"
      aria-checked={isDark}
      onClick={toggleTheme}
    >
      <span className="theme-thumb" aria-hidden="true">
        <span className="theme-sun">☀︎</span>
        <span className="theme-moon">☾</span>
      </span>
    </button>
  );
}
