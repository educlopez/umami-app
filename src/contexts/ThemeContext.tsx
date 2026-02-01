import React, { createContext, useContext, ReactNode } from "react";
import { useTheme } from "@/src/hooks/useTheme";
import { ThemeMode } from "@/src/lib/storage";

interface ThemeContextType {
  themeMode: ThemeMode;
  setTheme: (mode: ThemeMode) => Promise<void>;
  isDark: boolean;
  isLoaded: boolean;
  colorScheme: "light" | "dark";
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useTheme();

  if (!theme.isLoaded) {
    return null;
  }

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeContext must be used within ThemeProvider");
  }
  return context;
}
