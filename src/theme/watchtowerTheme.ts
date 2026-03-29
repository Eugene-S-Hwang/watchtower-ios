/**
 * Mirrors watchtower-web/app/globals.css (:root and .dark) for visual parity.
 */
export type ColorScheme = 'light' | 'dark';

export const wtLight = {
  background: '#f5e6c8',
  foreground: '#3b2415',
  card: '#faf0dc',
  cardForeground: '#3b2415',
  primary: '#c0392b',
  primaryForeground: '#faf0dc',
  secondary: '#e8d5b0',
  muted: '#e8d5b0',
  mutedForeground: '#7a5c3a',
  border: '#8b6914',
  input: '#8b6914',
  ring: '#d4a853',
  destructive: '#c0392b',
  chart2: '#2e7d32',
  accent: '#d4a853',
} as const;

export const wtDark = {
  background: '#1a1a2e',
  foreground: '#e8d5b0',
  card: '#22223a',
  cardForeground: '#e8d5b0',
  primary: '#e74c3c',
  primaryForeground: '#1a1a2e',
  secondary: '#2a2a45',
  muted: '#2a2a45',
  mutedForeground: '#9a8a6a',
  border: '#6b5a2e',
  input: '#6b5a2e',
  ring: '#d4a853',
  destructive: '#e74c3c',
  chart2: '#4caf50',
  accent: '#d4a853',
} as const;

// export function palette(mode: ColorScheme) {
//   return mode === 'dark' ? wtDark : wtLight;
// }

export const radius = { sm: 4, md: 4, lg: 4, xl: 12 } as const;
