import { useState } from "react";
import { View, ScrollView, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { useWebsites } from "@/src/hooks/useWebsites";
import { useAggregatedStats } from "@/src/hooks/useStats";
import { useMetrics } from "@/src/hooks/useMetrics";
import { DateRange } from "@/src/types/umami";
import { DateRangeSelector } from "@/src/components/ui/DateRangeSelector";
import { StatsOverview } from "@/src/components/Dashboard/StatsOverview";
import { TopPages } from "@/src/components/Dashboard/TopPages";

export default function DashboardScreen() {
  const { isDark } = useThemeContext();
  const [dateRange, setDateRange] = useState<DateRange>("7d");

  const { data: websites, isLoading: websitesLoading, refetch } = useWebsites();
  const websiteIds = websites?.map((w) => w.id) || [];

  const { data: stats, isLoading: statsLoading } = useAggregatedStats(
    websiteIds,
    dateRange
  );

  const { data: topPages, isLoading: pagesLoading } = useMetrics(
    websiteIds[0] || "",
    "url",
    dateRange,
    5
  );

  const { data: topCountries, isLoading: countriesLoading } = useMetrics(
    websiteIds[0] || "",
    "country",
    dateRange,
    5
  );

  const isLoading = websitesLoading || statsLoading;
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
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
        <DateRangeSelector value={dateRange} onChange={setDateRange} />

        <StatsOverview stats={stats} isLoading={isLoading} />

        <TopPages pages={topPages} isLoading={pagesLoading} title="Top Pages" />

        <TopPages
          pages={topCountries}
          isLoading={countriesLoading}
          title="Top Countries"
        />

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
