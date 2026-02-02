import { storage } from "./storage";
import type {
  Website,
  WebsitesResponse,
  Stats,
  ActiveVisitors,
  Metric,
  PageviewsResponse,
  MetricType,
} from "@/src/types/umami";

const BASE_URL = "https://api.umami.is/v1";

class UmamiApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "UmamiApiError";
  }
}

async function fetchApi<T>(
  endpoint: string,
  params?: Record<string, string | number>
): Promise<T> {
  const token = await storage.getToken();
  if (!token) {
    throw new UmamiApiError(401, "No API token configured");
  }

  const url = new URL(`${BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      Accept: "application/json",
      "x-umami-api-key": token,
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new UmamiApiError(401, "Invalid API token");
    }
    if (response.status === 429) {
      throw new UmamiApiError(429, "Rate limit exceeded");
    }
    throw new UmamiApiError(response.status, `API error: ${response.status}`);
  }

  return response.json();
}

export const api = {
  async validateToken(token: string): Promise<boolean> {
    const originalToken = await storage.getToken();
    await storage.setToken(token);
    try {
      await fetchApi<WebsitesResponse>("/websites");
      return true;
    } catch {
      if (originalToken) {
        await storage.setToken(originalToken);
      } else {
        await storage.removeToken();
      }
      return false;
    }
  },

  async getWebsites(): Promise<Website[]> {
    const response = await fetchApi<WebsitesResponse>("/websites");
    return response.data;
  },

  async getStats(
    websiteId: string,
    startAt: number,
    endAt: number
  ): Promise<Stats> {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return fetchApi<Stats>(`/websites/${websiteId}/stats`, {
      startAt,
      endAt,
      timezone,
    });
  },

  async getActiveVisitors(websiteId: string): Promise<ActiveVisitors> {
    return fetchApi<ActiveVisitors>(`/websites/${websiteId}/active`);
  },

  async getMetrics(
    websiteId: string,
    type: MetricType,
    startAt: number,
    endAt: number,
    limit = 10
  ): Promise<Metric[]> {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return fetchApi<Metric[]>(`/websites/${websiteId}/metrics`, {
      startAt,
      endAt,
      type,
      limit,
      timezone,
    });
  },

  async getPageviews(
    websiteId: string,
    startAt: number,
    endAt: number,
    unit = "day"
  ): Promise<PageviewsResponse> {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return fetchApi<PageviewsResponse>(`/websites/${websiteId}/pageviews`, {
      startAt,
      endAt,
      unit,
      timezone,
    });
  },
};

export { UmamiApiError };
