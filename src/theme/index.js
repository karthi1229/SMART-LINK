// Theme system: palettes, context, and hook
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance } from 'react-native';

const lightPalette = {
  mode: 'light',
  colors: {
    background: '#20243b',
    surface: '#20243b',
    primary: '#FF6B35',
    primaryDark: '#E85F2F',
    secondary: '#4CD4CB',
    text: '#FFFFFF',
    textSecondary: '#BFC6D0',
    border: '#2A2F4A',
    cardShadow: 'rgba(0, 0, 0, 0.45)'
  },
  gradients: {
    background: ['#ecd3c1', '#d0dfe1'],
    header: ['#ecd3c1', '#d0dfe1'],
    card: ['#20243b', '#20243b'],
  },
  radius: 20,
  spacing: 16,
};

const darkPalette = {
  mode: 'dark',
  colors: {
    background: '#20243b',
    surface: '#20243b',
    primary: '#FF6B35',
    primaryDark: '#E85F2F',
    secondary: '#4CD4CB',
    text: '#FFFFFF',
    textSecondary: '#BFC6D0',
    border: '#2A2F4A',
    cardShadow: 'rgba(0, 0, 0, 0.55)'
  },
  gradients: {
    background: ['#ecd3c1', '#d0dfe1'],
    header: ['#ecd3c1', '#d0dfe1'],
    card: ['#20243b', '#20243b'],
  },
  radius: 20,
  spacing: 16,
};

const ThemeContext = createContext({ theme: darkPalette, setMode: () => {} });

export function ThemeProvider({ children }) {
  const systemScheme = Appearance.getColorScheme();
  const [mode, setMode] = useState(systemScheme || 'dark');

  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      setMode(prev => prev || colorScheme || 'dark');
    });
    return () => sub.remove();
  }, []);

  const theme = useMemo(() => (mode === 'light' ? lightPalette : darkPalette), [mode]);

  const value = useMemo(() => ({ theme, setMode }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export const palettes = { light: lightPalette, dark: darkPalette };


