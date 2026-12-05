export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'scholaris_theme_v1';

/**
 * Resolves the active theme from stored preference (defaults to light).
 */
export function resolveInitialTheme(storedValue: string | null): ThemeMode {
  return storedValue === 'dark' ? 'dark' : 'light';
}

/**
 * Toggles between light and dark theme modes.
 */
export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}
