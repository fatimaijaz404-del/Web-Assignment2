// src/constants/themeConstants.js
// Shared constants for the dark / light theme toggle feature.

export const THEME_STORAGE_KEY = "pinknest-theme";

export const THEMES = {
  LIGHT: "light",
  DARK: "dark",
};

export const DEFAULT_THEME = THEMES.LIGHT;

export const THEME_ICONS = {
  [THEMES.LIGHT]: "🌙", // shown when site is LIGHT -> click to go dark
  [THEMES.DARK]: "☀️", // shown when site is DARK -> click to go light
};
