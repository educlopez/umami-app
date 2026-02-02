import { useState } from "react";
import { View, Text, Pressable, ScrollView, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useThemeContext } from "@/src/contexts/ThemeContext";
import { usePrivacy } from "@/src/contexts/PrivacyContext";
import { useMetrics } from "@/src/hooks/useMetrics";
import { DateRange, MetricType } from "@/src/types/umami";
import { Skeleton } from "@/src/components/ui/Skeleton";
import { PrivateValue } from "@/src/components/ui/PrivateValue";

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

// Convert country code to flag emoji
function countryCodeToFlag(countryCode: string): string {
  if (!countryCode || countryCode.length !== 2) return "🌍";
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

// Get domain from referrer URL
function getDomainFromUrl(url: string): string {
  if (!url || url === "(none)") return "";
  try {
    // Handle URLs that might not have protocol
    const urlWithProtocol = url.startsWith("http") ? url : `https://${url}`;
    const domain = new URL(urlWithProtocol).hostname;
    return domain.replace("www.", "");
  } catch {
    return url.replace("www.", "");
  }
}

// Device icons mapping
const deviceIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  desktop: "desktop-outline",
  laptop: "laptop-outline",
  mobile: "phone-portrait-outline",
  tablet: "tablet-portrait-outline",
  default: "hardware-chip-outline",
};

// Browser icons mapping
const browserIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  chrome: "logo-chrome",
  safari: "compass-outline",
  firefox: "logo-firefox",
  edge: "logo-edge",
  opera: "globe-outline",
  samsung: "phone-portrait-outline",
  brave: "shield-outline",
  default: "globe-outline",
};

// Format display label for metrics
function formatMetricLabel(type: MetricType, value: string): string {
  if (!value || value === "(none)") return "(none)";

  switch (type) {
    case "url":
      // Show just the path for URLs
      return value;
    case "referrer":
      // Show domain for referrers
      return getDomainFromUrl(value) || value;
    case "country":
      // Country names are usually already readable
      return value;
    case "device":
      // Capitalize device type
      return value.charAt(0).toUpperCase() + value.slice(1);
    case "browser":
      // Capitalize browser name
      return value.charAt(0).toUpperCase() + value.slice(1);
    default:
      return value;
  }
}

// Component to render the appropriate icon for each metric type
function MetricIcon({
  type,
  value,
  isDark
}: {
  type: MetricType;
  value: string;
  isDark: boolean;
}) {
  const iconColor = isDark ? "#a1a1aa" : "#71717a";
  const containerBg = isDark ? "#27272a" : "#f4f4f5";

  switch (type) {
    case "country":
      return (
        <Text style={{ fontSize: 18 }}>
          {countryCodeToFlag(value)}
        </Text>
      );

    case "referrer": {
      const domain = getDomainFromUrl(value);
      if (!domain || value === "(none)") {
        return (
          <View
            style={{
              width: 20,
              height: 20,
              borderRadius: 4,
              backgroundColor: containerBg,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="link-outline" size={14} color={iconColor} />
          </View>
        );
      }
      return (
        <View
          style={{
            width: 20,
            height: 20,
            borderRadius: 4,
            backgroundColor: containerBg,
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <Image
            source={{ uri: `https://icons.duckduckgo.com/ip3/${domain}.ico` }}
            style={{ width: 16, height: 16 }}
            resizeMode="contain"
          />
        </View>
      );
    }

    case "device": {
      const deviceKey = value?.toLowerCase() || "default";
      const iconName = deviceIcons[deviceKey] || deviceIcons.default;
      return (
        <Ionicons name={iconName} size={18} color={iconColor} />
      );
    }

    case "browser": {
      const browserKey = value?.toLowerCase() || "default";
      const iconName = browserIcons[browserKey] || browserIcons.default;
      return (
        <Ionicons name={iconName} size={18} color={iconColor} />
      );
    }

    case "url":
      return (
        <Ionicons name="document-outline" size={18} color={iconColor} />
      );

    default:
      return null;
  }
}

export function MetricsTabs({ websiteId, dateRange }: MetricsTabsProps) {
  const { isDark } = useThemeContext();
  const { privacyMode } = usePrivacy();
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
              className={`flex-row items-center justify-between py-2 ${
                index < (metrics?.length || 0) - 1
                  ? isDark
                    ? "border-b border-zinc-800"
                    : "border-b border-zinc-200"
                  : ""
              }`}
            >
              <View className="flex-row items-center flex-1 gap-2">
                <MetricIcon type={activeTab} value={item.x} isDark={isDark} />
                {privacyMode ? (
                  <PrivateValue value={item.x} size="sm" />
                ) : (
                  <Text
                    className={`flex-1 ${isDark ? "text-zinc-300" : "text-zinc-700"}`}
                    numberOfLines={1}
                  >
                    {formatMetricLabel(activeTab, item.x)}
                  </Text>
                )}
              </View>
              {privacyMode ? (
                <View className="ml-4">
                  <PrivateValue value={item.y} size="sm" variant="bars" />
                </View>
              ) : (
                <Text
                  className={`ml-4 font-medium ${isDark ? "text-white" : "text-black"}`}
                >
                  {item.y.toLocaleString()}
                </Text>
              )}
            </View>
          ))
        )}
      </View>
    </View>
  );
}
