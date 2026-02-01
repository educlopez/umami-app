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
          pageviews: {
            value: acc.pageviews.value + stats.pageviews.value,
            prev: acc.pageviews.prev + stats.pageviews.prev,
          },
          visitors: {
            value: acc.visitors.value + stats.visitors.value,
            prev: acc.visitors.prev + stats.visitors.prev,
          },
          visits: {
            value: acc.visits.value + stats.visits.value,
            prev: acc.visits.prev + stats.visits.prev,
          },
          bounces: {
            value: acc.bounces.value + stats.bounces.value,
            prev: acc.bounces.prev + stats.bounces.prev,
          },
          totaltime: {
            value: acc.totaltime.value + stats.totaltime.value,
            prev: acc.totaltime.prev + stats.totaltime.prev,
          },
        }),
        {
          pageviews: { value: 0, prev: 0 },
          visitors: { value: 0, prev: 0 },
          visits: { value: 0, prev: 0 },
          bounces: { value: 0, prev: 0 },
          totaltime: { value: 0, prev: 0 },
        }
      );
    },
    enabled: websiteIds.length > 0,
  });
}
