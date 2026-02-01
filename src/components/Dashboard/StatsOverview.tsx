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
      <View className="flex-row flex-wrap gap-3">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </View>
    );
  }

  if (!stats) return null;

  const bounceRate = stats.visits.value
    ? ((stats.bounces.value / stats.visits.value) * 100).toFixed(1)
    : "0";
  const prevBounceRate = stats.visits.prev
    ? (stats.bounces.prev / stats.visits.prev) * 100
    : 0;

  const avgDuration = stats.visits.value
    ? Math.round(stats.totaltime.value / stats.visits.value)
    : 0;
  const prevAvgDuration = stats.visits.prev
    ? Math.round(stats.totaltime.prev / stats.visits.prev)
    : 0;

  return (
    <View className="flex-row flex-wrap gap-3">
      <StatCard
        label="Visitors"
        value={stats.visitors.value}
        previousValue={stats.visitors.prev}
      />
      <StatCard
        label="Page Views"
        value={stats.pageviews.value}
        previousValue={stats.pageviews.prev}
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
