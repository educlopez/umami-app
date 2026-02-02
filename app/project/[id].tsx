import { useState } from "react";
import { View, ScrollView, RefreshControl, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, Stack } from "expo-router";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { usePrivacy } from "@/src/contexts/PrivacyContext";
import { useWebsites } from "@/src/hooks/useWebsites";
import { useStats } from "@/src/hooks/useStats";
import { useLiveVisitors } from "@/src/hooks/useLiveVisitors";
import { usePageviews } from "@/src/hooks/useMetrics";
import { DateRange } from "@/src/types/umami";
import { DateRangeSelector } from "@/src/components/ui/DateRangeSelector";
import { StatsOverview } from "@/src/components/Dashboard/StatsOverview";
import { PageviewsChart } from "@/src/components/Charts/PageviewsChart";
import { MetricsTabs } from "@/src/components/Project/MetricsTabs";
import { Favicon } from "@/src/components/ui/Favicon";
import { PrivateValue } from "@/src/components/ui/PrivateValue";
import { queryClient } from "@/src/lib/query-client";

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { isDark } = useThemeContext();
  const { privacyMode } = usePrivacy();
  const [dateRange, setDateRange] = useState<DateRange>("7d");
  const [refreshing, setRefreshing] = useState(false);

  const { data: websites } = useWebsites();
  const website = websites?.find((w) => w.id === id);

  const { data: stats, isLoading: statsLoading } = useStats(id!, dateRange);
  const { data: pageviews, isLoading: pageviewsLoading } = usePageviews(id!, dateRange);
  const { data: live } = useLiveVisitors(id!);

  const onRefresh = async () => {
    setRefreshing(true);
    await queryClient.invalidateQueries({ queryKey: ["stats", id] });
    await queryClient.invalidateQueries({ queryKey: ["pageviews", id] });
    await queryClient.invalidateQueries({ queryKey: ["metrics", id] });
    setRefreshing(false);
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: privacyMode ? "••••••••" : website?.name || "Project",
          headerStyle: {
            backgroundColor: isDark ? "#0a0a0a" : "#ffffff",
          },
          headerTintColor: isDark ? "#ffffff" : "#000000",
        }}
      />
      <View className="flex-1 bg-background">
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 32 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {/* Website Header with Favicon */}
          {website && (
            <View className="flex-row items-center gap-3 mb-4">
              <Favicon domain={website.domain} size={48} />
              <View className="flex-1">
                {privacyMode ? (
                  <PrivateValue value={website.name} size="lg" />
                ) : (
                  <Text className="text-xl font-bold text-foreground">
                    {website.name}
                  </Text>
                )}
                {privacyMode ? (
                  <View className="mt-1">
                    <PrivateValue value={website.domain} size="md" />
                  </View>
                ) : (
                  <Text className="text-sm text-muted">
                    {website.domain}
                  </Text>
                )}
              </View>
              {live && live.visitors > 0 && !privacyMode && (
                <View className="flex-row items-center bg-success-soft px-3 py-1.5 rounded-full">
                  <View className="w-2 h-2 rounded-full bg-success mr-1.5" />
                  <Text className="text-success text-sm font-medium">
                    {live.visitors} online
                  </Text>
                </View>
              )}
            </View>
          )}

          <DateRangeSelector value={dateRange} onChange={setDateRange} />

          <StatsOverview stats={stats} isLoading={statsLoading} />

          <PageviewsChart
            data={pageviews}
            isLoading={pageviewsLoading}
            dateRange={dateRange}
          />

          <MetricsTabs websiteId={id!} dateRange={dateRange} />
        </ScrollView>
      </View>
    </>
  );
}
