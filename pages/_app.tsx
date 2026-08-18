import React, { useEffect, useState, createContext, useContext } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { lightTheme, darkTheme } from '@/theme/theme';
import { getStorageData } from '@/lib/storage';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  themeMode: 'light',
  setThemeMode: () => {},
});

export const useAppTheme = () => useContext(ThemeContext);

export default function App({ Component, pageProps }: AppProps) {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Load theme preference from storage
    const storage = getStorageData();
    setThemeMode(storage.theme);
    setMounted(true);
  }, []);

  // Listen for storage changes (theme updates)
  useEffect(() => {
    if (!mounted) return;
    
    const handleStorageChange = () => {
      const storage = getStorageData();
      setThemeMode(storage.theme);
    };

    // Listen for custom storage events
    window.addEventListener('storage', handleStorageChange);
    
    // Custom event for same-window updates
    const handleCustomStorage = () => {
      const storage = getStorageData();
      setThemeMode(storage.theme);
    };
    
    window.addEventListener('themeChanged', handleCustomStorage as EventListener);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('themeChanged', handleCustomStorage as EventListener);
    };
  }, [mounted]);

  // Prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  const theme = themeMode === 'dark' ? darkTheme : lightTheme;

  // Security constraints:
  // - Material UI needs 'unsafe-inline' for injected styles
  // - Next.js needs 'unsafe-inline' in script-src for static hydration
  // - 'unsafe-eval' is conditionally added for dev only
  // - External API requires 'https:' in connect-src
  // - YouTube/audio requires 'https:' in frame-src/media-src
  const isDev = process.env.NODE_ENV !== 'production';
  const scriptSrc = isDev
    ? "'self' 'unsafe-inline' 'unsafe-eval'"
    : "'self' 'unsafe-inline'";

  const csp = `
    default-src 'self';
    script-src ${scriptSrc};
    style-src 'self' 'unsafe-inline';
    connect-src 'self' https:;
    frame-src https:;
    media-src https:;
    img-src 'self' data: https:;
    object-src 'none';
    base-uri 'self';
  `.replace(/\s{2,}/g, ' ').trim();

  return (
    <ThemeContext.Provider value={{ themeMode, setThemeMode }}>
      <Head>
        <meta httpEquiv="Content-Security-Policy" content={csp} />
      </Head>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
