import { Tabs } from "expo-router";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { SymbolView } from "expo-symbols";

type SFSymbolName = "chart.bar.fill" | "globe" | "person.2.fill" | "gearshape.fill";

function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  const { isDark } = useThemeContext();

  const icons: Record<string, SFSymbolName> = {
    index: "chart.bar.fill",
    projects: "globe",
    live: "person.2.fill",
    settings: "gearshape.fill",
  };

  const tintColor = focused ? "#6366f1" : (isDark ? "#71717a" : "#a1a1aa");

  return (
    <SymbolView
      name={icons[name]}
      style={{ width: 24, height: 24 }}
      tintColor={tintColor}
    />
  );
}

export default function TabLayout() {
  const { isDark } = useThemeContext();

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: "#6366f1",
        tabBarInactiveTintColor: isDark ? "#71717a" : "#a1a1aa",
        tabBarStyle: {
          backgroundColor: isDark ? "#0a0a0a" : "#ffffff",
          borderTopColor: isDark ? "#27272a" : "#e4e4e7",
        },
        headerStyle: {
          backgroundColor: isDark ? "#0a0a0a" : "#ffffff",
        },
        headerTintColor: isDark ? "#ffffff" : "#000000",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ focused }) => (
            <TabIcon name="index" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="projects"
        options={{
          title: "Projects",
          tabBarIcon: ({ focused }) => (
            <TabIcon name="projects" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="live"
        options={{
          title: "Live",
          tabBarIcon: ({ focused }) => (
            <TabIcon name="live" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ focused }) => (
            <TabIcon name="settings" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
