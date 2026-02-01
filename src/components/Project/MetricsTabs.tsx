import { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { useMetrics } from "@/src/hooks/useMetrics";
import { DateRange, MetricType } from "@/src/types/umami";
import { Skeleton } from "@/src/components/ui/Skeleton";

interface MetricsTabsProps {
  websiteId: string;
  dateRange: DateRange;
}

const tabs: { key: MetricType; label: string }[] = [
  { key: "url", label: "Pages" },
  { key: "referrer", label: "Referrers" },
  { key: "country", label: "Countries" },
  { key: "device", label: "Devices" },
  { key: "browser", label: "Browsers" },
];

export function MetricsTabs({ websiteId, dateRange }: MetricsTabsProps) {
  const { isDark } = useThemeContext();
  const [activeTab, setActiveTab] = useState<MetricType>("url");

  const { data: metrics, isLoading } = useMetrics(
    websiteId,
    activeTab,
    dateRange,
    10
  );

  return (
    <View className="mt-4">
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View className="flex-row gap-2 mb-4">
          {tabs.map((tab) => (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-full ${
                activeTab === tab.key
                  ? "bg-indigo-500"
                  : isDark
                    ? "bg-zinc-800"
                    : "bg-zinc-200"
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  activeTab === tab.key
                    ? "text-white"
                    : isDark
                      ? "text-zinc-300"
                      : "text-zinc-700"
                }`}
              >
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <View className={`rounded-xl p-4 ${isDark ? "bg-zinc-900" : "bg-zinc-100"}`}>
        {isLoading ? (
          [...Array(5)].map((_, i) => (
            <View key={i} className="flex-row justify-between py-2">
              <Skeleton width="60%" height={16} />
              <Skeleton width={50} height={16} />
            </View>
          ))
        ) : metrics?.length === 0 ? (
          <Text className={`text-center ${isDark ? "text-zinc-500" : "text-zinc-500"}`}>
            No data for this period
          </Text>
        ) : (
          metrics?.map((item, index) => (
            <View
              key={index}
              className={`flex-row justify-between py-2 ${
                index < (metrics?.length || 0) - 1
                  ? isDark
                    ? "border-b border-zinc-800"
                    : "border-b border-zinc-200"
                  : ""
              }`}
            >
              <Text
                className={`flex-1 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}
                numberOfLines={1}
              >
                {item.x || "(none)"}
              </Text>
              <Text
                className={`ml-4 font-medium ${isDark ? "text-white" : "text-black"}`}
              >
                {item.y.toLocaleString()}
              </Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
}
