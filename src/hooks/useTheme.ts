import { useColorScheme } from "react-native";
import { useState, useEffect, useCallback } from "react";
import { storage, ThemeMode } from "@/src/lib/storage";

export function useTheme() {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    storage.getTheme().then((mode) => {
      setThemeMode(mode);
      setIsLoaded(true);
    });
  }, []);

  const setTheme = useCallback(async (mode: ThemeMode) => {
    setThemeMode(mode);
    await storage.setTheme(mode);
  }, []);

  const resolvedTheme: "light" | "dark" =
    themeMode === "system"
      ? systemScheme === "dark"
        ? "dark"
        : "light"
      : themeMode;
  const isDark = resolvedTheme === "dark";

  return {
    themeMode,
    setTheme,
    isDark,
    isLoaded,
    colorScheme: resolvedTheme,
  };
}
