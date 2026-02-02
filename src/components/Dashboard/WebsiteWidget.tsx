import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Card, Skeleton } from "heroui-native";
import { Website } from "@/src/types/umami";
import { useStats } from "@/src/hooks/useStats";
import { useLiveVisitors } from "@/src/hooks/useLiveVisitors";
import { usePrivacy } from "@/src/contexts/PrivacyContext";
import { DateRange } from "@/src/types/umami";
import { formatDuration } from "@/src/lib/dates";
import { Favicon } from "@/src/components/ui/Favicon";
import { PrivateValue } from "@/src/components/ui/PrivateValue";

interface WebsiteWidgetProps {
  website: Website;
  dateRange: DateRange;
}

export function WebsiteWidget({ website, dateRange }: WebsiteWidgetProps) {
  const router = useRouter();
  const { privacyMode } = usePrivacy();
  const { data: stats, isLoading } = useStats(website.id, dateRange);
  const { data: live } = useLiveVisitors(website.id);

  const visitors = stats?.visitors ?? 0;
  const pageviews = stats?.pageviews ?? 0;
  const visits = stats?.visits ?? 0;
  const bounces = stats?.bounces ?? 0;
  const totaltime = stats?.totaltime ?? 0;

  const bounceRate = visits ? ((bounces / visits) * 100).toFixed(0) : "0";
  const avgDuration = visits ? Math.round(totaltime / visits) : 0;


  if (isLoading) {
    return <WebsiteWidgetSkeleton />;
  }

  return (
    <Pressable onPress={() => router.push(`/project/${website.id}`)}>
      <Card className="mb-4">
        <Card.Body>
          {/* Header */}
          <View className="flex-row justify-between items-start mb-3">
            <View className="flex-row items-center flex-1 gap-3">
              <Favicon domain={website.domain} size={40} />
              <View className="flex-1">
                {privacyMode ? (
                  <PrivateValue value={website.name} size="lg" variant="redacted" />
                ) : (
                  <Text className="text-lg font-semibold text-surface-foreground">
                    {website.name}
                  </Text>
                )}
                {privacyMode ? (
                  <View className="mt-1">
                    <PrivateValue value={website.domain} size="sm" variant="redacted" />
                  </View>
                ) : (
                  <Text className="text-sm text-muted">
                    {website.domain}
                  </Text>
                )}
              </View>
            </View>
            {live && live.visitors > 0 && !privacyMode && (
              <View className="flex-row items-center bg-success-soft px-2 py-1 rounded-full">
                <View className="w-2 h-2 rounded-full bg-success mr-1" />
                <Text className="text-success text-xs font-medium">
                  {live.visitors} online
                </Text>
              </View>
            )}
          </View>

          {/* Stats Grid */}
          <View className="flex-row flex-wrap gap-3">
            <View className="flex-1 min-w-[45%]">
              <Text className="text-xs text-muted">Visitors</Text>
              {privacyMode ? (
                <PrivateValue value={visitors} size="lg" />
              ) : (
                <Text
                  className="text-xl font-bold text-surface-foreground"
                  style={{ fontVariant: ["tabular-nums"] }}
                >
                  {visitors.toLocaleString()}
                </Text>
              )}
            </View>
            <View className="flex-1 min-w-[45%]">
              <Text className="text-xs text-muted">Page Views</Text>
              {privacyMode ? (
                <PrivateValue value={pageviews} size="lg" />
              ) : (
                <Text
                  className="text-xl font-bold text-surface-foreground"
                  style={{ fontVariant: ["tabular-nums"] }}
                >
                  {pageviews.toLocaleString()}
                </Text>
              )}
            </View>
            <View className="flex-1 min-w-[45%]">
              <Text className="text-xs text-muted">Bounce Rate</Text>
              {privacyMode ? (
                <PrivateValue value={bounceRate} size="lg" />
              ) : (
                <Text
                  className="text-xl font-bold text-surface-foreground"
                  style={{ fontVariant: ["tabular-nums"] }}
                >
                  {bounceRate}%
                </Text>
              )}
            </View>
            <View className="flex-1 min-w-[45%]">
              <Text className="text-xs text-muted">Avg Duration</Text>
              {privacyMode ? (
                <PrivateValue value={avgDuration} size="lg" />
              ) : (
                <Text
                  className="text-xl font-bold text-surface-foreground"
                  style={{ fontVariant: ["tabular-nums"] }}
                >
                  {formatDuration(avgDuration)}
                </Text>
              )}
            </View>
          </View>
        </Card.Body>
      </Card>
    </Pressable>
  );
}

export function WebsiteWidgetSkeleton() {
  return (
    <Card className="mb-4">
      <Card.Body>
        <View className="flex-row items-center gap-3 mb-3">
          <Skeleton className="w-10 h-10 rounded-lg" />
          <View>
            <Skeleton className="w-32 h-5 rounded" />
            <Skeleton className="w-48 h-4 rounded mt-1" />
          </View>
        </View>
        <View className="flex-row flex-wrap gap-3">
          {[...Array(4)].map((_, i) => (
            <View key={i} className="flex-1 min-w-[45%]">
              <Skeleton className="w-16 h-3 rounded" />
              <Skeleton className="w-20 h-6 rounded mt-1" />
            </View>
          ))}
        </View>
      </Card.Body>
    </Card>
  );
}
