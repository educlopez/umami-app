import { View } from "react-native";
import { StatCard, StatCardSkeleton } from "@/src/components/ui/StatCard";
import { Stats } from "@/src/types/umami";
import { formatDuration } from "@/src/lib/dates";

interface StatsOverviewProps {
  stats: Stats | undefined;
  isLoading: boolean;
}

export function StatsOverview({ stats, isLoading }: StatsOverviewProps) {
  if (isLoading) {
    return (
      <View className="flex-row flex-wrap gap-3 mb-4">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </View>
    );
  }

  if (!stats) return null;

  const visitors = stats?.visitors ?? 0;
  const visitorsChange = stats?.comparison?.visitors ?? 0;
  const pageviews = stats?.pageviews ?? 0;
  const pageviewsChange = stats?.comparison?.pageviews ?? 0;
  const visits = stats?.visits ?? 0;
  const bounces = stats?.bounces ?? 0;
  const totaltime = stats?.totaltime ?? 0;

  const bounceRate = visits ? ((bounces / visits) * 100).toFixed(1) : "0";
  const avgDuration = visits ? Math.round(totaltime / visits) : 0;

  return (
    <View className="flex-row flex-wrap gap-3 mb-4">
      <StatCard
        label="Visitors"
        value={visitors}
        change={visitorsChange}
      />
      <StatCard
        label="Page Views"
        value={pageviews}
        change={pageviewsChange}
      />
      <StatCard
        label="Bounce Rate"
        value={`${bounceRate}%`}
      />
      <StatCard
        label="Avg Duration"
        value={formatDuration(avgDuration)}
      />
    </View>
  );
}
