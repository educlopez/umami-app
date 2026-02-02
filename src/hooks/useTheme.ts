import { Appearance } from "react-native";
import { useState, useEffect, useCallback, useRef } from "react";
import { Uniwind } from "uniwind";
import { storage, ThemeMode } from "@/src/lib/storage";

export function useTheme() {
  // Store the ACTUAL system preference, captured at app start
  // This won't change when WE change the app theme
  const initialSystemScheme = useRef<"light" | "dark">(
    Appearance.getColorScheme() === "dark" ? "dark" : "light"
  );

  const [systemScheme, setSystemScheme] = useState<"light" | "dark">(
    initialSystemScheme.current
  );
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [isLoaded, setIsLoaded] = useState(false);

  // Track if we're in the middle of changing the theme ourselves
  const isChangingTheme = useRef(false);

  // Listen for ACTUAL system theme changes (only when mode is "system")
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      // Ignore changes we caused ourselves
      if (isChangingTheme.current) {
        console.log("[Theme] Ignoring appearance change (we caused it)");
        return;
      }

      // Only care about system changes when we're in "system" mode
      if (themeMode === "system") {
        const newScheme = colorScheme === "dark" ? "dark" : "light";
        console.log("[Theme] Real system change detected:", newScheme);
        setSystemScheme(newScheme);
        initialSystemScheme.current = newScheme;
      }
    });

    return () => subscription.remove();
  }, [themeMode]);

  // Compute resolved theme
  const resolvedTheme: "light" | "dark" =
    themeMode === "system" ? systemScheme : themeMode;

  // Sync with Uniwind whenever the resolved theme changes
  useEffect(() => {
    if (isLoaded) {
      console.log("[Theme] Setting Uniwind theme to:", resolvedTheme);
      isChangingTheme.current = true;
      Uniwind.setTheme(resolvedTheme);
      // Reset the flag after a short delay
      setTimeout(() => {
        isChangingTheme.current = false;
      }, 100);
    }
  }, [resolvedTheme, isLoaded]);

  // Load saved theme on mount
  useEffect(() => {
    const init = async () => {
      const mode = await storage.getTheme();
      console.log("[Theme] Init - saved mode:", mode, ", initial system:", initialSystemScheme.current);
      setThemeMode(mode);

      // Apply initial theme
      const initial = mode === "system" ? initialSystemScheme.current : mode;
      console.log("[Theme] Init - applying:", initial);
      isChangingTheme.current = true;
      Uniwind.setTheme(initial);
      setTimeout(() => {
        isChangingTheme.current = false;
      }, 100);
      setIsLoaded(true);
    };
    init();
  }, []);

  const setTheme = useCallback(async (mode: ThemeMode) => {
    console.log("[Theme] User selected:", mode);
    setThemeMode(mode);
    await storage.setTheme(mode);

    // When switching to "system", use the ORIGINAL system preference
    const newResolved = mode === "system" ? initialSystemScheme.current : mode;
    console.log("[Theme] Applying:", newResolved, "(initial system was:", initialSystemScheme.current, ")");

    isChangingTheme.current = true;
    Uniwind.setTheme(newResolved);

    // Also reset systemScheme to the initial value when switching to system
    if (mode === "system") {
      setSystemScheme(initialSystemScheme.current);
    }

    setTimeout(() => {
      isChangingTheme.current = false;
    }, 100);
  }, []);

  const isDark = resolvedTheme === "dark";

  return {
    themeMode,
    setTheme,
    isDark,
    isLoaded,
    colorScheme: resolvedTheme,
  };
}
