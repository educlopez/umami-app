import { View, ScrollView, RefreshControl, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { useWebsites } from "@/src/hooks/useWebsites";
import { useAllLiveVisitors } from "@/src/hooks/useLiveVisitors";
import { Card } from "@/src/components/ui/Card";
import { LiveIndicator } from "@/src/components/Live/LiveIndicator";
import { useState } from "react";

export default function LiveScreen() {
  const { isDark } = useThemeContext();
  const { data: websites, refetch } = useWebsites();
  const websiteIds = websites?.map((w) => w.id) || [];
  const { data: liveData } = useAllLiveVisitors(websiteIds);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const totalOnline = liveData?.reduce((sum, site) => sum + site.visitors, 0) || 0;

  const getWebsiteName = (id: string) =>
    websites?.find((w) => w.id === id)?.name || id;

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
        <Card className="mb-4">
          <Text
            className={`text-sm ${isDark ? "text-zinc-400" : "text-zinc-600"}`}
          >
            Total Online
          </Text>
          <View className="flex-row items-center mt-1">
            <LiveIndicator visitors={totalOnline} />
            <Text
              className={`ml-2 text-lg ${isDark ? "text-zinc-400" : "text-zinc-600"}`}
            >
              visitors
            </Text>
          </View>
        </Card>

        <Text
          className={`text-lg font-semibold mb-3 ${isDark ? "text-white" : "text-black"}`}
        >
          By Website
        </Text>

        {liveData?.map((site) => (
          <Card key={site.id} className="mb-3">
            <View className="flex-row justify-between items-center">
              <Text
                className={`text-base font-medium ${isDark ? "text-white" : "text-black"}`}
              >
                {getWebsiteName(site.id)}
              </Text>
              <LiveIndicator visitors={site.visitors} />
            </View>
          </Card>
        ))}

        <Text
          className={`text-xs text-center mt-4 ${isDark ? "text-zinc-600" : "text-zinc-400"}`}
        >
          Updates every 5 seconds
        </Text>

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
