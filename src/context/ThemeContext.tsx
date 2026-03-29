import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { type ColorScheme } from '../theme/watchtowerTheme';

type Ctx = {
  scheme: ColorScheme;
  toggle: () => void;
};

const ThemeCtx = createContext<Ctx | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [scheme, setScheme] = useState<ColorScheme>('light');
  const toggle = useCallback(() => setScheme((s) => (s === 'light' ? 'dark' : 'light')), []);
  // const c = useMemo(() => palette(scheme), [scheme]);
  const value = useMemo(() => ({ scheme, toggle}), [scheme, toggle]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export function useWtTheme() {
  const v = useContext(ThemeCtx);
  if (!v) throw new Error('useWtTheme needs ThemeProvider');
  return v;
}
