import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useAmbulances() {
  return useQuery({
    queryKey: [api.ambulances.list.path],
    queryFn: async () => {
      const res = await fetch(api.ambulances.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch ambulances");
      const data = await res.json();
      return api.ambulances.list.responses[200].parse(data);
    },
  });
}
