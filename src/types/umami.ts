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
  pageviews: { value: number; prev: number };
  visitors: { value: number; prev: number };
  visits: { value: number; prev: number };
  bounces: { value: number; prev: number };
  totaltime: { value: number; prev: number };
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
  | "yesterday"
  | "7d"
  | "30d"
  | "thisMonth"
  | "custom";

export interface DateRangeParams {
  startAt: number;
  endAt: number;
}
