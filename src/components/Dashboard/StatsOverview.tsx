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

  const visitors = stats?.visitors?.value ?? 0;
  const visitorsPrev = stats?.visitors?.prev ?? 0;
  const pageviews = stats?.pageviews?.value ?? 0;
  const pageviewsPrev = stats?.pageviews?.prev ?? 0;
  const visits = stats?.visits?.value ?? 0;
  const visitsPrev = stats?.visits?.prev ?? 0;
  const bounces = stats?.bounces?.value ?? 0;
  const bouncesPrev = stats?.bounces?.prev ?? 0;
  const totaltime = stats?.totaltime?.value ?? 0;
  const totaltimePrev = stats?.totaltime?.prev ?? 0;

  const bounceRate = visits ? ((bounces / visits) * 100).toFixed(1) : "0";
  const avgDuration = visits ? Math.round(totaltime / visits) : 0;

  return (
    <View className="flex-row flex-wrap gap-3">
      <StatCard
        label="Visitors"
        value={visitors}
        previousValue={visitorsPrev}
      />
      <StatCard
        label="Page Views"
        value={pageviews}
        previousValue={pageviewsPrev}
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
