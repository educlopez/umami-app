import { useQuery } from "@tanstack/react-query";
import { api } from "@/src/lib/api";

export function useLiveVisitors(websiteId: string) {
  return useQuery({
    queryKey: ["liveVisitors", websiteId],
    queryFn: () => api.getActiveVisitors(websiteId),
    enabled: !!websiteId,
    refetchInterval: 5000,
    staleTime: 0,
  });
}

export function useAllLiveVisitors(websiteIds: string[]) {
  return useQuery({
    queryKey: ["allLiveVisitors", websiteIds],
    queryFn: async () => {
      const results = await Promise.all(
        websiteIds.map(async (id) => ({
          id,
          visitors: (await api.getActiveVisitors(id)).visitors,
        }))
      );
      return results;
    },
    enabled: websiteIds.length > 0,
    refetchInterval: 5000,
    staleTime: 0,
  });
}
