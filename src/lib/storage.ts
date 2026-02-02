import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "umami_api_token";
const THEME_KEY = "app_theme";
const PRIVACY_KEY = "privacy_mode";

export type ThemeMode = "light" | "dark" | "system";

export const storage = {
  async getToken(): Promise<string | null> {
    return SecureStore.getItemAsync(TOKEN_KEY);
  },

  async setToken(token: string): Promise<void> {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  },

  async removeToken(): Promise<void> {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  },

  async getTheme(): Promise<ThemeMode> {
    const theme = await AsyncStorage.getItem(THEME_KEY);
    return (theme as ThemeMode) || "system";
  },

  async setTheme(theme: ThemeMode): Promise<void> {
    await AsyncStorage.setItem(THEME_KEY, theme);
  },

  async getPrivacyMode(): Promise<boolean> {
    const value = await AsyncStorage.getItem(PRIVACY_KEY);
    return value === "true";
  },

  async setPrivacyMode(enabled: boolean): Promise<void> {
    await AsyncStorage.setItem(PRIVACY_KEY, enabled ? "true" : "false");
  },
};
