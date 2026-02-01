import { useState } from "react";
import { View, ScrollView, RefreshControl, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, Stack } from "expo-router";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { useWebsites } from "@/src/hooks/useWebsites";
import { useStats } from "@/src/hooks/useStats";
import { useLiveVisitors } from "@/src/hooks/useLiveVisitors";
import { DateRange } from "@/src/types/umami";
import { DateRangeSelector } from "@/src/components/ui/DateRangeSelector";
import { StatsOverview } from "@/src/components/Dashboard/StatsOverview";
import { MetricsTabs } from "@/src/components/Project/MetricsTabs";
import { LiveIndicator } from "@/src/components/Live/LiveIndicator";
import { queryClient } from "@/src/lib/query-client";

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isDark } = useThemeContext();
  const [dateRange, setDateRange] = useState<DateRange>("7d");
  const [refreshing, setRefreshing] = useState(false);

  const { data: websites } = useWebsites();
  const website = websites?.find((w) => w.id === id);

  const { data: stats, isLoading: statsLoading } = useStats(id!, dateRange);
  const { data: live } = useLiveVisitors(id!);

  const onRefresh = async () => {
    setRefreshing(true);
    await queryClient.invalidateQueries({ queryKey: ["stats", id] });
    await queryClient.invalidateQueries({ queryKey: ["metrics", id] });
    setRefreshing(false);
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: website?.name || "Project",
          headerStyle: {
            backgroundColor: isDark ? "#0a0a0a" : "#ffffff",
          },
          headerTintColor: isDark ? "#ffffff" : "#000000",
        }}
      />
      <SafeAreaView
        edges={["bottom"]}
        className={`flex-1 ${isDark ? "bg-black" : "bg-white"}`}
      >
        <ScrollView
          className="flex-1 px-4"
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {live && live.visitors > 0 && (
            <View
              className={`flex-row items-center justify-center p-3 rounded-xl mb-4 ${
                isDark ? "bg-green-500/10" : "bg-green-50"
              }`}
            >
              <LiveIndicator visitors={live.visitors} />
              <Text className="text-green-500 ml-2">visitors online now</Text>
            </View>
          )}

          <DateRangeSelector value={dateRange} onChange={setDateRange} />

          <StatsOverview stats={stats} isLoading={statsLoading} />

          <MetricsTabs websiteId={id!} dateRange={dateRange} />

          <View className="h-8" />
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
