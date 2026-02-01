import { useQuery } from "@tanstack/react-query";
import { api } from "@/src/lib/api";

export function useWebsites() {
  return useQuery({
    queryKey: ["websites"],
    queryFn: () => api.getWebsites(),
  });
}
