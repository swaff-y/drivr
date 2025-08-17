import { Colors } from '@/constants/Colors';
import React, { createContext, ReactNode, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';

type ThemeMode = 'light' | 'dark' | 'auto';

interface ThemeContextType {
  mode: ThemeMode;
  colors: (typeof Colors.light | typeof Colors.dark) & typeof Colors.common;
  setMode: (mode: ThemeMode) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [mode, setMode] = useState<ThemeMode>('auto');
  const systemColorScheme = useColorScheme();

  // Determine if we should use dark theme
  const isDark =
    mode === 'auto' ? systemColorScheme === 'dark' : mode === 'dark';

  // Get the appropriate colors
  const themeColors = isDark ? Colors.light : Colors.dark;

  const colors = {
    ...themeColors, // Theme colors first
    ...Colors.common, // Common colors override
  };

  const value: ThemeContextType = {
    mode,
    colors,
    setMode,
    isDark,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
