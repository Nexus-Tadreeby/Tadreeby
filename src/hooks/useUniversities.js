import { useQuery } from "@tanstack/react-query";
import { universitiesAPI } from "../services/api";

export const useUniversities = (options = {}) => {
  return useQuery({
    queryKey: ["universities"],
    queryFn: universitiesAPI.getAvailableUniversities,
    select: (response) => (response?.success ? response.data : []),
    onerror: (error) => {
      console.error("Error fetching universities:", error);
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
};
