export const themeStorageKey = "customdance.color-theme";
export const darkPreference = "(prefers-color-scheme: dark)";

export const initializeColorTheme = `
try {
  const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.colorTheme = theme;
  }
} catch {}
`;
