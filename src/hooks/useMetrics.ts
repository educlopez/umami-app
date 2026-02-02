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

  // Determine the appropriate unit based on the date range
  const getUnit = () => {
    switch (dateRange) {
      case "today":
      case "24h":
        return "hour";
      case "thisWeek":
      case "7d":
      case "thisMonth":
      case "30d":
        return "day";
      case "90d":
      case "6months":
      case "thisYear":
        return "month";
      default:
        return "day";
    }
  };

  return useQuery({
    queryKey: ["pageviews", websiteId, dateRange],
    queryFn: () => api.getPageviews(websiteId, startAt, endAt, getUnit()),
    enabled: !!websiteId,
  });
}
