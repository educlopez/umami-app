import { useQuery } from "@tanstack/react-query";
import { api } from "@/src/lib/api";
import { DateRange } from "@/src/types/umami";
import { getDateRangeParams } from "@/src/lib/dates";

export function useStats(websiteId: string, dateRange: DateRange) {
  const { startAt, endAt } = getDateRangeParams(dateRange);

  return useQuery({
    queryKey: ["stats", websiteId, dateRange],
    queryFn: () => api.getStats(websiteId, startAt, endAt),
    enabled: !!websiteId,
  });
}

export function useAggregatedStats(websiteIds: string[], dateRange: DateRange) {
  const { startAt, endAt } = getDateRangeParams(dateRange);

  return useQuery({
    queryKey: ["aggregatedStats", websiteIds, dateRange],
    queryFn: async () => {
      const allStats = await Promise.all(
        websiteIds.map((id) => api.getStats(id, startAt, endAt))
      );

      return allStats.reduce(
        (acc, stats) => ({
          pageviews: acc.pageviews + stats.pageviews,
          visitors: acc.visitors + stats.visitors,
          visits: acc.visits + stats.visits,
          bounces: acc.bounces + stats.bounces,
          totaltime: acc.totaltime + stats.totaltime,
        }),
        {
          pageviews: 0,
          visitors: 0,
          visits: 0,
          bounces: 0,
          totaltime: 0,
        }
      );
    },
    enabled: websiteIds.length > 0,
  });
}
