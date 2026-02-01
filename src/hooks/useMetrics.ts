import { useQuery } from "@tanstack/react-query";
import { api } from "@/src/lib/api";
import { DateRange, MetricType } from "@/src/types/umami";
import { getDateRangeParams } from "@/src/lib/dates";

export function useMetrics(
  websiteId: string,
  type: MetricType,
  dateRange: DateRange,
  limit = 10
) {
  const { startAt, endAt } = getDateRangeParams(dateRange);

  return useQuery({
    queryKey: ["metrics", websiteId, type, dateRange, limit],
    queryFn: () => api.getMetrics(websiteId, type, startAt, endAt, limit),
    enabled: !!websiteId,
  });
}

export function usePageviews(websiteId: string, dateRange: DateRange) {
  const { startAt, endAt } = getDateRangeParams(dateRange);
  const unit = dateRange === "today" || dateRange === "yesterday" ? "hour" : "day";

  return useQuery({
    queryKey: ["pageviews", websiteId, dateRange],
    queryFn: () => api.getPageviews(websiteId, startAt, endAt, unit),
    enabled: !!websiteId,
  });
}
