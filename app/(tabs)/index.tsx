import { useState } from "react";
import { View, ScrollView, RefreshControl, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SymbolView } from "expo-symbols";
import { useWebsites } from "@/src/hooks/useWebsites";
import { DateRange } from "@/src/types/umami";
import { DateRangeSelector } from "@/src/components/ui/DateRangeSelector";
import { WebsiteWidget, WebsiteWidgetSkeleton } from "@/src/components/Dashboard/WebsiteWidget";

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const [dateRange, setDateRange] = useState<DateRange>("7d");
  const { data: websites, isLoading, refetch } = useWebsites();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 100 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <DateRangeSelector value={dateRange} onChange={setDateRange} />

        {isLoading ? (
          <>
            <WebsiteWidgetSkeleton />
            <WebsiteWidgetSkeleton />
            <WebsiteWidgetSkeleton />
          </>
        ) : websites?.length === 0 ? (
          <View className="items-center justify-center py-20">
            <SymbolView
              name="globe"
              style={{ width: 48, height: 48, marginBottom: 16 }}
              tintColor="#a1a1aa"
            />
            <Text className="text-lg text-muted">
              No websites found
            </Text>
            <Text className="text-sm mt-1 text-muted">
              Add a site in Umami Cloud first
            </Text>
          </View>
        ) : (
          websites?.map((website) => (
            <WebsiteWidget
              key={website.id}
              website={website}
              dateRange={dateRange}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}
