/**
 * Contexto global para el manejo del modo oscuro
 */
import React, { createContext, useContext, ReactNode } from 'react';
import { useThemeMode } from '@/hooks/theme/useThemeMode';
import { Colors } from '@/constants/theme';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  isDarkMode: boolean;
  theme: ThemeMode;
  colors: typeof Colors.light;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { isDarkMode, theme, toggleTheme, setTheme, isLoading } = useThemeMode();
  const colors = isDarkMode ? Colors.dark : Colors.light;

  const value: ThemeContextType = {
    isDarkMode,
    theme: theme as ThemeMode,
    colors,
    toggleTheme,
    setTheme,
    isLoading,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de ThemeProvider');
  }
  return context;
}
