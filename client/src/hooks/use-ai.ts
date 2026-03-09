import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

type AIRecommendInput = z.infer<typeof api.ai.recommend.input>;

export function useAiRecommendation() {
  return useMutation({
    mutationFn: async (data: AIRecommendInput) => {
      const validated = api.ai.recommend.input.parse(data);
      const res = await fetch(api.ai.recommend.path, {
        method: api.ai.recommend.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to get AI recommendation");
      const responseData = await res.json();
      return api.ai.recommend.responses[200].parse(responseData);
    },
  });
}
