import { useEffect } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { HeroUINativeProvider, Spinner } from "heroui-native";
import { queryClient } from "@/src/lib/query-client";
import { ThemeProvider, useThemeContext } from "@/src/contexts/ThemeContext";
import { AuthProvider, useAuth } from "@/src/contexts/AuthContext";
import { PrivacyProvider } from "@/src/contexts/PrivacyContext";
import { View } from "react-native";
import "../global.css";

function RootLayoutNav() {
  const { isAuthenticated, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const { isDark } = useThemeContext();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === "onboarding";

    if (!isAuthenticated && !inAuthGroup) {
      router.replace("/onboarding");
    } else if (isAuthenticated && inAuthGroup) {
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, isLoading, segments]);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Spinner size="lg" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="project/[id]"
          options={{
            headerShown: true,
            headerTitle: "Project Details",
            headerBackTitle: "Back",
          }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <HeroUINativeProvider>
          <AuthProvider>
            <ThemeProvider>
              <PrivacyProvider>
                <RootLayoutNav />
              </PrivacyProvider>
            </ThemeProvider>
          </AuthProvider>
        </HeroUINativeProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
