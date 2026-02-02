export interface Website {
  id: string;
  name: string;
  domain: string;
  shareId: string | null;
  createdAt: string;
}

export interface WebsitesResponse {
  data: Website[];
  count: number;
  page: number;
  pageSize: number;
}

export interface Stats {
  pageviews: number;
  visitors: number;
  visits: number;
  bounces: number;
  totaltime: number;
  comparison?: {
    pageviews: number;
    visitors: number;
    visits: number;
    bounces: number;
    totaltime: number;
  };
}

export interface ActiveVisitors {
  visitors: number;
}

export interface Metric {
  x: string;
  y: number;
}

export interface PageviewData {
  x: string;
  y: number;
}

export interface PageviewsResponse {
  pageviews: PageviewData[];
  sessions: PageviewData[];
}

export type MetricType =
  | "url"
  | "referrer"
  | "browser"
  | "os"
  | "device"
  | "country"
  | "region"
  | "city";

export type DateRange =
  | "today"
  | "24h"
  | "thisWeek"
  | "7d"
  | "thisMonth"
  | "30d"
  | "90d"
  | "thisYear"
  | "6months"
  | "custom";

export interface DateRangeParams {
  startAt: number;
  endAt: number;
}
