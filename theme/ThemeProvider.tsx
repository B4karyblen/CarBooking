import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { COLORS } from '@/constants/theme';

type ThemeContextType = {
  isDark: boolean;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    card: string;
    text: string;
    textSecondary: string;
    border: string;
    gradientStart: string;
    gradientEnd: string;
  };
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemColorScheme === 'dark');

  useEffect(() => {
    setIsDark(systemColorScheme === 'dark');
  }, [systemColorScheme]);

  const theme = {
    isDark,
    colors: {
      primary: COLORS.primary,
      secondary: COLORS.secondary,
      background: isDark ? COLORS.darkBackground : COLORS.background,
      card: isDark ? COLORS.darkCard : COLORS.card,
      text: isDark ? COLORS.darkText : COLORS.text,
      textSecondary: isDark ? COLORS.darkTextSecondary : COLORS.textSecondary,
      border: isDark ? COLORS.darkBorder : COLORS.border,
      gradientStart: COLORS.gradientStart,
      gradientEnd: COLORS.gradientEnd,
    },
    toggleTheme: () => setIsDark(!isDark),
  };

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
