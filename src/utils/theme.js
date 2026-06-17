// src/utils/theme.js
// Handles applying, persisting and toggling the dark / light theme.
// Works together with the tiny inline script in each page's <head>
// (which prevents a "flash" of the wrong theme before this module loads).

import {
  THEME_STORAGE_KEY,
  THEMES,
  DEFAULT_THEME,
  THEME_ICONS,
} from "../constants/themeConstants.js";

const getSavedTheme = () =>
  localStorage.getItem(THEME_STORAGE_KEY) || DEFAULT_THEME;

const applyTheme = (theme) => {
  document.documentElement.classList.toggle("dark", theme === THEMES.DARK);

  const icon = document.getElementById("theme-icon");
  if (icon) icon.textContent = THEME_ICONS[theme];

  const label = document.getElementById("theme-label");
  if (label) label.textContent = theme === THEMES.DARK ? "Dark" : "Light";
};

export const initTheme = () => {
  applyTheme(getSavedTheme());
};

export const toggleTheme = () => {
  const current = getSavedTheme();
  const next = current === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
  localStorage.setItem(THEME_STORAGE_KEY, next);
  applyTheme(next);
};

// Expose toggleTheme globally so the navbar button (rendered as plain HTML
// by layout.js) can call it via onclick="toggleTheme()".
window.toggleTheme = toggleTheme;

// Sync the icon/label as soon as this module loads.
document.addEventListener("DOMContentLoaded", initTheme);
